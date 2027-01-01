from __future__ import annotations


class BaseAppException(Exception):
    """Base exception that maps cleanly to the Global API Failure shape."""

    def __init__(
        self,
        error_code: str,
        message: str,
        cause: str | None = None,
        valid_example: str | None = None,
    ):
        self.error_code = error_code
        self.message = message
        self.cause = cause
        self.valid_example = valid_example
        super().__init__(self.message)


class ConfigurationError(RuntimeError):
    """Raised on startup when required environment configuration is missing or invalid."""


class ConversionError(BaseAppException):
    """Raised when a conversion fails during internal processing."""

    def __init__(self, message: str, cause: str | None = None):
        super().__init__(
            error_code="CONVERSION_FAILED",
            message=message,
            cause=cause,
        )


class UnsupportedFormatError(BaseAppException):
    """Raised when a requested source/target format pair is unsupported."""

    def __init__(self, message: str, cause: str | None = None):
        super().__init__(
            error_code="UNSUPPORTED_FORMAT",
            message=message,
            cause=cause,
            valid_example="Valid targets vary by source. E.g., convert docx to pdf.",
        )


class FileTooLargeError(BaseAppException):
    """Raised when an uploaded file exceeds the configured size limit."""

    def __init__(self, message: str, cause: str | None = None):
        super().__init__(
            error_code="PAYLOAD_TOO_LARGE",
            message=message,
            cause=cause,
        )


class StorageError(BaseAppException):
    """Raised when file storage I/O operations fail."""

    def __init__(self, message: str, cause: str | None = None):
        super().__init__(
            error_code="STORAGE_ERROR",
            message=message,
            cause=cause,
        )


class ServiceUnavailableError(BaseAppException):
    """Raised when an optional external integration is disabled or unreachable."""

    def __init__(self, message: str, cause: str | None = None):
        super().__init__(
            error_code="SERVICE_UNAVAILABLE",
            message=message,
            cause=cause,
        )
