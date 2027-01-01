from __future__ import annotations

from pathlib import Path

from app.converters.adapter import ConverterAdapter, converter_adapter
from app.storage.base import StorageInterface
from app.storage import get_storage


class ConversionWorker:
    """Executes conversion jobs independently of FastAPI HTTP route handlers."""

    def __init__(
        self,
        converter: ConverterAdapter | None = None,
        storage: StorageInterface | None = None,
    ) -> None:
        self._converter = converter or converter_adapter
        self._storage = storage or get_storage()

    async def execute(
        self,
        job_id: str,
        input_path: Path,
        target_format: str,
        category: str,
    ) -> Path:
        output_path = self._storage.get_output_path(
            job_id=job_id,
            target_format=target_format,
            original_filename=input_path.stem,
        )
        return await self._converter.convert_file(
            input_path=input_path,
            output_path=output_path,
            target_format=target_format,
            category=category,
        )
