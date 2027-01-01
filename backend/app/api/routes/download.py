from fastapi import APIRouter, BackgroundTasks, HTTPException
from fastapi.responses import FileResponse

from app.infrastructure.utils.file_utils import get_mime_type
from app.services import get_conversion_service

router = APIRouter(tags=["Download"])


@router.get("/download/{job_id}")
async def download_file(job_id: str, background_tasks: BackgroundTasks) -> FileResponse:
    service = get_conversion_service()
    output_file = service.resolve_download_file(job_id)

    if output_file is None:
        raise HTTPException(
            status_code=404,
            detail="Job output not found or already deleted.",
        )

    background_tasks.add_task(service.purge_job_delayed, job_id)

    return FileResponse(
        path=output_file,
        media_type=get_mime_type(str(output_file)),
        filename=output_file.name,
    )
