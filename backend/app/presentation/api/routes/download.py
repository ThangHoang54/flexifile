from pathlib import Path
import shutil
import asyncio

from fastapi import APIRouter, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse

from app.core.config import settings
from app.infrastructure.utils.file_utils import get_mime_type

# Setup router
router = APIRouter(tags=["Download"])

async def _purge_job_data_delayed(job_dir: Path) -> None:
    """
    Background worker with a retry loop to bypass strict OS file locks.
    """
    max_retries = 5
    
    for attempt in range(max_retries):
        # Wait 2 seconds before trying to delete
        await asyncio.sleep(2) 
        
        if not job_dir.exists():
            return # Folder is already gone
            
        try:
            shutil.rmtree(job_dir)
            print(f"SECURE PURGE: Successfully deleted {job_dir}")
            return # Success! Exit the loop.
            
        except PermissionError:
            print(f"File locked by OS, retrying ({attempt + 1}/{max_retries})...")
        except Exception as e:
            print(f"PURGE WARNING: Unexpected error deleting {job_dir} - {e}")
            return # Exit on non-lock errors
            
    print(f"SECURE PURGE FAILED: OS refused to release lock on {job_dir}")


@router.get("/download/{job_id}")
async def download_file(job_id: str, background_tasks: BackgroundTasks) -> FileResponse:
    # Locate the sandboxed directories
    output_dir = Path(settings.OUTPUT_DIR) / job_id
    upload_dir = Path(settings.UPLOAD_DIR) / job_id
    
    if not output_dir.exists():
        raise HTTPException(status_code=404, detail="Job output not found or already deleted.")

    files = [path for path in output_dir.iterdir() if path.is_file()]
    if not files:
        raise HTTPException(status_code=404, detail="Job output not found or already deleted.")

    # Grab the most recently modified converted file
    output_file = max(files, key=lambda p: p.stat().st_mtime)

    # Schedule the delayed privacy purge with the new retry loop
    background_tasks.add_task(_purge_job_data_delayed, output_dir)
    background_tasks.add_task(_purge_job_data_delayed, upload_dir)

    # Serve the file to the client
    return FileResponse(
        path=output_file,
        media_type=get_mime_type(str(output_file)),
        filename=output_file.name,
    )