from __future__ import annotations

from enum import Enum
from typing import Dict, List

from pydantic import BaseModel, Field


class ConversionStatus(str, Enum):
    pending = "pending"
    processing = "processing"
    completed = "completed"
    failed = "failed"


class ConversionCategory(str, Enum):
    document = "document"
    image = "image"
    media = "media"
    archive = "archive"
    data = "data"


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
    supported: Dict[str, List[str]]
    paths: List[FormatPath]


class StatsResponse(BaseModel):
    total_conversions: int
    by_category: Dict[str, int]
