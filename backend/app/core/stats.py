from __future__ import annotations

from threading import Lock
from typing import Dict

from fastapi import APIRouter

from app.schemas.conversion import ConversionCategory, StatsResponse

router = APIRouter()

_lock = Lock()
_total_conversions = 0
_counts: Dict[str, int] = {}
with _lock:
    _counts.update({category.value: 0 for category in ConversionCategory})


@router.get("/stats", response_model=StatsResponse)
async def get_stats() -> StatsResponse:
    with _lock:
        return StatsResponse(
            total_conversions=_total_conversions,
            by_category=_counts.copy(),
        )


def record_conversion(category: ConversionCategory) -> None:
    global _total_conversions
    with _lock:
        _total_conversions += 1
        _counts[category.value] = _counts.get(category.value, 0) + 1
