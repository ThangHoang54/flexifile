"""Backward-compatible shim delegating to app.services.stats_service."""

from app.services.stats_service import (
    get_current_stats,
    increment_failure,
    increment_success,
)

__all__ = ["increment_success", "increment_failure", "get_current_stats"]
