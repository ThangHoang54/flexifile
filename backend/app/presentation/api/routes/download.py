from pathlib import Path

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse

from app.core.config import settings
from app.infrastructure.utils.file_utils import get_mime_type

router = APIRouter(tags=["Download"])


@router.get("/download/{job_id}")
async def download_file(job_id: str) -> FileResponse:
    output_dir = Path(settings.OUTPUT_DIR) / job_id
    if not output_dir.exists():
        raise HTTPException(status_code=404, detail="Job output not found.")

    files = [path for path in output_dir.iterdir() if path.is_file()]
    if not files:
        raise HTTPException(status_code=404, detail="Job output not found.")

    output_file = max(files, key=lambda p: p.stat().st_mtime)
    return FileResponse(
        path=output_file,
        media_type=get_mime_type(str(output_file)),
        filename=output_file.name,
    )
