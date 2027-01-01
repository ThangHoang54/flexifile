from __future__ import annotations

import asyncio
from pathlib import Path

from app.core.config import settings
from app.core.exceptions import ConversionError, UnsupportedFormatError
from app.infrastructure.converters.archive import ArchiveConverter
from app.infrastructure.converters.base import BaseConverter
from app.infrastructure.converters.data import DataConverter
from app.infrastructure.converters.document import DocumentConverter
from app.infrastructure.converters.image import ImageConverter
from app.infrastructure.converters.media import MediaConverter
from app.infrastructure.utils.file_utils import get_extension, normalize_extension


class ConverterAdapter:
    """Routes conversion requests to category converters, enforcing format checks and timeouts."""

    def __init__(self) -> None:
        self._converters: dict[str, BaseConverter] = {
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

    def validate_conversion(self, source_format: str, target_format: str, category: str) -> tuple[str, str]:
        converter = self._converters.get(category)
        if not converter:
            raise ConversionError(message=f"No conversion engine found for category: {category}")

        normalized_source = normalize_extension(source_format)
        normalized_target = normalize_extension(target_format)
        if not normalized_source or not normalized_target:
            raise UnsupportedFormatError(message="Missing source or target format.")

        targets = converter.supported_targets.get(normalized_source)
        if not targets or normalized_target not in targets:
            raise UnsupportedFormatError(
                message="Unsupported conversion pair",
                cause=f"Cannot convert '{normalized_source}' to '{normalized_target}'",
            )
        return normalized_source, normalized_target

    async def convert_file(
        self,
        input_path: Path,
        output_path: Path,
        target_format: str,
        category: str,
    ) -> Path:
        source_format = get_extension(input_path.name)
        self.validate_conversion(source_format, target_format, category)

        converter = self._converters[category]
        try:
            await asyncio.wait_for(
                converter.convert(input_path, output_path),
                timeout=settings.CONVERSION_TIMEOUT_SECONDS,
            )
        except asyncio.TimeoutError as exc:
            raise ConversionError(
                message="Conversion timed out.",
                cause=f"Exceeded the {settings.CONVERSION_TIMEOUT_SECONDS} second limit.",
            ) from exc
        except Exception as exc:
            raise ConversionError(
                message="Underlying conversion engine failed.",
                cause=str(exc),
            ) from exc

        return output_path


converter_adapter = ConverterAdapter()
