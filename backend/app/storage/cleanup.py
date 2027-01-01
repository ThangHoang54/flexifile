from __future__ import annotations

import asyncio

from app.storage.base import StorageInterface


async def cleanup_expired_files(storage: StorageInterface, interval_seconds: int = 60) -> None:
    """Periodic background cleanup loop operating strictly through StorageInterface."""
    while True:
        await asyncio.to_thread(storage.cleanup_expired)
        await asyncio.sleep(interval_seconds)
