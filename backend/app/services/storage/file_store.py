from __future__ import annotations

import shutil
from pathlib import Path

from fastapi import UploadFile

from app.core.config import settings
from app.core.exceptions import FileTooLargeError, StorageError


async def save_upload(
    upload_file: UploadFile,
    job_id: str,
    max_bytes: int | None = None,
) -> Path:
    if not upload_file.filename:
        raise StorageError("Uploaded file is missing a filename.")
    try:
        content = await upload_file.read()
    except Exception as exc:
        raise StorageError(f"Failed to read upload: {exc}") from exc
    finally:
        await upload_file.close()

    if max_bytes is not None and len(content) > max_bytes:
        raise FileTooLargeError(
            f"File exceeds {settings.MAX_FILE_SIZE_MB}MB limit."
        )

    upload_dir = Path(settings.UPLOAD_DIR) / job_id
    upload_dir.mkdir(parents=True, exist_ok=True)
    destination = upload_dir / upload_file.filename

    try:
        destination.write_bytes(content)
    except Exception as exc:
        raise StorageError(f"Failed to store upload: {exc}") from exc

    return destination


def get_output_path(job_id: str, target_format: str) -> Path:
    output_dir = Path(settings.OUTPUT_DIR) / job_id
    output_dir.mkdir(parents=True, exist_ok=True)
    suffix = target_format if target_format.startswith(".") else f".{target_format}"
    return output_dir / f"output{suffix}"


def cleanup_job(job_id: str) -> None:
    for base in (settings.UPLOAD_DIR, settings.OUTPUT_DIR):
        job_dir = Path(base) / job_id
        if job_dir.exists():
            shutil.rmtree(job_dir, ignore_errors=True)
