from __future__ import annotations

import ast
import importlib
import os
import sys
import unittest
from pathlib import Path

BACKEND_ROOT = Path(__file__).resolve().parents[2]
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))

# Ensure test environment can import Settings cleanly
os.environ.setdefault("EMAILJS_SERVICE_ID", "test")
os.environ.setdefault("EMAILJS_TEMPLATE_ID", "test")
os.environ.setdefault("EMAILJS_PUBLIC_KEY", "test")
os.environ.setdefault("EMAILJS_PRIVATE_KEY", "test")
os.environ.setdefault("GROQ_API_KEY", "test")


class TestModuleBoundaries(unittest.TestCase):
    def test_all_top_level_modules_import_without_circular_dependencies(self) -> None:
        modules = [
            "app.core",
            "app.schemas",
            "app.storage",
            "app.converters",
            "app.worker",
            "app.queue",
            "app.services",
            "app.api.routes",
            "main",
        ]
        for module_name in modules:
            mod = importlib.import_module(module_name)
            self.assertIsNotNone(mod)

    def test_api_routes_do_not_import_converters_or_filesystem_storage(self) -> None:
        routes_dir = BACKEND_ROOT / "app" / "api" / "routes"
        forbidden_prefixes = (
            "app.converters",
            "app.infrastructure.converters",
            "app.infrastructure.storage",
            "app.worker",
        )
        for route_file in routes_dir.glob("*.py"):
            tree = ast.parse(route_file.read_text(encoding="utf-8"))
            for node in ast.walk(tree):
                if isinstance(node, ast.ImportFrom) and node.module:
                    for prefix in forbidden_prefixes:
                        self.assertFalse(
                            node.module.startswith(prefix),
                            f"{route_file.name} must not import from {node.module}",
                        )
                elif isinstance(node, ast.Import):
                    for alias in node.names:
                        for prefix in forbidden_prefixes:
                            self.assertFalse(
                                alias.name.startswith(prefix),
                                f"{route_file.name} must not import {alias.name}",
                            )

    def test_worker_is_independent_of_fastapi(self) -> None:
        worker_dir = BACKEND_ROOT / "app" / "worker"
        for py_file in worker_dir.glob("*.py"):
            tree = ast.parse(py_file.read_text(encoding="utf-8"))
            for node in ast.walk(tree):
                if isinstance(node, ast.ImportFrom) and node.module:
                    self.assertFalse(
                        node.module.startswith("fastapi") or node.module.startswith("app.api"),
                        f"{py_file.name} must not depend on {node.module}",
                    )

    def test_supported_formats_remain_available_for_all_categories(self) -> None:
        from app.services import get_conversion_service

        service = get_conversion_service()
        for category in ("document", "image", "media", "archive", "data"):
            supported = service.get_supported_formats(category)
            self.assertIsInstance(supported, dict)
            self.assertGreater(len(supported), 0, f"Expected formats for category '{category}'")


if __name__ == "__main__":
    unittest.main()
