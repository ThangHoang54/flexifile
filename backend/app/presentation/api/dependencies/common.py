from __future__ import annotations
from fastapi import Header, HTTPException

from app.core.config import settings
from app.core.exceptions import FileTooLargeError

def max_upload_bytes() -> int:
    """Converts the MB config setting to bytes."""
    return settings.MAX_FILE_SIZE_MB * 1024 * 1024

async def verify_content_length(content_length: int = Header(..., alias="Content-Length")) -> int:
    """
    FastAPI dependency to reject requests that exceed the max file size
    based on the Content-Length header.
    """
    max_bytes = max_upload_bytes()
    if content_length > max_bytes:
        # Raise standard HTTPExceptions in the Presentation tier
        raise HTTPException(
            status_code=413,
            detail=f"File too large. Maximum size is {settings.MAX_FILE_SIZE_MB} MB."
        )
    return content_length