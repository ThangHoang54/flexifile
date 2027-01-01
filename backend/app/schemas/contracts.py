from __future__ import annotations

import uuid
from datetime import datetime, timezone
from enum import Enum
from typing import Annotated, Any

from pydantic import AfterValidator, BaseModel, Field, field_validator, model_validator


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


def generate_job_id() -> str:
    """Generate a standardized UUIDv4 job identifier."""
    return str(uuid.uuid4())


def validate_job_id(value: str) -> str:
    """Validate that a job identifier is a canonical UUID string."""
    try:
        parsed = uuid.UUID(str(value))
    except (ValueError, AttributeError, TypeError) as exc:
        raise ValueError(f"Invalid job_id '{value}': must be a valid UUID string.") from exc
    return str(parsed)


JobId = Annotated[str, AfterValidator(validate_job_id)]


class JobStatus(str, Enum):
    queued = "queued"
    processing = "processing"
    completed = "completed"
    failed = "failed"
    cancelled = "cancelled"

    @classmethod
    def _missing_(cls, value: object):
        if isinstance(value, str):
            normalized = value.strip().lower()
            if normalized == "pending":
                return cls.queued
            for member in cls:
                if member.value == normalized:
                    return member
        raise ValueError(f"'{value}' is not a valid {cls.__name__}")

    def can_transition_to(self, target: JobStatus) -> bool:
        return target in ALLOWED_STATUS_TRANSITIONS[self]


ALLOWED_STATUS_TRANSITIONS: dict[JobStatus, frozenset[JobStatus]] = {
    JobStatus.queued: frozenset({JobStatus.processing, JobStatus.cancelled, JobStatus.failed}),
    JobStatus.processing: frozenset({JobStatus.completed, JobStatus.failed, JobStatus.cancelled}),
    JobStatus.completed: frozenset(),
    JobStatus.failed: frozenset(),
    JobStatus.cancelled: frozenset(),
}


class ConversionCategory(str, Enum):
    document = "document"
    image = "image"
    media = "media"
    archive = "archive"
    data = "data"

    @classmethod
    def _missing_(cls, value: object):
        if isinstance(value, str):
            normalized = value.strip().lower()
            for member in cls:
                if member.value == normalized:
                    return member
        raise ValueError(f"'{value}' is not a valid {cls.__name__}")


def _normalize_format_token(value: str) -> str:
    cleaned = value.strip().lower().lstrip(".")
    if not cleaned:
        raise ValueError("Format identifier must not be empty.")
    return cleaned


class ErrorResponse(BaseModel):
    """Standardized application error contract across API and worker."""

    error: str = Field(..., min_length=1, description="Machine-readable error code")
    message: str = Field(..., min_length=1, description="Human-readable error description")
    cause: str | None = Field(default=None, description="Optional root cause detail")
    valid_example: str | None = Field(default=None, description="Optional example of valid input")
    job_id: JobId | None = Field(default=None, description="Associated job ID, if applicable")
    timestamp: datetime = Field(default_factory=utc_now)


class ConversionRequest(BaseModel):
    """Validated conversion request contract."""

    category: ConversionCategory
    source_format: str = Field(..., min_length=1)
    target_format: str = Field(..., min_length=1)
    original_filename: str = Field(..., min_length=1)
    options: dict[str, Any] = Field(default_factory=dict)

    @field_validator("source_format", "target_format")
    @classmethod
    def normalize_formats(cls, value: str) -> str:
        return _normalize_format_token(value)


class JobCreateResponse(BaseModel):
    """Standardized response returned when a conversion job is created."""

    job_id: JobId
    status: JobStatus
    category: ConversionCategory
    source_format: str
    target_format: str
    download_url: str | None = None
    created_at: datetime = Field(default_factory=utc_now)


class JobMetadata(BaseModel):
    """Persistent metadata describing a conversion job's lifecycle."""

    job_id: JobId
    status: JobStatus = JobStatus.queued
    category: ConversionCategory
    source_format: str
    target_format: str
    original_filename: str
    input_storage_key: str
    output_storage_key: str | None = None
    file_size_bytes: int | None = Field(default=None, ge=0)
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)
    started_at: datetime | None = None
    completed_at: datetime | None = None
    error: ErrorResponse | None = None

    @field_validator("source_format", "target_format")
    @classmethod
    def normalize_formats(cls, value: str) -> str:
        return _normalize_format_token(value)


class WorkerTaskPayload(BaseModel):
    """Queue message contract exchanged between API producer and conversion worker."""

    schema_version: str = Field(default="1.0", pattern=r"^\d+\.\d+$")
    job_id: JobId
    category: ConversionCategory
    source_format: str
    target_format: str
    input_storage_key: str = Field(..., min_length=1)
    original_filename: str = Field(..., min_length=1)
    timeout_seconds: int = Field(default=120, gt=0)
    enqueued_at: datetime = Field(default_factory=utc_now)
    options: dict[str, Any] = Field(default_factory=dict)

    @field_validator("source_format", "target_format")
    @classmethod
    def normalize_formats(cls, value: str) -> str:
        return _normalize_format_token(value)


class ConversionResult(BaseModel):
    """Standardized result produced by a worker upon finishing a conversion job."""

    job_id: JobId
    status: JobStatus
    output_storage_key: str | None = None
    output_filename: str | None = None
    output_size_bytes: int | None = Field(default=None, ge=0)
    duration_ms: int | None = Field(default=None, ge=0)
    completed_at: datetime = Field(default_factory=utc_now)
    error: ErrorResponse | None = None

    @model_validator(mode="after")
    def validate_terminal_consistency(self) -> ConversionResult:
        if self.status == JobStatus.completed and not self.output_storage_key:
            raise ValueError("Completed conversion result must include output_storage_key.")
        if self.status == JobStatus.failed and self.error is None:
            raise ValueError("Failed conversion result must include an ErrorResponse.")
        return self
