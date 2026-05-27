from __future__ import annotations
from app.core.constants import API_PREFIX
from app.presentation.schemas.conversion import ConversionCategory, FormatPath

def build_format_paths(
    category: ConversionCategory,
    supported: dict[str, list[str]],
) -> list[FormatPath]:
    """Builds the URL paths for supported formats to return to the client."""
    paths: list[FormatPath] = []
    for source, targets in supported.items():
        for target in targets:
            paths.append(
                FormatPath(
                    source=source,
                    target=target,
                    path=f"{API_PREFIX}/convert/{category.value}",
                )
            )
    return paths