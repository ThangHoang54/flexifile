from __future__ import annotations

from abc import ABC, abstractmethod

from app.schemas.contracts import ConversionResult, JobMetadata, WorkerTaskPayload


class JobQueue(ABC):
    """Dedicated queue boundary exchanging standardized contracts between API and worker."""

    @abstractmethod
    async def enqueue(self, payload: WorkerTaskPayload) -> ConversionResult:
        """Submit a WorkerTaskPayload and return the resulting ConversionResult."""

    @abstractmethod
    async def get_metadata(self, job_id: str) -> JobMetadata | None:
        """Retrieve JobMetadata for a job_id, if tracked."""
