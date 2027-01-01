from __future__ import annotations

from pathlib import Path
from typing import Any

from app.queue.base import JobQueue
from app.schemas.conversion import ConversionStatus
from app.worker import ConversionWorker, get_worker


class InProcessJobQueue(JobQueue):
    """Default in-process queue adapter delegating execution to ConversionWorker.

    Preserves existing conversion behavior until Redis-backed workers are enabled.
    """

    def __init__(self, worker: ConversionWorker | None = None) -> None:
        self._worker = worker or get_worker()
        self._statuses: dict[str, ConversionStatus] = {}

    async def enqueue(
        self,
        *,
        job_id: str,
        input_path: Path,
        target_format: str,
        category: str,
    ) -> dict[str, Any]:
        self._statuses[job_id] = ConversionStatus.processing
        try:
            await self._worker.execute(
                job_id=job_id,
                input_path=input_path,
                target_format=target_format,
                category=category,
            )
            self._statuses[job_id] = ConversionStatus.completed
            return {
                "job_id": job_id,
                "status": ConversionStatus.completed.value,
                "download_url": f"/download/{job_id}",
            }
        except Exception:
            self._statuses[job_id] = ConversionStatus.failed
            raise

    async def get_status(self, job_id: str) -> str | None:
        status = self._statuses.get(job_id)
        return status.value if status else None
