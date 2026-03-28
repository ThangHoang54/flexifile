from __future__ import annotations

import mimetypes
from pathlib import Path

COMPOUND_EXTENSIONS = (".tar.gz", ".tar.bz2", ".tar.xz")

ALIAS_EXTENSIONS = {
    "jpeg": "jpg",
    "tif": "tiff",
    "htm": "html",
    "md": "markdown",
    "tar_gz": "tar.gz",
    "tar_bz2": "tar.bz2",
    "tar_xz": "tar.xz",
}


def get_extension(filename: str) -> str:
    lowered = filename.lower()
    for ext in COMPOUND_EXTENSIONS:
        if lowered.endswith(ext):
            return ext.lstrip(".")
    return Path(lowered).suffix.lstrip(".")


def normalize_extension(extension: str) -> str:
    if not extension:
        return extension
    normalized = extension.lower().lstrip(".")
    return ALIAS_EXTENSIONS.get(normalized, normalized)


def get_mime_type(path: str) -> str:
    mime, _ = mimetypes.guess_type(path)
    return mime or "application/octet-stream"


def human_readable_size(num_bytes: int) -> str:
    size = float(num_bytes)
    for unit in ("B", "KB", "MB", "GB", "TB"):
        if size < 1024.0:
            return f"{size:.1f} {unit}"
        size /= 1024.0
    return f"{size:.1f} PB"
