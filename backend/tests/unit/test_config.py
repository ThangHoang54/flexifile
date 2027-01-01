from __future__ import annotations

import os
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

BACKEND_ROOT = Path(__file__).resolve().parents[2]
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))

from app.core.config import APISettings, AppEnvironment, WorkerSettings
from app.core.exceptions import ConfigurationError


class TestEnvironmentConfiguration(unittest.TestCase):
    def test_api_starts_in_dev_without_optional_integration_keys(self) -> None:
        with patch.dict(os.environ, {}, clear=True):
            cfg = APISettings(
                _env_file=None,
                APP_ENV=AppEnvironment.development,
                EMAILJS_ENABLED=False,
                GROQ_ENABLED=False,
            )
            self.assertTrue(cfg.is_development)
            self.assertFalse(cfg.emailjs_configured)
            self.assertFalse(cfg.groq_configured)

    def test_enabled_emailjs_requires_all_credentials(self) -> None:
        with patch.dict(os.environ, {}, clear=True):
            with self.assertRaises(ConfigurationError) as ctx:
                APISettings(
                    _env_file=None,
                    EMAILJS_ENABLED=True,
                    EMAILJS_SERVICE_ID="svc_123",
                )
            message = str(ctx.exception)
            self.assertIn("EMAILJS_TEMPLATE_ID", message)
            self.assertIn("EMAILJS_PUBLIC_KEY", message)
            self.assertIn("EMAILJS_PRIVATE_KEY", message)

    def test_enabled_groq_requires_api_key(self) -> None:
        with patch.dict(os.environ, {}, clear=True):
            with self.assertRaises(ConfigurationError) as ctx:
                APISettings(_env_file=None, GROQ_ENABLED=True)
            self.assertIn("GROQ_API_KEY", str(ctx.exception))

    def test_production_disallows_debug_and_empty_origins(self) -> None:
        with patch.dict(os.environ, {}, clear=True):
            with self.assertRaises(ConfigurationError) as ctx:
                APISettings(
                    _env_file=None,
                    APP_ENV=AppEnvironment.production,
                    DEBUG=True,
                    ALLOWED_ORIGINS="",
                )
            message = str(ctx.exception)
            self.assertIn("DEBUG", message)
            self.assertIn("ALLOWED_ORIGINS", message)

    def test_worker_requires_redis_url_in_production(self) -> None:
        with patch.dict(os.environ, {}, clear=True):
            with self.assertRaises(ConfigurationError) as ctx:
                WorkerSettings(
                    _env_file=None,
                    APP_ENV=AppEnvironment.production,
                    REDIS_URL="",
                )
            self.assertIn("REDIS_URL", str(ctx.exception))

    def test_api_and_worker_share_consistent_runtime_fields(self) -> None:
        with patch.dict(os.environ, {}, clear=True):
            api_cfg = APISettings(_env_file=None, STORAGE_ROOT="/data/flexifile", MAX_FILE_SIZE_MB=250)
            worker_cfg = WorkerSettings(_env_file=None, STORAGE_ROOT="/data/flexifile", MAX_FILE_SIZE_MB=250)
            self.assertEqual(api_cfg.STORAGE_ROOT, worker_cfg.STORAGE_ROOT)
            self.assertEqual(api_cfg.MAX_FILE_SIZE_MB, worker_cfg.MAX_FILE_SIZE_MB)
            self.assertEqual(api_cfg.QUEUE_NAME, worker_cfg.QUEUE_NAME)

    def test_allowed_origins_parses_comma_separated_string(self) -> None:
        with patch.dict(os.environ, {}, clear=True):
            cfg = APISettings(
                _env_file=None,
                ALLOWED_ORIGINS="http://localhost:3000, https://flexifile.vercel.app ",
            )
            self.assertEqual(
                cfg.ALLOWED_ORIGINS,
                ["http://localhost:3000", "https://flexifile.vercel.app"],
            )

    def test_frontend_dockerfile_contains_no_private_secret_args(self) -> None:
        dockerfile = (BACKEND_ROOT.parent / "frontend" / "Dockerfile").read_text(encoding="utf-8")
        for forbidden in (
            "VITE_API_SECRET_CLOUDINARY",
            "VITE_API_KEY_CLOUDINARY",
            "VITE_EMAILJS_",
            "VITE_EMAIL_JS_",
        ):
            self.assertNotIn(forbidden, dockerfile)


if __name__ == "__main__":
    unittest.main()
