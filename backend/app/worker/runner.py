from __future__ import annotations

import time
from pathlib import Path

from app.converters.adapter import ConverterAdapter, converter_adapter
from app.core.exceptions import BaseAppException
from app.schemas.contracts import (
    ConversionResult,
    ErrorResponse,
    JobStatus,
    WorkerTaskPayload,
)
from app.storage import StorageInterface, get_storage


class ConversionWorker:
    """Executes WorkerTaskPayload jobs independently of FastAPI HTTP route handlers."""

    def __init__(
        self,
        converter: ConverterAdapter | None = None,
        storage: StorageInterface | None = None,
    ) -> None:
        self._converter = converter or converter_adapter
        self._storage = storage or get_storage()

    async def execute(self, payload: WorkerTaskPayload) -> ConversionResult:
        start = time.perf_counter()
        input_path = Path(payload.input_storage_key)
        output_path = self._storage.get_output_path(
            job_id=payload.job_id,
            target_format=payload.target_format,
            original_filename=Path(payload.original_filename).stem,
        )
        try:
            produced = await self._converter.convert_file(
                input_path=input_path,
                output_path=output_path,
                target_format=payload.target_format,
                category=payload.category.value,
            )
            duration_ms = int((time.perf_counter() - start) * 1000)
            size_bytes = produced.stat().st_size if produced.exists() else None
            return ConversionResult(
                job_id=payload.job_id,
                status=JobStatus.completed,
                output_storage_key=str(produced),
                output_filename=produced.name,
                output_size_bytes=size_bytes,
                duration_ms=duration_ms,
            )
        except BaseAppException as exc:
            duration_ms = int((time.perf_counter() - start) * 1000)
            return ConversionResult(
                job_id=payload.job_id,
                status=JobStatus.failed,
                duration_ms=duration_ms,
                error=ErrorResponse(
                    error=exc.error_code,
                    message=exc.message,
                    cause=exc.cause,
                    valid_example=exc.valid_example,
                    job_id=payload.job_id,
                ),
            )
        except Exception as exc:
            duration_ms = int((time.perf_counter() - start) * 1000)
            return ConversionResult(
                job_id=payload.job_id,
                status=JobStatus.failed,
                duration_ms=duration_ms,
                error=ErrorResponse(
                    error="CONVERSION_FAILED",
                    message="Underlying conversion engine failed.",
                    cause=str(exc),
                    job_id=payload.job_id,
                ),
            )
