from __future__ import annotations

import asyncio
from pathlib import Path

from app.core.config import settings
from app.core.exceptions import ConversionError, UnsupportedFormatError
from app.infrastructure.storage.file_store import get_output_path
from app.infrastructure.utils.file_utils import get_extension, normalize_extension

# Import the specific category converters
from app.infrastructure.converters.document import DocumentConverter
from app.infrastructure.converters.image import ImageConverter
from app.infrastructure.converters.media import MediaConverter
from app.infrastructure.converters.archive import ArchiveConverter
from app.infrastructure.converters.data import DataConverter

class ConverterAdapter:
    """
    Infrastructure Facade: Routes generic conversion requests from the Business Tier
    to the specific legacy conversion libraries, enforcing timeouts and format checks.
    """
    def __init__(self):
        self._converters = {
            "document": DocumentConverter(),
            "image": ImageConverter(),
            "media": MediaConverter(),
            "archive": ArchiveConverter(),
            "data": DataConverter(),
        }

    def get_supported_targets(self, category: str) -> dict[str, list[str]]:
        converter = self._converters.get(category)
        if not converter:
            return {}
        return converter.supported_targets

    async def convert(self, job_id: str, input_path: Path, target_format: str, category: str) -> Path:
        converter = self._converters.get(category)
        if not converter:
            raise ConversionError(message=f"No conversion engine found for category: {category}")

        # Normalize and validate extensions
        source_format = normalize_extension(get_extension(input_path.name))
        target_format = normalize_extension(target_format)

        if not source_format or not target_format:
            raise UnsupportedFormatError(message="Missing source or target format.")

        # Check if the conversion pair is supported by the legacy engines
        supported = converter.supported_targets
        targets = supported.get(source_format)
        
        if not targets or target_format not in targets:
            raise UnsupportedFormatError(
                message="Unsupported conversion pair",
                cause=f"Cannot convert '{source_format}' to '{target_format}'"
            )

        # Generate the destination path
        output_path = get_output_path(job_id, target_format, input_path.stem)

        # Execute the conversion with a strict timeout
        try:
            await asyncio.wait_for(
                converter.convert(input_path, output_path),
                timeout=settings.CONVERSION_TIMEOUT_SECONDS,
            )
        except asyncio.TimeoutError as exc:
            raise ConversionError(
                message="Conversion timed out.", 
                cause=f"Exceeded the {settings.CONVERSION_TIMEOUT_SECONDS} second limit."
            ) from exc
        except Exception as exc:
            # Catching raw exceptions from 3rd party libs (like FFmpeg or Pandas)
            raise ConversionError(
                message="Underlying conversion engine failed.",
                cause=str(exc)
            ) from exc

        return output_path

# Export a singleton instance to be used by the Business Manager
converter_adapter = ConverterAdapter()