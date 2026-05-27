from __future__ import annotations

import inspect
import shutil
from pathlib import Path
from typing import Awaitable, Callable

from fastapi import BackgroundTasks, HTTPException, UploadFile

from app.core.exceptions import ConversionError, UnsupportedFormatError
from app.infrastructure.converters.base import BaseConverter
from app.infrastructure.utils.file_utils import get_extension, normalize_extension

ConversionFunction = Callable[[BackgroundTasks, UploadFile], Awaitable[object]]

COMPOUND_TOKENS = {
    "tar_gz": "tar.gz",
    "tar_bz2": "tar.bz2",
    "tar_xz": "tar.xz",
}


def _normalize_token(token: str) -> str:
    return COMPOUND_TOKENS.get(token, token)


def _build_conversion_map(module: object) -> dict[str, dict[str, ConversionFunction]]:
    conversions: dict[str, dict[str, ConversionFunction]] = {}
    for name, func in inspect.getmembers(module, inspect.iscoroutinefunction):
        if not name.startswith("convert_") or "_to_" not in name:
            continue
        source_token, target_token = name[len("convert_"):].split("_to_", 1)
        source = _normalize_token(source_token)
        target = _normalize_token(target_token)
        conversions.setdefault(source, {})[target] = func
    return conversions


async def _run_background_tasks(background_tasks: BackgroundTasks) -> None:
    for task in background_tasks.tasks:
        result = task()
        if inspect.isawaitable(result):
            await result


async def _run_legacy_conversion(
    conversion: ConversionFunction,
    input_path: Path,
    output_path: Path,
) -> None:
    background_tasks = BackgroundTasks()
    with input_path.open("rb") as file_handle:
        upload_file = UploadFile(filename=input_path.name, file=file_handle)

        try:
            response = await conversion(background_tasks, upload_file)
        except HTTPException as exc:
            raise ConversionError(str(exc.detail)) from exc
        except Exception as exc:
            raise ConversionError(str(exc)) from exc
        finally:
            await upload_file.close()

    response_path = Path(getattr(response, "path", ""))
    if not response_path.exists():
        raise ConversionError("Legacy conversion did not produce an output file.")

    output_path.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(response_path, output_path)

    await _run_background_tasks(background_tasks)


class LegacyModuleConverter(BaseConverter):
    def __init__(self, module: object) -> None:
        self._module = module
        self._conversions = _build_conversion_map(module)

    @property
    def supported_targets(self) -> dict[str, list[str]]:
        return {
            source: sorted(targets.keys())
            for source, targets in self._conversions.items()
        }

    async def convert(self, input_path: Path, output_path: Path) -> None:
        source = normalize_extension(get_extension(input_path.name))
        target = normalize_extension(get_extension(output_path.name))

        conversion = self._conversions.get(source, {}).get(target)
        if not conversion:
            raise UnsupportedFormatError(
                f"Unsupported conversion: {source} -> {target}"
            )

        await _run_legacy_conversion(conversion, input_path, output_path)
