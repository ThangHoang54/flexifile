from __future__ import annotations

from app.storage.base import StorageInterface
from app.storage.cleanup import cleanup_expired_files
from app.storage.local import LocalFileStorage

_default_storage: LocalFileStorage | None = None


def get_storage() -> LocalFileStorage:
    global _default_storage
    if _default_storage is None:
        _default_storage = LocalFileStorage()
    return _default_storage


__all__ = [
    "StorageInterface",
    "LocalFileStorage",
    "get_storage",
    "cleanup_expired_files",
]
