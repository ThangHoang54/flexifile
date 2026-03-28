from __future__ import annotations

from fastapi import HTTPException, Request

from app.core.config import settings


def max_upload_bytes() -> int:
    return settings.MAX_FILE_SIZE_MB * 1024 * 1024


def verify_content_length(request: Request) -> None:
    content_length = request.headers.get("content-length")
    if not content_length:
        return

    max_bytes = max_upload_bytes()
    try:
        length = int(content_length)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail="Invalid Content-Length header") from exc

    if length > max_bytes:
        raise HTTPException(
            status_code=413,
            detail=f"File exceeds {settings.MAX_FILE_SIZE_MB}MB limit.",
        )
