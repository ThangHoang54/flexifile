from __future__ import annotations

import sys
import unittest
import uuid
from pathlib import Path

from pydantic import ValidationError

BACKEND_ROOT = Path(__file__).resolve().parents[2]
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))

from app.schemas.contracts import (
    ConversionCategory,
    ConversionRequest,
    ConversionResult,
    ErrorResponse,
    JobCreateResponse,
    JobMetadata,
    JobStatus,
    WorkerTaskPayload,
    generate_job_id,
    validate_job_id,
)


class TestApiAndJobContracts(unittest.TestCase):
    def test_job_id_generation_and_validation(self) -> None:
        job_id = generate_job_id()
        parsed = uuid.UUID(job_id)
        self.assertEqual(parsed.version, 4)
        self.assertEqual(validate_job_id(job_id), job_id)

        with self.assertRaises(ValueError):
            validate_job_id("not-a-valid-uuid")

    def test_job_status_enum_and_transitions(self) -> None:
        self.assertEqual(JobStatus("QUEUED"), JobStatus.queued)
        self.assertEqual(JobStatus("pending"), JobStatus.queued)
        self.assertTrue(JobStatus.queued.can_transition_to(JobStatus.processing))
        self.assertTrue(JobStatus.processing.can_transition_to(JobStatus.completed))
        self.assertTrue(JobStatus.processing.can_transition_to(JobStatus.failed))
        self.assertFalse(JobStatus.completed.can_transition_to(JobStatus.processing))
        self.assertFalse(JobStatus.failed.can_transition_to(JobStatus.completed))

        with self.assertRaises(ValueError):
            JobStatus("unknown_state")

    def test_conversion_request_normalizes_formats(self) -> None:
        req = ConversionRequest(
            category="DOCUMENT",
            source_format=".DOCX ",
            target_format=".PDF",
            original_filename="report.docx",
        )
        self.assertEqual(req.category, ConversionCategory.document)
        self.assertEqual(req.source_format, "docx")
        self.assertEqual(req.target_format, "pdf")

    def test_worker_task_payload_json_roundtrip(self) -> None:
        job_id = generate_job_id()
        payload = WorkerTaskPayload(
            job_id=job_id,
            category=ConversionCategory.data,
            source_format="csv",
            target_format="json",
            input_storage_key="uploads/1234.csv",
            original_filename="sales.csv",
            timeout_seconds=90,
        )
        raw = payload.model_dump_json()
        restored = WorkerTaskPayload.model_validate_json(raw)
        self.assertEqual(restored.job_id, job_id)
        self.assertEqual(restored.schema_version, "1.0")
        self.assertEqual(restored.category, ConversionCategory.data)

    def test_worker_payload_rejects_invalid_job_id(self) -> None:
        with self.assertRaises(ValidationError):
            WorkerTaskPayload(
                job_id="bad-id",
                category=ConversionCategory.image,
                source_format="png",
                target_format="jpg",
                input_storage_key="uploads/x.png",
                original_filename="x.png",
            )

    def test_conversion_result_enforces_terminal_invariants(self) -> None:
        job_id = generate_job_id()

        with self.assertRaises(ValidationError):
            ConversionResult(job_id=job_id, status=JobStatus.completed)

        with self.assertRaises(ValidationError):
            ConversionResult(job_id=job_id, status=JobStatus.failed)

        ok = ConversionResult(
            job_id=job_id,
            status=JobStatus.completed,
            output_storage_key="outputs/abc.json",
            output_filename="sales.json",
            output_size_bytes=256,
            duration_ms=42,
        )
        self.assertEqual(ok.status, JobStatus.completed)

        failed = ConversionResult(
            job_id=job_id,
            status=JobStatus.failed,
            error=ErrorResponse(
                error="CONVERSION_FAILED",
                message="Engine crashed",
                job_id=job_id,
            ),
        )
        self.assertEqual(failed.error.error, "CONVERSION_FAILED")

    def test_job_metadata_and_create_response_contracts(self) -> None:
        job_id = generate_job_id()
        meta = JobMetadata(
            job_id=job_id,
            category=ConversionCategory.archive,
            source_format="zip",
            target_format="tar.gz",
            original_filename="bundle.zip",
            input_storage_key="uploads/bundle-id.zip",
            file_size_bytes=1024,
        )
        self.assertEqual(meta.status, JobStatus.queued)

        resp = JobCreateResponse(
            job_id=job_id,
            status=JobStatus.queued,
            category=ConversionCategory.archive,
            source_format="zip",
            target_format="tar.gz",
        )
        self.assertEqual(resp.job_id, meta.job_id)


if __name__ == "__main__":
    unittest.main()
