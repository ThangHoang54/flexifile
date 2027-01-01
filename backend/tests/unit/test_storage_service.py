from __future__ import annotations

import io
import os
import sys
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

from fastapi.testclient import TestClient

BACKEND_ROOT = Path(__file__).resolve().parents[2]
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))

from app.core.exceptions import FileTooLargeError, StorageError
from app.storage.local import LocalFilesystemStorageService


class _FakeUploadFile:
    def __init__(self, filename: str, content: bytes, content_type: str = "text/plain") -> None:
        self.filename = filename
        self.content_type = content_type
        self._buf = io.BytesIO(content)
        self.closed = False

    async def read(self, size: int = -1) -> bytes:
        return self._buf.read(size)

    async def close(self) -> None:
        self.closed = True


class TestLocalFilesystemStorageService(unittest.IsolatedAsyncioTestCase):
    def setUp(self) -> None:
        self._tmp = tempfile.TemporaryDirectory(prefix="ff-storage-test-")
        self.root = Path(self._tmp.name)
        self.storage = LocalFilesystemStorageService(root_dir=self.root)
        self.storage.ensure_ready()

    def tearDown(self) -> None:
        self._tmp.cleanup()

    def test_save_read_open_metadata_size_exists_and_delete(self) -> None:
        payload = b"hello flexifile storage"
        meta = self.storage.save(
            payload,
            namespace="uploads",
            extension="txt",
            original_filename="greeting.txt",
            content_type="text/plain",
        )

        self.assertTrue(meta.storage_key.startswith("uploads/"))
        self.assertTrue(meta.storage_key.endswith(".txt"))
        self.assertNotIn("greeting.txt", meta.storage_key)
        self.assertNotIn(str(self.root), meta.storage_key)
        self.assertEqual(meta.size_bytes, len(payload))
        self.assertEqual(meta.original_filename, "greeting.txt")

        self.assertTrue(self.storage.exists(meta.storage_key))
        self.assertEqual(self.storage.get_size(meta.storage_key), len(payload))
        self.assertEqual(self.storage.read(meta.storage_key), payload)

        with self.storage.open(meta.storage_key) as stream:
            self.assertEqual(stream.read(), payload)

        fetched = self.storage.get_metadata(meta.storage_key)
        self.assertEqual(fetched.storage_key, meta.storage_key)
        self.assertEqual(fetched.original_filename, "greeting.txt")
        self.assertNotIn(str(self.root), fetched.model_dump_json())

        self.assertTrue(self.storage.delete(meta.storage_key))
        self.assertFalse(self.storage.exists(meta.storage_key))
        self.assertFalse(self.storage.delete(meta.storage_key))

    async def test_save_upload_stream_uses_generated_id_and_enforces_max_bytes(self) -> None:
        upload = _FakeUploadFile("../../evil.csv", b"a,b\n1,2\n", "text/csv")
        meta = await self.storage.save_upload_stream(upload, namespace="uploads", max_bytes=1024)
        self.assertTrue(upload.closed)
        self.assertTrue(meta.storage_key.startswith("uploads/"))
        self.assertNotIn("..", meta.storage_key)
        self.assertNotIn("evil", meta.storage_key)
        self.assertEqual(meta.original_filename, "evil.csv")

        oversized = _FakeUploadFile("huge.bin", b"x" * 200)
        with self.assertRaises(FileTooLargeError):
            await self.storage.save_upload_stream(oversized, namespace="uploads", max_bytes=50)
        self.assertTrue(oversized.closed)

    def test_save_from_path_and_materialize_to_path(self) -> None:
        src = self.root / "external.json"
        src.write_text('{"ok": true}', encoding="utf-8")

        meta = self.storage.save_from_path(src, namespace="outputs", original_filename="result.json")
        self.assertTrue(meta.storage_key.startswith("outputs/"))
        self.assertEqual(meta.original_filename, "result.json")

        dest = self.root / "scratch" / "copy.json"
        self.storage.materialize_to_path(meta.storage_key, dest)
        self.assertEqual(dest.read_text(encoding="utf-8"), '{"ok": true}')

    def test_path_traversal_is_rejected_without_leaking_root_path(self) -> None:
        for bad_key in ("../secret.txt", "uploads/../../etc/passwd", "/etc/passwd", "C:\\Windows\\win.ini"):
            self.assertFalse(self.storage.exists(bad_key))
            with self.assertRaises(StorageError) as ctx:
                self.storage.read(bad_key)
            self.assertNotIn(str(self.root), str(ctx.exception))

    def test_cleanup_expired_removes_only_stale_objects(self) -> None:
        fresh = self.storage.save(b"fresh", namespace="uploads", extension="txt")
        stale = self.storage.save(b"stale", namespace="outputs", extension="txt")

        # Backdate stale metadata
        stale_meta = self.storage.get_metadata(stale.storage_key)
        stale_meta.updated_at = datetime.now(timezone.utc) - timedelta(hours=2)
        stale_path = (self.root / stale.storage_key).with_name(f"{Path(stale.storage_key).name}.meta.json")
        stale_path.write_text(stale_meta.model_dump_json(), encoding="utf-8")

        removed = self.storage.cleanup_expired(ttl_seconds=1800)
        self.assertEqual(removed, 1)
        self.assertTrue(self.storage.exists(fresh.storage_key))
        self.assertFalse(self.storage.exists(stale.storage_key))

    def test_end_to_end_convert_and_download_does_not_leak_filesystem_paths(self) -> None:
        from main import app

        client = TestClient(app)
        csv_content = b"name,score\nAlice,95\nBob,88\n"

        convert_resp = client.post(
            "/api/convert/data",
            data={"target_format": "json"},
            files={"input_file": ("scores.csv", csv_content, "text/csv")},
        )
        self.assertEqual(convert_resp.status_code, 200, convert_resp.text)
        body = convert_resp.json()
        job_id = body["data"]["job_id"]
        self.assertEqual(body["data"]["status"], "completed")
        self.assertNotIn(str(BACKEND_ROOT), convert_resp.text)

        download_resp = client.get(f"/api/download/{job_id}")
        self.assertEqual(download_resp.status_code, 200, download_resp.text)
        self.assertIn("Alice", download_resp.text)
        self.assertIn("scores_flexifile_converted_.json", download_resp.headers.get("content-disposition", ""))


if __name__ == "__main__":
    unittest.main()
