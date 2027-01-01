from app.storage.base import StorageInterface, StorageService, StoredFileMetadata
from app.storage.cleanup import cleanup_expired_files
from app.storage.factory import get_storage_service, reset_storage_service
from app.storage.local import LocalFilesystemStorageService

# Backward-compatible aliases from FF-002
LocalFileStorage = LocalFilesystemStorageService
get_storage = get_storage_service

__all__ = [
    "StorageService",
    "StorageInterface",
    "StoredFileMetadata",
    "LocalFilesystemStorageService",
    "LocalFileStorage",
    "get_storage_service",
    "get_storage",
    "reset_storage_service",
    "cleanup_expired_files",
]
