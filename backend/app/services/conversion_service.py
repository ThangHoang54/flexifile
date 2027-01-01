from __future__ import annotations

import uuid
from pathlib import Path
from typing import Any

from app.converters import ConverterAdapter, converter_adapter
from app.core.exceptions import ConversionError, UnsupportedFormatError
from app.queue import JobQueue, get_job_queue
from app.services import stats_service
from app.storage import LocalFileStorage, StorageInterface, get_storage


class ConversionService:
    """Application-level business logic coordinating storage, queue, and conversion discovery."""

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
        job_id = str(uuid.uuid4())
        try:
            source_path = await self._storage.save_upload(upload_file=file, job_id=job_id)
            result = await self._queue.enqueue(
                job_id=job_id,
                input_path=source_path,
                target_format=target_format,
                category=category,
            )
            await stats_service.increment_success(category)
            return result
        except UnsupportedFormatError:
            raise
        except ConversionError:
            await stats_service.increment_failure(category)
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
