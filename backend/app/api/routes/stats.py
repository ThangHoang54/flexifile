from fastapi import APIRouter

from app.schemas.conversion import StatsResponse
from app.services import stats_service

router = APIRouter(tags=["Stats"])


@router.get("/stats", response_model=StatsResponse)
async def get_stats() -> StatsResponse:
    current_stats = await stats_service.get_current_stats()
    return StatsResponse(
        total_conversions=current_stats["total_conversions"],
        by_category=current_stats["by_category"],
    )
