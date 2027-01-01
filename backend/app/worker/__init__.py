from app.worker.runner import ConversionWorker

_default_worker: ConversionWorker | None = None


def get_worker() -> ConversionWorker:
    global _default_worker
    if _default_worker is None:
        _default_worker = ConversionWorker()
    return _default_worker


__all__ = ["ConversionWorker", "get_worker"]
