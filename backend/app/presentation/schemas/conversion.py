from __future__ import annotations
from enum import Enum
from pydantic import BaseModel, Field, EmailStr
from typing import TypeVar, Generic

# Create a generic type variable
T = TypeVar('T')

class GlobalSuccessResponse(BaseModel, Generic[T]):
    """Enforces the {"data": {}, "message": ""} shape for all endpoints."""
    data: T
    message: str

class ConversionStatus(str, Enum):
    pending = "pending"
    processing = "processing"
    completed = "completed"
    failed = "failed"

    @classmethod
    def _missing_(cls, value: object):
        """Allow case-insensitive values."""
        if isinstance(value, str):
            for member in cls:
                if member.value.lower() == value.lower():
                    return member
        raise ValueError(f"'{value}' is not a valid {cls.__name__}")


class ConversionCategory(str, Enum):
    document = "document"
    image = "image"
    media = "media"
    archive = "archive"
    data = "data"

    @classmethod
    def _missing_(cls, value: object):
        """Allow case-insensitive values."""
        if isinstance(value, str):
            for member in cls:
                if member.value.lower() == value.lower():
                    return member
        raise ValueError(f"'{value}' is not a valid {cls.__name__}")

class ConversionResponse(BaseModel):
    job_id: str = Field(..., description="Unique job identifier")
    status: ConversionStatus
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
