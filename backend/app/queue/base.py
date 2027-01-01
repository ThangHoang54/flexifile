from __future__ import annotations

from abc import ABC, abstractmethod
from pathlib import Path
from typing import Any


class JobQueue(ABC):
    """Dedicated queue boundary for submitting and querying conversion jobs."""

    @abstractmethod
    async def enqueue(
        self,
        *,
        job_id: str,
        input_path: Path,
        target_format: str,
        category: str,
    ) -> dict[str, Any]:
        """Submit a conversion job and return its job state summary."""

    @abstractmethod
    async def get_status(self, job_id: str) -> str | None:
        """Retrieve the current status for a job_id."""
