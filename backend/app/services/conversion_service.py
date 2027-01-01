from __future__ import annotations

from pathlib import Path
from typing import Any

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
from app.storage import LocalFileStorage, StorageInterface, get_storage


class ConversionService:
    """Application-level business logic coordinating storage, queue, and shared contracts."""

    def __init__(
        self,
        storage: StorageInterface | None = None,
        queue: JobQueue | None = None,
        converter: ConverterAdapter | None = None,
    ) -> None:
        self._storage = storage or get_storage()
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

        # Validate conversion pair before persisting or enqueueing
        self._converter.validate_conversion(
            request_contract.source_format,
            request_contract.target_format,
            request_contract.category.value,
        )

        try:
            source_path = await self._storage.save_upload(upload_file=file, job_id=job_id)
            payload = WorkerTaskPayload(
                job_id=job_id,
                category=request_contract.category,
                source_format=request_contract.source_format,
                target_format=request_contract.target_format,
                input_storage_key=str(source_path),
                original_filename=request_contract.original_filename,
                timeout_seconds=settings.CONVERSION_TIMEOUT_SECONDS,
                options=request_contract.options,
            )
            result = await self._queue.enqueue(payload)
            if result.status == JobStatus.failed:
                await stats_service.increment_failure(category)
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
            await stats_service.increment_failure(category)
            raise ConversionError(f"Failed to process {category}: {exc}") from exc

    def resolve_download_file(self, job_id: str) -> Path | None:
        return self._storage.find_output_file(job_id)

    async def purge_job_delayed(self, job_id: str) -> None:
        if isinstance(self._storage, LocalFileStorage):
            await self._storage.purge_job_delayed(job_id)
        else:
            self._storage.cleanup_job(job_id)


_default_conversion_service: ConversionService | None = None


def get_conversion_service() -> ConversionService:
    global _default_conversion_service
    if _default_conversion_service is None:
        _default_conversion_service = ConversionService()
    return _default_conversion_service
