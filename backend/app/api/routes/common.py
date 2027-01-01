from __future__ import annotations

from app.core.constants import API_PREFIX
from app.schemas.conversion import ConversionCategory, FormatPath


def build_format_paths(
    category: ConversionCategory,
    supported: dict[str, list[str]],
) -> list[FormatPath]:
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
