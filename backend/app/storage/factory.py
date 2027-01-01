from __future__ import annotations

from app.core.config import settings
from app.core.exceptions import ConfigurationError
from app.storage.base import StorageService
from app.storage.local import LocalFilesystemStorageService

_storage_instance: StorageService | None = None


def get_storage_service() -> StorageService:
    """Return the configured StorageService implementation."""
    global _storage_instance
    if _storage_instance is None:
        backend = settings.STORAGE_BACKEND.strip().lower()
        if backend == "local":
            _storage_instance = LocalFilesystemStorageService(root_dir=settings.STORAGE_ROOT)
        else:
            raise ConfigurationError(f"Unsupported STORAGE_BACKEND: '{settings.STORAGE_BACKEND}'")
    return _storage_instance


def reset_storage_service() -> None:
    """Reset the cached storage singleton (primarily for testing)."""
    global _storage_instance
    _storage_instance = None
