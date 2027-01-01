from __future__ import annotations

from enum import Enum
from pathlib import Path
from typing import Any

from pydantic import Field, field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

from app.core.exceptions import ConfigurationError

_BACKEND_DIR = Path(__file__).resolve().parents[2]
_REPO_ROOT = _BACKEND_DIR.parent
_ENV_FILES = (_REPO_ROOT / ".env", _BACKEND_DIR / ".env")


class AppEnvironment(str, Enum):
    development = "development"
    staging = "staging"
    production = "production"


class RuntimeSettings(BaseSettings):
    """Shared runtime configuration used consistently by both API and worker services."""

    APP_ENV: AppEnvironment = AppEnvironment.development
    DEBUG: bool = False
    LOG_LEVEL: str = "INFO"

    # Storage & Conversion Limits
    STORAGE_BACKEND: str = "local"
    STORAGE_ROOT: str = "storage"
    UPLOAD_DIR: str = "storage/uploads"
    OUTPUT_DIR: str = "storage/outputs"
    MAX_FILE_SIZE_MB: int = Field(default=100, gt=0)
    FILE_TTL_MINUTES: int = Field(default=30, gt=0)
    CONVERSION_TIMEOUT_SECONDS: int = Field(default=120, gt=0)

    # Queue / Redis
    REDIS_URL: str | None = None
    QUEUE_NAME: str = "flexifile:conversions"

    @field_validator("LOG_LEVEL", mode="before")
    @classmethod
    def normalize_log_level(cls, value: str) -> str:
        return (value or "INFO").strip().upper()

    @field_validator("REDIS_URL", mode="before")
    @classmethod
    def empty_str_to_none(cls, value: Any) -> Any:
        if isinstance(value, str) and not value.strip():
            return None
        return value

    @property
    def is_production(self) -> bool:
        return self.APP_ENV == AppEnvironment.production

    @property
    def is_development(self) -> bool:
        return self.APP_ENV == AppEnvironment.development

    model_config = SettingsConfigDict(
        env_file=_ENV_FILES,
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )


class APISettings(RuntimeSettings):
    """Runtime configuration for the FastAPI HTTP service."""

    APP_NAME: str = "FlexiFile API"
    APP_VERSION: str = "1.0.0"
    HOST: str = "0.0.0.0"
    PORT: int = Field(default=8001, gt=0, le=65535)

    ALLOWED_ORIGINS: Any = [
        "http://localhost:3000",
        "https://flexifile.vercel.app",
    ]

    # Optional Integrations (disabled by default so startup does not require external keys)
    EMAILJS_ENABLED: bool = False
    EMAILJS_SERVICE_ID: str | None = None
    EMAILJS_TEMPLATE_ID: str | None = None
    EMAILJS_PUBLIC_KEY: str | None = None
    EMAILJS_PRIVATE_KEY: str | None = None

    GROQ_ENABLED: bool = False
    GROQ_API_KEY: str | None = None

    @field_validator(
        "EMAILJS_SERVICE_ID",
        "EMAILJS_TEMPLATE_ID",
        "EMAILJS_PUBLIC_KEY",
        "EMAILJS_PRIVATE_KEY",
        "GROQ_API_KEY",
        mode="before",
    )
    @classmethod
    def clean_optional_secret(cls, value: Any) -> str | None:
        if value is None:
            return None
        cleaned = str(value).strip()
        return cleaned or None

    @field_validator("ALLOWED_ORIGINS", mode="before")
    @classmethod
    def parse_allowed_origins(cls, value: str | list[str]) -> list[str]:
        if isinstance(value, list):
            return [str(origin).strip() for origin in value if str(origin).strip()]
        if not value:
            return []
        return [origin.strip() for origin in str(value).split(",") if origin.strip()]

    @property
    def emailjs_configured(self) -> bool:
        return all(
            [
                self.EMAILJS_SERVICE_ID,
                self.EMAILJS_TEMPLATE_ID,
                self.EMAILJS_PUBLIC_KEY,
                self.EMAILJS_PRIVATE_KEY,
            ]
        )

    @property
    def groq_configured(self) -> bool:
        return bool(self.GROQ_API_KEY)

    @model_validator(mode="after")
    def validate_startup_requirements(self) -> APISettings:
        errors: list[str] = []

        if self.EMAILJS_ENABLED and not self.emailjs_configured:
            missing = [
                name
                for name, val in (
                    ("EMAILJS_SERVICE_ID", self.EMAILJS_SERVICE_ID),
                    ("EMAILJS_TEMPLATE_ID", self.EMAILJS_TEMPLATE_ID),
                    ("EMAILJS_PUBLIC_KEY", self.EMAILJS_PUBLIC_KEY),
                    ("EMAILJS_PRIVATE_KEY", self.EMAILJS_PRIVATE_KEY),
                )
                if not val
            ]
            errors.append(
                f"EMAILJS_ENABLED is true but required variables are missing: {', '.join(missing)}"
            )

        if self.GROQ_ENABLED and not self.groq_configured:
            errors.append("GROQ_ENABLED is true but required variable GROQ_API_KEY is missing")

        if self.is_production:
            if self.DEBUG:
                errors.append("DEBUG must be false when APP_ENV=production")
            if not self.ALLOWED_ORIGINS:
                errors.append("ALLOWED_ORIGINS must not be empty when APP_ENV=production")

        if errors:
            raise ConfigurationError("Invalid API configuration:\n- " + "\n- ".join(errors))
        return self


class WorkerSettings(RuntimeSettings):
    """Runtime configuration for background conversion worker processes."""

    WORKER_CONCURRENCY: int = Field(default=2, gt=0)
    WORKER_POLL_INTERVAL_SECONDS: float = Field(default=1.0, gt=0)
    WORKER_MAX_RETRIES: int = Field(default=2, ge=0)

    @model_validator(mode="after")
    def validate_worker_requirements(self) -> WorkerSettings:
        errors: list[str] = []
        if self.is_production and not self.REDIS_URL:
            errors.append("REDIS_URL is required for worker when APP_ENV=production")
        if errors:
            raise ConfigurationError("Invalid Worker configuration:\n- " + "\n- ".join(errors))
        return self


# Backward-compatible alias
Settings = APISettings

settings = APISettings()


def get_api_settings() -> APISettings:
    return settings


def get_worker_settings() -> WorkerSettings:
    return WorkerSettings()
