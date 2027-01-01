from __future__ import annotations

from fastapi import Header

from app.core.config import settings
from app.core.exceptions import FileTooLargeError


def max_upload_bytes() -> int:
    return settings.MAX_FILE_SIZE_MB * 1024 * 1024


async def verify_content_length(content_length: int = Header(..., alias="Content-Length")) -> int:
    max_bytes = max_upload_bytes()
    if content_length > max_bytes:
        raise FileTooLargeError(
            message=f"File too large. Maximum size is {settings.MAX_FILE_SIZE_MB} MB."
        )
    return content_length
