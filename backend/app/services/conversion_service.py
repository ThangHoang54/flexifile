from __future__ import annotations

import asyncio
from typing import Any, BinaryIO

from app.converters import ConverterAdapter, converter_adapter
from app.core.config import settings
from app.core.exceptions import ConversionError, UnsupportedFormatError
from app.infrastructure.utils.file_utils import get_extension, normalize_extension
from app.queue import JobQueue, get_job_queue
from app.schemas.contracts import (
    ConversionCategory,
    ConversionRequest,
    JobStatus,
    WorkerTaskPayload,
    generate_job_id,
)
from app.services import stats_service
from app.storage import StorageService, StoredFileMetadata, get_storage_service


class ConversionService:
    """Application-level business logic coordinating StorageService, JobQueue, and contracts."""

    def __init__(
        self,
        storage: StorageService | None = None,
        queue: JobQueue | None = None,
        converter: ConverterAdapter | None = None,
    ) -> None:
        self._storage = storage or get_storage_service()
        self._queue = queue or get_job_queue()
        self._converter = converter or converter_adapter

    def get_supported_formats(self, category: str) -> dict[str, list[str]]:
        return self._converter.get_supported_targets(category)

    async def submit_conversion(
        self,
        file: Any,
        target_format: str,
        category: str,
    ) -> dict[str, Any]:
        job_id = generate_job_id()
        original_filename = getattr(file, "filename", None) or "upload"
        source_format = normalize_extension(get_extension(original_filename))
        normalized_target = normalize_extension(target_format)

        if not source_format or not normalized_target:
            raise UnsupportedFormatError(message="Missing source or target format.")

        request_contract = ConversionRequest(
            category=ConversionCategory(category),
            source_format=source_format,
            target_format=normalized_target,
            original_filename=original_filename,
        )

        self._converter.validate_conversion(
            request_contract.source_format,
            request_contract.target_format,
            request_contract.category.value,
        )

        max_bytes = settings.MAX_FILE_SIZE_MB * 1024 * 1024
        stored_input: StoredFileMetadata | None = None
        try:
            stored_input = await self._storage.save_upload_stream(
                file,
                namespace="uploads",
                max_bytes=max_bytes,
            )
            payload = WorkerTaskPayload(
                job_id=job_id,
                category=request_contract.category,
                source_format=request_contract.source_format,
                target_format=request_contract.target_format,
                input_storage_key=stored_input.storage_key,
                original_filename=request_contract.original_filename,
                timeout_seconds=settings.CONVERSION_TIMEOUT_SECONDS,
                options=request_contract.options,
            )
            result = await self._queue.enqueue(payload)
            if result.status == JobStatus.failed:
                await stats_service.increment_failure(category)
                self._storage.delete(stored_input.storage_key)
                err = result.error
                if err and err.error == "UNSUPPORTED_FORMAT":
                    raise UnsupportedFormatError(message=err.message, cause=err.cause)
                raise ConversionError(
                    message=err.message if err else f"Failed to process {category}",
                    cause=err.cause if err else None,
                )

            await stats_service.increment_success(category)
            return {
                "job_id": result.job_id,
                "status": result.status.value,
                "download_url": f"/download/{result.job_id}",
            }
        except UnsupportedFormatError:
            raise
        except ConversionError:
            raise
        except Exception as exc:
            if stored_input is not None:
                self._storage.delete(stored_input.storage_key)
            await stats_service.increment_failure(category)
            raise ConversionError(f"Failed to process {category}: {exc}") from exc

    async def open_download(self, job_id: str) -> tuple[BinaryIO, StoredFileMetadata] | None:
        metadata = await self._queue.get_metadata(job_id)
        if metadata is None or not metadata.output_storage_key:
            return None
        if not self._storage.exists(metadata.output_storage_key):
            return None
        file_meta = self._storage.get_metadata(metadata.output_storage_key)
        stream = self._storage.open(metadata.output_storage_key)
        return stream, file_meta

    async def purge_job_delayed(self, job_id: str, delay_seconds: float = 1.0) -> None:
        await asyncio.sleep(delay_seconds)
        metadata = await self._queue.get_metadata(job_id)
        if metadata is None:
            return
        if metadata.input_storage_key:
            self._storage.delete(metadata.input_storage_key)
        if metadata.output_storage_key:
            self._storage.delete(metadata.output_storage_key)


_default_conversion_service: ConversionService | None = None


def get_conversion_service() -> ConversionService:
    global _default_conversion_service
    if _default_conversion_service is None:
        _default_conversion_service = ConversionService()
    return _default_conversion_service
