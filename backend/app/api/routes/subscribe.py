from fastapi import APIRouter

from app.schemas.conversion import GlobalSuccessResponse, SubscribeRequest
from app.services import subscribe_email

router = APIRouter(tags=["Subscription"])


@router.post("/subscribe", response_model=GlobalSuccessResponse)
async def subscribe_user(request: SubscribeRequest) -> GlobalSuccessResponse:
    result = await subscribe_email(request.email)
    return GlobalSuccessResponse(
        data=result,
        message="User successfully subscribed and welcome email dispatched.",
    )
