from __future__ import annotations

from abc import ABC, abstractmethod
from pathlib import Path
from typing import Dict, List


class BaseConverter(ABC):
    @abstractmethod
    async def convert(self, input_path: Path, output_path: Path) -> None:
        """Convert input_path to output_path."""

    @property
    @abstractmethod
    def supported_targets(self) -> Dict[str, List[str]]:
        """Return supported conversion targets per source."""
