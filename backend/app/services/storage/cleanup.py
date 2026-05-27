from __future__ import annotations

import asyncio
import shutil
import time
from pathlib import Path
from typing import Iterable

from app.core.config import settings


def _collect_job_ids(paths: Iterable[Path]) -> set[str]:
    job_ids: set[str] = set()
    for base in paths:
        if not base.exists():
            continue
        for child in base.iterdir():
            if child.is_dir():
                job_ids.add(child.name)
    return job_ids


def _job_age_seconds(job_dirs: Iterable[Path]) -> float:
    mtimes = [path.stat().st_mtime for path in job_dirs if path.exists()]
    if not mtimes:
        return 0
    return time.time() - max(mtimes)


def cleanup_storage() -> None:
    upload_root = Path(settings.UPLOAD_DIR)
    output_root = Path(settings.OUTPUT_DIR)
    ttl_seconds = settings.FILE_TTL_MINUTES * 60

    for job_id in _collect_job_ids([upload_root, output_root]):
        upload_dir = upload_root / job_id
        output_dir = output_root / job_id
        age = _job_age_seconds([upload_dir, output_dir])
        if age > ttl_seconds:
            shutil.rmtree(upload_dir, ignore_errors=True)
            shutil.rmtree(output_dir, ignore_errors=True)


async def cleanup_expired_files() -> None:
    while True:
        await asyncio.to_thread(cleanup_storage)
        await asyncio.sleep(60)
