from fastapi import APIRouter
from app.business import stats
from app.presentation.schemas.conversion import StatsResponse

router = APIRouter(tags=["Stats"])

@router.get("/stats", response_model=StatsResponse)
async def get_stats() -> StatsResponse:
    # Ask the Business Tier for the data
    current_stats = await stats.get_current_stats()
    
    # Return the data formatted to the Presentation schema
    return StatsResponse(
        total_conversions=current_stats["total_conversions"],
        by_category=current_stats["by_category"]
    )