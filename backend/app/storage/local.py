from __future__ import annotations

import asyncio
from pathlib import Path
from typing import Any

from app.core.config import settings
from app.infrastructure.storage import cleanup as legacy_cleanup
from app.infrastructure.storage import file_store as legacy_file_store
from app.storage.base import StorageInterface


class LocalFileStorage(StorageInterface):
    """Initial local filesystem adapter delegating to existing storage helpers."""

    def ensure_ready(self) -> None:
        Path(settings.UPLOAD_DIR).mkdir(parents=True, exist_ok=True)
        Path(settings.OUTPUT_DIR).mkdir(parents=True, exist_ok=True)

    async def save_upload(
        self,
        upload_file: Any,
        job_id: str,
        max_bytes: int | None = None,
    ) -> Path:
        return await legacy_file_store.save_upload(
            upload_file=upload_file,
            job_id=job_id,
            max_bytes=max_bytes,
        )

    def get_output_path(
        self,
        job_id: str,
        target_format: str,
        original_filename: str = "output",
    ) -> Path:
        return legacy_file_store.get_output_path(
            job_id=job_id,
            target_format=target_format,
            original_filename=original_filename,
        )

    def find_output_file(self, job_id: str) -> Path | None:
        output_dir = Path(settings.OUTPUT_DIR) / job_id
        if not output_dir.exists():
            return None
        files = [path for path in output_dir.iterdir() if path.is_file()]
        if not files:
            return None
        return max(files, key=lambda p: p.stat().st_mtime)

    def cleanup_job(self, job_id: str) -> None:
        legacy_file_store.cleanup_job(job_id)

    def cleanup_expired(self) -> None:
        legacy_cleanup.cleanup_storage()

    async def purge_job_delayed(self, job_id: str, max_retries: int = 5, delay_seconds: float = 2.0) -> None:
        """Retry-based delayed purge to handle transient OS file locks after download."""
        for _ in range(max_retries):
            await asyncio.sleep(delay_seconds)
            self.cleanup_job(job_id)
            upload_dir = Path(settings.UPLOAD_DIR) / job_id
            output_dir = Path(settings.OUTPUT_DIR) / job_id
            if not upload_dir.exists() and not output_dir.exists():
                return
