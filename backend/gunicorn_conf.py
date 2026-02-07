import os

"""
Gunicorn configuration for the FlexiFile FastAPI backend.

- Some conversions (e.g. ffmpeg, Playwright) can be CPU/RAM heavy
  & may take longer than Gunicorn's defaults.
- Running too many workers in small Docker/server environment can trigger OOM killer (SIGKILL).

This configuration file allows behavior change via environment variables without editing Docker image.
"""

# Bind address/port
bind = f"0.0.0.0:{os.getenv('PORT', '8001')}"

# Uvicorn's ASGI worker class so Gunicorn can serve FastAPI.
worker_class = "uvicorn.workers.UvicornWorker"

# Process-level concurrency.
# - Each worker is a separate Python process
# - Increase for parallel conversions
workers = int(os.getenv("WEB_CONCURRENCY", "1"))

# Request timeout (seconds).
# - Gunicorn default: 30s
# - If a request exceeds this, Gunicorn kills the worker handling it
timeout = int(os.getenv("GUNICORN_TIMEOUT", "600"))

# Graceful shutdown timeout (seconds).
graceful_timeout = int(os.getenv("GUNICORN_GRACEFUL_TIMEOUT", "60"))

# After 'max_requests` worker will be restarted
# `max_requests_jitter` adds randomness so not all workers restart simultaneously
max_requests = int(os.getenv("GUNICORN_MAX_REQUESTS", "50"))
max_requests_jitter = int(os.getenv("GUNICORN_MAX_REQUESTS_JITTER", "10"))
