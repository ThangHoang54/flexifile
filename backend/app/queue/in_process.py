from __future__ import annotations

from app.queue.base import JobQueue
from app.schemas.contracts import (
    ConversionResult,
    JobMetadata,
    JobStatus,
    WorkerTaskPayload,
    utc_now,
)
from app.worker import ConversionWorker, get_worker


class InProcessJobQueue(JobQueue):
    """Default in-process queue adapter exchanging WorkerTaskPayload / ConversionResult."""

    def __init__(self, worker: ConversionWorker | None = None) -> None:
        self._worker = worker or get_worker()
        self._jobs: dict[str, JobMetadata] = {}

    async def enqueue(self, payload: WorkerTaskPayload) -> ConversionResult:
        now = utc_now()
        metadata = JobMetadata(
            job_id=payload.job_id,
            status=JobStatus.processing,
            category=payload.category,
            source_format=payload.source_format,
            target_format=payload.target_format,
            original_filename=payload.original_filename,
            input_storage_key=payload.input_storage_key,
            created_at=now,
            updated_at=now,
            started_at=now,
        )
        self._jobs[payload.job_id] = metadata

        result = await self._worker.execute(payload)

        metadata.status = result.status
        metadata.output_storage_key = result.output_storage_key
        metadata.completed_at = result.completed_at
        metadata.updated_at = utc_now()
        metadata.error = result.error
        self._jobs[payload.job_id] = metadata
        return result

    async def get_metadata(self, job_id: str) -> JobMetadata | None:
        return self._jobs.get(job_id)
