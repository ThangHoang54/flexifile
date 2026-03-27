from collections.abc import Awaitable, Callable

from fastapi import BackgroundTasks, UploadFile
from fastapi.responses import FileResponse

from core.stats import increment_conversion


ConverterFn = Callable[[BackgroundTasks, UploadFile], Awaitable[FileResponse]]


async def run_conversion(
    converter: ConverterFn,
    background_tasks: BackgroundTasks,
    input_file: UploadFile,
) -> FileResponse:
    """Execute a conversion route with unified stats tracking."""
    increment_conversion()
    return await converter(background_tasks, input_file)
