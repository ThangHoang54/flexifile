from __future__ import annotations

import logging
from app.core.config import settings


def configure_logging() -> None:
    """Configures application-wide logging based on the environment."""
    level = logging.DEBUG if settings.DEBUG else logging.INFO
    
    logging.basicConfig(
        level=level,
        format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
        datefmt="%Y-%m-%d %H:%M:%S"
    )

    # Silence noisy Uvicorn loggers unless in explicit DEBUG mode
    for noisy_logger in ("uvicorn", "uvicorn.error", "uvicorn.access"):
        logging.getLogger(noisy_logger).setLevel(level)