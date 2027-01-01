from __future__ import annotations

from typing import Generic, TypeVar

from pydantic import BaseModel, EmailStr, Field

from app.schemas.contracts import ConversionCategory, JobId, JobStatus

T = TypeVar("T")

# Backward-compatible alias
ConversionStatus = JobStatus


class GlobalSuccessResponse(BaseModel, Generic[T]):
    """Enforces the {"data": {}, "message": ""} shape for all endpoints."""

    data: T
    message: str


class ConversionResponse(BaseModel):
    job_id: JobId = Field(..., description="Unique UUID job identifier")
    status: JobStatus
    download_url: str


class FormatPath(BaseModel):
    source: str
    target: str
    path: str


class SupportedFormatsResponse(BaseModel):
    category: ConversionCategory
    supported: dict[str, list[str]]
    paths: list[FormatPath]


class StatsResponse(BaseModel):
    total_conversions: int
    by_category: dict[str, int]


class SubscribeRequest(BaseModel):
    email: EmailStr
