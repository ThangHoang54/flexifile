class ConversionError(Exception):
    """Raised when a conversion fails inside the service layer."""


class UnsupportedFormatError(Exception):
    """Raised when a requested source/target format pair is unsupported."""


class FileTooLargeError(Exception):
    """Raised when an uploaded file exceeds the configured size limit."""


class StorageError(Exception):
    """Raised when file storage operations fail."""
