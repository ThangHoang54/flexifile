from __future__ import annotations

import asyncio

_lock = asyncio.Lock()
_total_conversions: int = 0
_failed_conversions: int = 0
_counts: dict[str, int] = {}


async def increment_success(category: str) -> None:
    global _total_conversions
    async with _lock:
        _total_conversions += 1
        _counts[category] = _counts.get(category, 0) + 1


async def increment_failure(category: str) -> None:
    global _total_conversions, _failed_conversions
    async with _lock:
        _total_conversions += 1
        _failed_conversions += 1


async def get_current_stats() -> dict:
    async with _lock:
        return {
            "total_conversions": _total_conversions,
            "failed_conversions": _failed_conversions,
            "by_category": _counts.copy(),
        }
