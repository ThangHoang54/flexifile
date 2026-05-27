from __future__ import annotations

import asyncio
from uuid import uuid4

from fastapi import HTTPException, UploadFile

from app.core.config import settings
from app.core.constants import API_PREFIX
from app.core.exceptions import ConversionError, FileTooLargeError, StorageError, UnsupportedFormatError
from app.core.stats import record_conversion
from app.schemas.conversion import ConversionCategory, ConversionResponse, ConversionStatus, FormatPath
from app.services.converters.base import BaseConverter
from app.services.storage.file_store import cleanup_job, get_output_path, save_upload
from app.api.dependencies.common import max_upload_bytes
from app.utils.file_utils import get_extension, normalize_extension


def build_format_paths(
    category: ConversionCategory,
    supported: dict[str, list[str]],
) -> list[FormatPath]:
    paths: list[FormatPath] = []
    for source, targets in supported.items():
        for target in targets:
            paths.append(
                FormatPath(
                    source=source,
                    target=target,
                    path=f"{API_PREFIX}/convert/{category.value}",
                )
            )
    return paths


async def handle_conversion_request(
    category: ConversionCategory,
    converter: BaseConverter,
    input_file: UploadFile,
    target_format: str,
) -> ConversionResponse:
    if not input_file.filename:
        raise HTTPException(status_code=400, detail="Uploaded file is missing a filename.")

    job_id = uuid4().hex

    try:
        input_path = await save_upload(
            input_file,
            job_id,
            max_bytes=max_upload_bytes(),
        )
    except FileTooLargeError as exc:
        cleanup_job(job_id)
        raise HTTPException(status_code=413, detail=str(exc)) from exc
    except StorageError as exc:
        cleanup_job(job_id)
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    source_format = normalize_extension(get_extension(input_path.name))
    target_format = normalize_extension(target_format)

    if not source_format or not target_format:
        cleanup_job(job_id)
        raise HTTPException(status_code=422, detail="Missing source or target format.")

    supported = converter.supported_targets
    targets = supported.get(source_format)
    if not targets or target_format not in targets:
        cleanup_job(job_id)
        raise HTTPException(
            status_code=422,
            detail=f"Unsupported conversion: {source_format} -> {target_format}",
        )

    output_path = get_output_path(job_id, target_format)

    try:
        await asyncio.wait_for(
            converter.convert(input_path, output_path),
            timeout=settings.CONVERSION_TIMEOUT_SECONDS,
        )
    except asyncio.TimeoutError as exc:
        cleanup_job(job_id)
        raise HTTPException(status_code=504, detail="Conversion timed out.") from exc
    except UnsupportedFormatError as exc:
        cleanup_job(job_id)
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except ConversionError as exc:
        cleanup_job(job_id)
        raise HTTPException(status_code=500, detail=str(exc)) from exc
    except Exception as exc:
        cleanup_job(job_id)
        raise HTTPException(status_code=500, detail="Conversion failed.") from exc

    record_conversion(category)

    return ConversionResponse(
        job_id=job_id,
        status=ConversionStatus.completed,
        download_url=f"{API_PREFIX}/download/{job_id}",
    )
