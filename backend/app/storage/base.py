from __future__ import annotations

import shutil
from abc import ABC, abstractmethod
from datetime import datetime
from pathlib import Path
from typing import Any, BinaryIO

from pydantic import BaseModel, Field


class StoredFileMetadata(BaseModel):
    """Provider-independent file metadata. Never exposes absolute filesystem paths."""

    storage_key: str = Field(..., min_length=1, description="Opaque generated storage identifier")
    size_bytes: int = Field(..., ge=0)
    content_type: str = Field(default="application/octet-stream")
    original_filename: str | None = None
    created_at: datetime
    updated_at: datetime


class StorageService(ABC):
    """Provider-independent file storage abstraction for uploads, outputs, and temp artifacts."""

    @abstractmethod
    def ensure_ready(self) -> None:
        """Initialize the underlying storage provider."""

    @abstractmethod
    def save(
        self,
        data: bytes | BinaryIO,
        *,
        namespace: str = "uploads",
        extension: str | None = None,
        original_filename: str | None = None,
        content_type: str | None = None,
        max_bytes: int | None = None,
    ) -> StoredFileMetadata:
        """Persist raw bytes or a binary stream under a generated storage identifier."""

    @abstractmethod
    async def save_upload_stream(
        self,
        upload_file: Any,
        *,
        namespace: str = "uploads",
        max_bytes: int | None = None,
    ) -> StoredFileMetadata:
        """Stream an async upload object into storage with size limit enforcement."""

    @abstractmethod
    def save_from_path(
        self,
        local_path: Path,
        *,
        namespace: str = "outputs",
        extension: str | None = None,
        original_filename: str | None = None,
        content_type: str | None = None,
    ) -> StoredFileMetadata:
        """Persist a local file into storage under a generated storage identifier."""

    @abstractmethod
    def open(self, storage_key: str) -> BinaryIO:
        """Open a stored object for binary reading."""

    @abstractmethod
    def read(self, storage_key: str) -> bytes:
        """Read the full binary contents of a stored object."""

    @abstractmethod
    def delete(self, storage_key: str) -> bool:
        """Delete a stored object. Returns True if deleted, False if not found."""

    @abstractmethod
    def exists(self, storage_key: str) -> bool:
        """Return True if a stored object exists for storage_key."""

    @abstractmethod
    def get_metadata(self, storage_key: str) -> StoredFileMetadata:
        """Retrieve provider-independent metadata for storage_key."""

    @abstractmethod
    def get_size(self, storage_key: str) -> int:
        """Return the size in bytes of the stored object."""

    @abstractmethod
    def list_keys(self, prefix: str = "") -> list[str]:
        """List stored object keys, optionally filtered by namespace prefix."""

    @abstractmethod
    def cleanup_expired(self, ttl_seconds: int) -> int:
        """Delete stored objects older than ttl_seconds and return count deleted."""

    def materialize_to_path(self, storage_key: str, destination: Path) -> Path:
        """Copy a stored object to a local scratch path via the provider-independent open() API."""
        destination.parent.mkdir(parents=True, exist_ok=True)
        with self.open(storage_key) as src, destination.open("wb") as dst:
            shutil.copyfileobj(src, dst)
        return destination


# Backward-compatible alias from FF-002
StorageInterface = StorageService
