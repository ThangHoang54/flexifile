from __future__ import annotations
import inspect
from pathlib import Path
from typing import Callable, Awaitable, Any

class LegacyModuleConverter:
    """
    Introspects a legacy module to automatically build supported targets
    and route conversion requests based on function names.
    """
    def __init__(self, legacy_module: Any):
        self.module = legacy_module
        self.supported_targets: dict[str, list[str]] = {}
        self._routes: dict[tuple[str, str], Callable[..., Awaitable[None]]] = {}
        self._build_routes()

    def _build_routes(self) -> None:
        """Finds all functions named convert_<source>_to_<target>"""
        for name, func in inspect.getmembers(self.module, inspect.iscoroutinefunction):
            if name.startswith("convert_") and "_to_" in name:
                parts = name.replace("convert_", "").split("_to_")
                if len(parts) == 2:
                    source = parts[0].replace("_", ".") # e.g., tar_gz -> tar.gz
                    target = parts[1].replace("_", ".")
                    
                    # Add to routing table
                    self._routes[(source, target)] = func
                    
                    # Add to supported targets dictionary
                    if source not in self.supported_targets:
                        self.supported_targets[source] = []
                    self.supported_targets[source].append(target)

    async def convert(self, input_path: Path, output_path: Path) -> None:
        """Executes the appropriate conversion function."""
        # Extract extensions from paths (e.g., "csv", "json")
        source_ext = input_path.name.split(".", 1)[-1].lower()
        target_ext = output_path.name.split(".", 1)[-1].lower()

        func = self._routes.get((source_ext, target_ext))
        if not func:
            raise ValueError(f"No conversion logic found for {source_ext} -> {target_ext}")

        # Execute the pure Python function
        await func(input_path, output_path)