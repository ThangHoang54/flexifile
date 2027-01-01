from __future__ import annotations

import tempfile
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
from app.storage import StorageService, get_storage_service


class ConversionWorker:
    """Executes WorkerTaskPayload jobs independently of FastAPI and any specific storage provider."""

    def __init__(
        self,
        converter: ConverterAdapter | None = None,
        storage: StorageService | None = None,
    ) -> None:
        self._converter = converter or converter_adapter
        self._storage = storage or get_storage_service()

    async def execute(self, payload: WorkerTaskPayload) -> ConversionResult:
        start = time.perf_counter()
        original_stem = Path(payload.original_filename).stem or "output"
        target_suffix = (
            payload.target_format
            if payload.target_format.startswith(".")
            else f".{payload.target_format}"
        )
        download_filename = f"{original_stem}_flexifile_converted_{target_suffix}"

        try:
            with tempfile.TemporaryDirectory(prefix="flexifile-work-") as tmp_dir:
                work_root = Path(tmp_dir)
                local_input = self._storage.materialize_to_path(
                    payload.input_storage_key,
                    work_root / f"input.{payload.source_format}",
                )
                local_output = work_root / f"output.{payload.target_format}"

                await self._converter.convert_file(
                    input_path=local_input,
                    output_path=local_output,
                    target_format=payload.target_format,
                    category=payload.category.value,
                )

                stored_output = self._storage.save_from_path(
                    local_output,
                    namespace="outputs",
                    extension=payload.target_format,
                    original_filename=download_filename,
                )

            duration_ms = int((time.perf_counter() - start) * 1000)
            return ConversionResult(
                job_id=payload.job_id,
                status=JobStatus.completed,
                output_storage_key=stored_output.storage_key,
                output_filename=stored_output.original_filename or download_filename,
                output_size_bytes=stored_output.size_bytes,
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
