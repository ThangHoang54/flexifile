from __future__ import annotations

import json
import re
import shutil
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, BinaryIO

from app.core.config import settings
from app.core.exceptions import FileTooLargeError, StorageError
from app.infrastructure.utils.file_utils import get_extension, get_mime_type
from app.storage.base import StorageService, StoredFileMetadata

_SAFE_NAMESPACE_RE = re.compile(r"^[a-zA-Z0-9_-]+$")
_SAFE_EXT_RE = re.compile(r"^[a-zA-Z0-9.]+$")
_META_SUFFIX = ".meta.json"
_CHUNK_SIZE = 1024 * 1024


def _utc_now() -> datetime:
    return datetime.now(timezone.utc)


def _sanitize_namespace(namespace: str) -> str:
    cleaned = (namespace or "uploads").strip().strip("/")
    if not _SAFE_NAMESPACE_RE.match(cleaned):
        raise StorageError("Invalid storage namespace.")
    return cleaned


def _sanitize_extension(extension: str | None) -> str:
    if not extension:
        return ""
    cleaned = extension.strip().lower().lstrip(".")
    if not cleaned or not _SAFE_EXT_RE.match(cleaned) or ".." in cleaned:
        return ""
    return f".{cleaned}"


def _sanitize_display_filename(filename: str | None) -> str | None:
    if not filename:
        return None
    name = Path(filename).name.strip()
    return name or None


class LocalFilesystemStorageService(StorageService):
    """Local filesystem adapter using generated opaque storage identifiers."""

    def __init__(self, root_dir: str | Path | None = None) -> None:
        base = Path(root_dir) if root_dir is not None else Path(settings.STORAGE_ROOT)
        self._root = base.resolve()

    def ensure_ready(self) -> None:
        self._root.mkdir(parents=True, exist_ok=True)
        for namespace in ("uploads", "outputs", "temp"):
            (self._root / namespace).mkdir(parents=True, exist_ok=True)

    def _generate_key(self, namespace: str, extension: str | None = None) -> str:
        safe_ns = _sanitize_namespace(namespace)
        safe_ext = _sanitize_extension(extension)
        return f"{safe_ns}/{uuid.uuid4().hex}{safe_ext}"

    def _resolve_key(self, storage_key: str) -> Path:
        if not storage_key or "\x00" in storage_key:
            raise StorageError("Invalid storage key.")
        normalized = storage_key.replace("\\", "/").lstrip("/")
        if normalized.startswith("/") or ".." in normalized.split("/") or ":" in normalized:
            raise StorageError("Invalid storage key.")
        resolved = (self._root / normalized).resolve()
        if not resolved.is_relative_to(self._root) or resolved == self._root:
            raise StorageError("Invalid storage key.")
        return resolved

    def _meta_path(self, object_path: Path) -> Path:
        return object_path.with_name(f"{object_path.name}{_META_SUFFIX}")

    def _write_metadata(self, object_path: Path, metadata: StoredFileMetadata) -> None:
        meta_path = self._meta_path(object_path)
        meta_path.write_text(metadata.model_dump_json(), encoding="utf-8")

    def save(
        self,
        data: bytes | BinaryIO,
        *,
        namespace: str = "uploads",
        extension: str | None = None,
        original_filename: str | None = None,
        content_type: str | None = None,
        max_bytes: int | None = None,
    ) -> StoredFileMetadata:
        safe_original = _sanitize_display_filename(original_filename)
        inferred_ext = extension or (get_extension(safe_original) if safe_original else None)
        storage_key = self._generate_key(namespace, inferred_ext)
        destination = self._resolve_key(storage_key)
        destination.parent.mkdir(parents=True, exist_ok=True)

        bytes_written = 0
        try:
            with destination.open("wb") as handle:
                if isinstance(data, (bytes, bytearray)):
                    bytes_written = len(data)
                    if max_bytes is not None and bytes_written > max_bytes:
                        raise FileTooLargeError(
                            f"File exceeds {settings.MAX_FILE_SIZE_MB}MB limit."
                        )
                    handle.write(data)
                else:
                    while True:
                        chunk = data.read(_CHUNK_SIZE)
                        if not chunk:
                            break
                        bytes_written += len(chunk)
                        if max_bytes is not None and bytes_written > max_bytes:
                            raise FileTooLargeError(
                                f"File exceeds {settings.MAX_FILE_SIZE_MB}MB limit."
                            )
                        handle.write(chunk)
        except FileTooLargeError:
            destination.unlink(missing_ok=True)
            raise
        except Exception as exc:
            destination.unlink(missing_ok=True)
            raise StorageError("Failed to save file to storage.") from exc

        now = _utc_now()
        resolved_content_type = content_type or get_mime_type(safe_original or storage_key)
        metadata = StoredFileMetadata(
            storage_key=storage_key,
            size_bytes=bytes_written,
            content_type=resolved_content_type,
            original_filename=safe_original,
            created_at=now,
            updated_at=now,
        )
        self._write_metadata(destination, metadata)
        return metadata

    async def save_upload_stream(
        self,
        upload_file: Any,
        *,
        namespace: str = "uploads",
        max_bytes: int | None = None,
    ) -> StoredFileMetadata:
        raw_filename = getattr(upload_file, "filename", None)
        if not raw_filename:
            raise StorageError("Uploaded file is missing a filename.")

        safe_original = _sanitize_display_filename(raw_filename)
        inferred_ext = get_extension(safe_original or raw_filename)
        storage_key = self._generate_key(namespace, inferred_ext)
        destination = self._resolve_key(storage_key)
        destination.parent.mkdir(parents=True, exist_ok=True)

        bytes_written = 0
        try:
            with destination.open("wb") as handle:
                while True:
                    chunk = await upload_file.read(_CHUNK_SIZE)
                    if not chunk:
                        break
                    bytes_written += len(chunk)
                    if max_bytes is not None and bytes_written > max_bytes:
                        raise FileTooLargeError(
                            f"File exceeds {settings.MAX_FILE_SIZE_MB}MB limit."
                        )
                    handle.write(chunk)
        except FileTooLargeError:
            destination.unlink(missing_ok=True)
            raise
        except Exception as exc:
            destination.unlink(missing_ok=True)
            raise StorageError("Failed to store uploaded file.") from exc
        finally:
            close_fn = getattr(upload_file, "close", None)
            if callable(close_fn):
                await close_fn()

        now = _utc_now()
        content_type = getattr(upload_file, "content_type", None) or get_mime_type(
            safe_original or storage_key
        )
        metadata = StoredFileMetadata(
            storage_key=storage_key,
            size_bytes=bytes_written,
            content_type=content_type,
            original_filename=safe_original,
            created_at=now,
            updated_at=now,
        )
        self._write_metadata(destination, metadata)
        return metadata

    def save_from_path(
        self,
        local_path: Path,
        *,
        namespace: str = "outputs",
        extension: str | None = None,
        original_filename: str | None = None,
        content_type: str | None = None,
    ) -> StoredFileMetadata:
        if not local_path.exists() or not local_path.is_file():
            raise StorageError("Source file does not exist.")
        with local_path.open("rb") as handle:
            return self.save(
                handle,
                namespace=namespace,
                extension=extension or get_extension(local_path.name),
                original_filename=original_filename or local_path.name,
                content_type=content_type or get_mime_type(original_filename or local_path.name),
            )

    def open(self, storage_key: str) -> BinaryIO:
        target = self._resolve_key(storage_key)
        if not target.exists() or not target.is_file():
            raise StorageError(f"Stored object not found for key '{storage_key}'.")
        try:
            return target.open("rb")
        except OSError as exc:
            raise StorageError(f"Unable to open stored object '{storage_key}'.") from exc

    def read(self, storage_key: str) -> bytes:
        with self.open(storage_key) as handle:
            return handle.read()

    def delete(self, storage_key: str) -> bool:
        target = self._resolve_key(storage_key)
        meta_path = self._meta_path(target)
        existed = target.exists()
        target.unlink(missing_ok=True)
        meta_path.unlink(missing_ok=True)
        return existed

    def exists(self, storage_key: str) -> bool:
        try:
            target = self._resolve_key(storage_key)
        except StorageError:
            return False
        return target.exists() and target.is_file()

    def get_metadata(self, storage_key: str) -> StoredFileMetadata:
        target = self._resolve_key(storage_key)
        if not target.exists() or not target.is_file():
            raise StorageError(f"Stored object not found for key '{storage_key}'.")

        meta_path = self._meta_path(target)
        if meta_path.exists():
            try:
                raw = json.loads(meta_path.read_text(encoding="utf-8"))
                return StoredFileMetadata.model_validate(raw)
            except Exception:
                pass

        stat = target.stat()
        mtime = datetime.fromtimestamp(stat.st_mtime, tz=timezone.utc)
        ctime = datetime.fromtimestamp(stat.st_ctime, tz=timezone.utc)
        return StoredFileMetadata(
            storage_key=storage_key.replace("\\", "/").lstrip("/"),
            size_bytes=stat.st_size,
            content_type=get_mime_type(storage_key),
            original_filename=None,
            created_at=ctime,
            updated_at=mtime,
        )

    def get_size(self, storage_key: str) -> int:
        target = self._resolve_key(storage_key)
        if not target.exists() or not target.is_file():
            raise StorageError(f"Stored object not found for key '{storage_key}'.")
        return target.stat().st_size

    def list_keys(self, prefix: str = "") -> list[str]:
        if not self._root.exists():
            return []
        normalized_prefix = prefix.replace("\\", "/").strip("/")
        search_root = self._resolve_key(normalized_prefix) if normalized_prefix else self._root
        if not search_root.exists():
            return []

        keys: list[str] = []
        for path in search_root.rglob("*"):
            if path.is_file() and not path.name.endswith(_META_SUFFIX):
                rel = path.relative_to(self._root).as_posix()
                keys.append(rel)
        return sorted(keys)

    def cleanup_expired(self, ttl_seconds: int) -> int:
        now = _utc_now()
        deleted = 0
        for key in self.list_keys():
            try:
                meta = self.get_metadata(key)
                age = (now - meta.updated_at).total_seconds()
                if age > ttl_seconds:
                    if self.delete(key):
                        deleted += 1
            except StorageError:
                continue
        return deleted
