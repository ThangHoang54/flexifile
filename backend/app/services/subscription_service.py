from __future__ import annotations

import logging

import httpx

from app.core.config import settings
from app.core.exceptions import BaseAppException, ServiceUnavailableError

log = logging.getLogger(__name__)

EMAILJS_API_URL = "https://api.emailjs.com/api/v1.0/email/send"


async def subscribe_email(email: str) -> dict[str, str]:
    """Dispatch welcome/subscription email via EmailJS REST API."""
    if not settings.emailjs_configured:
        raise ServiceUnavailableError(
            message="Email subscription service is disabled or not configured.",
            cause="EmailJS credentials are not configured.",
        )

    payload = {
        "service_id": settings.EMAILJS_SERVICE_ID,
        "template_id": settings.EMAILJS_TEMPLATE_ID,
        "user_id": settings.EMAILJS_PUBLIC_KEY,
        "accessToken": settings.EMAILJS_PRIVATE_KEY,
        "template_params": {
            "to_name": "Valued User",
            "to_email": email,
            "from_name": "FlexiFile Team",
        },
    }

    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(EMAILJS_API_URL, json=payload, timeout=10.0)
        if response.status_code != 200:
            log.error("EmailJS API Error: %s", response.text)
            raise BaseAppException(
                error_code="CONVERSION_FAILED",
                message="Failed to dispatch welcome email via provider.",
            )
    except httpx.RequestError as exc:
        log.error("Network error while connecting to EmailJS: %s", exc)
        raise ServiceUnavailableError(
            message="Service unavailable. Could not connect to the email server.",
            cause=str(exc),
        ) from exc

    return {"email": email}
