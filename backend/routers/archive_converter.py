from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.archive_utils import convert_zip_to_tar, convert_zip_to_gz, convert_tar_to_zip, convert_tar_to_gz, convert_gz_to_tar, convert_gz_to_zip

router_archive = APIRouter()

# ============ ZIP =============== #
@router_archive.post("/zip-to-tar") # checked
async def zip_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_zip_to_tar(input_file, background_tasks)

@router_archive.post("/zip-to-gz") # checked
async def zip_to_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_zip_to_gz(input_file, background_tasks)

# ============ TAR =============== #
@router_archive.post("/tar-to-zip") # checked
async def tar_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tar_to_zip(input_file, background_tasks)

@router_archive.post("/tar-to-gz") # checked
async def tar_to_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tar_to_gz(input_file, background_tasks)

# ============ GZ =============== #
@router_archive.post("/gz-to-zip") # checked
async def gz_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_gz_to_zip(input_file, background_tasks)

@router_archive.post("/gz-to-tar") # checked
async def gz_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_gz_to_tar(input_file, background_tasks)