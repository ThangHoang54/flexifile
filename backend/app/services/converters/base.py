from __future__ import annotations

from abc import ABC, abstractmethod
from pathlib import Path


class BaseConverter(ABC):
    @abstractmethod
    async def convert(self, input_path: Path, output_path: Path) -> None:
        """Convert input_path to output_path."""

    @property
    @abstractmethod
    def supported_targets(self) -> dict[str, list[str]]:
        """Return supported conversion targets per source."""
