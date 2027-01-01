from app.queue.base import JobQueue
from app.queue.in_process import InProcessJobQueue

_default_queue: InProcessJobQueue | None = None


def get_job_queue() -> InProcessJobQueue:
    global _default_queue
    if _default_queue is None:
        _default_queue = InProcessJobQueue()
    return _default_queue


__all__ = ["JobQueue", "InProcessJobQueue", "get_job_queue"]
