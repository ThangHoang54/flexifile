import httpx
import logging
from fastapi import APIRouter

from app.core.exceptions import BaseAppException
from app.core.config import settings
from app.presentation.schemas.conversion import GlobalSuccessResponse, SubscribeRequest

router = APIRouter(tags=["Subscription"])
log = logging.getLogger(__name__)

@router.post("/subscribe", response_model=GlobalSuccessResponse)
async def subscribe_user(request: SubscribeRequest):
    """
    Securely proxies the subscription email to the EmailJS REST API,
    hiding the API keys from the frontend browser.
    """
    emailjs_url = "https://api.emailjs.com/api/v1.0/email/send"
    
    # Construct the payload
    payload = {
        "service_id": settings.EMAILJS_SERVICE_ID,
        "template_id": settings.EMAILJS_TEMPLATE_ID,
        "user_id": settings.EMAILJS_PUBLIC_KEY,
        "accessToken": settings.EMAILJS_PRIVATE_KEY,
        "template_params": {
            "to_name": "Valued User",
            "to_email": request.email,
            "from_name": "FlexiFile Team"
        }
    }

    try:
        # Added a 10-second timeout to prevent hanging requests
        async with httpx.AsyncClient() as client:
            response = await client.post(emailjs_url, json=payload, timeout=10.0)
            
        if response.status_code != 200:
            log.error(f"EmailJS API Error: {response.text}")
            raise BaseAppException(
                error_code="CONVERSION_FAILED",
                message="Failed to dispatch welcome email via provider."
            )

    except httpx.RequestError as exc:
        log.error(f"Network error while connecting to EmailJS: {exc}")
        raise BaseAppException(
            error_code="STORAGE_ERROR",
            message="Service unavailable. Could not connect to the email server. Please check your internet connection."
        )

    return GlobalSuccessResponse(
        data={"email": request.email},
        message="User successfully subscribed and welcome email dispatched."
    )