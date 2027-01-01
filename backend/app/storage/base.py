from __future__ import annotations

from abc import ABC, abstractmethod
from pathlib import Path
from typing import Any


class StorageInterface(ABC):
    """Dedicated storage boundary decoupling business logic from storage providers."""

    @abstractmethod
    def ensure_ready(self) -> None:
        """Ensure underlying storage locations are initialized."""

    @abstractmethod
    async def save_upload(
        self,
        upload_file: Any,
        job_id: str,
        max_bytes: int | None = None,
    ) -> Path:
        """Persist an uploaded file for a job and return its stored path."""

    @abstractmethod
    def get_output_path(
        self,
        job_id: str,
        target_format: str,
        original_filename: str = "output",
    ) -> Path:
        """Resolve the destination path for a conversion output."""

    @abstractmethod
    def find_output_file(self, job_id: str) -> Path | None:
        """Locate the converted output file for a given job_id, if present."""

    @abstractmethod
    def cleanup_job(self, job_id: str) -> None:
        """Delete all stored files associated with a job_id."""

    @abstractmethod
    def cleanup_expired(self) -> None:
        """Sweep and remove expired job artifacts."""
