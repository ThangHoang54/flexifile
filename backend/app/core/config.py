from __future__ import annotations
from typing import Any

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "FlexiFile API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False # Set to True for development, False for production
    HOST: str = "0.0.0.0"
    PORT: int = 8001

    ALLOWED_ORIGINS: Any = [
        "http://localhost:3000",
        "https://flexifile.vercel.app",
    ]

    UPLOAD_DIR: str = "storage/uploads"
    OUTPUT_DIR: str = "storage/outputs"
    MAX_FILE_SIZE_MB: int = 100
    FILE_TTL_MINUTES: int = 30
    CONVERSION_TIMEOUT_SECONDS: int = 120

    EMAILJS_SERVICE_ID: str
    EMAILJS_TEMPLATE_ID: str
    EMAILJS_PUBLIC_KEY: str
    EMAILJS_PRIVATE_KEY: str

    GROQ_API_KEY: str 

    @field_validator("ALLOWED_ORIGINS", mode="before")
    def parse_allowed_origins(cls, value: str | list[str]) -> list[str]:
        if isinstance(value, list):
            return value
        if not value:
            return []
        # Splits the comma-separated string 
        return [origin.strip() for origin in value.split(",") if origin.strip()]

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )

settings = Settings()
