from __future__ import annotations

import asyncio

from app.core.config import settings
from app.storage.base import StorageService


async def cleanup_expired_files(storage: StorageService, interval_seconds: int = 60) -> None:
    """Periodic background cleanup loop operating strictly through StorageService."""
    while True:
        ttl_seconds = settings.FILE_TTL_MINUTES * 60
        await asyncio.to_thread(storage.cleanup_expired, ttl_seconds)
        await asyncio.sleep(interval_seconds)
