"""Backward-compatible shim delegating to app.services.conversion_service."""

from __future__ import annotations

from fastapi import UploadFile

from app.services import get_conversion_service


class ConversionManager:
    @staticmethod
    def get_supported_formats(category: str) -> dict[str, list[str]]:
        return get_conversion_service().get_supported_formats(category)

    @staticmethod
    async def process_file(file: UploadFile, target_format: str, category: str) -> dict:
        return await get_conversion_service().submit_conversion(
            file=file,
            target_format=target_format,
            category=category,
        )
