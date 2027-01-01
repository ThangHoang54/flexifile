from __future__ import annotations

from typing import Iterator

from fastapi import APIRouter, BackgroundTasks, HTTPException
from fastapi.responses import StreamingResponse

from app.services import get_conversion_service

router = APIRouter(tags=["Download"])

_STREAM_CHUNK_SIZE = 64 * 1024


def _iter_and_close(stream) -> Iterator[bytes]:
    try:
        while True:
            chunk = stream.read(_STREAM_CHUNK_SIZE)
            if not chunk:
                break
            yield chunk
    finally:
        stream.close()


@router.get("/download/{job_id}")
async def download_file(job_id: str, background_tasks: BackgroundTasks) -> StreamingResponse:
    service = get_conversion_service()
    download = await service.open_download(job_id)

    if download is None:
        raise HTTPException(
            status_code=404,
            detail="Job output not found or already deleted.",
        )

    stream, file_meta = download
    filename = file_meta.original_filename or f"{job_id}.bin"

    background_tasks.add_task(service.purge_job_delayed, job_id)

    return StreamingResponse(
        _iter_and_close(stream),
        media_type=file_meta.content_type,
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"',
            "Content-Length": str(file_meta.size_bytes),
        },
    )
