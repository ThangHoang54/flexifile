from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.archive_utils import convert_zip_to_tar, convert_zip_to_gz, convert_zip_to_tar_gz, convert_zip_to_7z, convert_tar_to_zip, convert_tar_to_gz, convert_tar_to_7z, convert_tar_gz_to_zip, convert_tar_gz_to_7z, convert_tar_bz2_to_zip, convert_tar_bz2_to_tar_gz, convert_tar_xz_to_zip,convert_tar_xz_to_tar_gz, convert_gz_to_tar, convert_gz_to_zip, convert_bz2_to_zip, convert_bz2_to_tar, convert_xz_to_zip, convert_xz_to_tar, convert_7z_to_zip, convert_7z_to_tar, convert_rar_to_zip, convert_rar_to_tar

router_archive = APIRouter()

# ============ ZIP =============== #
@router_archive.post("/zip-to-tar") # checked
async def zip_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_zip_to_tar(input_file, background_tasks)

@router_archive.post("/zip-to-gz") # checked
async def zip_to_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_zip_to_gz(input_file, background_tasks)

@router_archive.post("/zip-to-tar.gz") 
async def zip_to_tar_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_zip_to_tar_gz(input_file, background_tasks)

@router_archive.post("/zip-to-7z") 
async def zip_to_7z(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_zip_to_7z(input_file, background_tasks)

# ============ TAR =============== #
@router_archive.post("/tar-to-zip") # checked
async def tar_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tar_to_zip(input_file, background_tasks)

@router_archive.post("/tar-to-gz") # checked
async def tar_to_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tar_to_gz(input_file, background_tasks)

@router_archive.post("/tar-to-7z") 
async def tar_to_7z(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tar_to_7z(input_file, background_tasks)

# ================= TAR.GZ =============== #
@router_archive.post("/tar.gz-to-zip") 
async def tar_gz_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tar_gz_to_zip(input_file, background_tasks)

@router_archive.post("/tar.gz-to-7z") 
async def tar_gz_to_7z(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tar_gz_to_7z(input_file, background_tasks)

# ================= TAR.BZ2 =============== #
@router_archive.post("/tar.bz2-to-zip") 
async def tar_bz2_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tar_bz2_to_zip(input_file, background_tasks)

@router_archive.post("/tar.bz2-to-tar.gz") 
async def tar_bz2_to_tar_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tar_bz2_to_tar_gz(input_file, background_tasks)

# ================= TAR.XZ =============== #
@router_archive.post("/tar.xz-to-zip") 
async def tar_xz_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tar_xz_to_zip(input_file, background_tasks)

@router_archive.post("/tar.xz-to-tar.gz") 
async def tar_xz_to_tar_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tar_xz_to_tar_gz(input_file, background_tasks)

# ============ GZ =============== #
@router_archive.post("/gz-to-zip") # checked
async def gz_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_gz_to_zip(input_file, background_tasks)

@router_archive.post("/gz-to-tar") # checked
async def gz_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_gz_to_tar(input_file, background_tasks)

# ================= BZ2 =============== #
@router_archive.post("/bz2-to-zip") 
async def bz2_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_bz2_to_zip(input_file, background_tasks)

@router_archive.post("/bz2-to-tar") 
async def bz2_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_bz2_to_tar(input_file, background_tasks)

# ================= XZ =============== #
@router_archive.post("/xz-to-zip") 
async def xz_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_xz_to_zip(input_file, background_tasks)

@router_archive.post("/xz-to-tar") 
async def xz_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_xz_to_tar(input_file, background_tasks)

# ================= 7Z =============== #
@router_archive.post("/7z-to-zip") 
async def sevenz_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_7z_to_zip(input_file, background_tasks)

@router_archive.post("/7z-to-tar") 
async def sevenz_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_7z_to_tar(input_file, background_tasks)

# ================= RAR =============== #
@router_archive.post("/rar-to-zip") 
async def rar_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_rar_to_zip(input_file, background_tasks)

@router_archive.post("/rar-to-tar") 
async def rar_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_rar_to_tar(input_file, background_tasks)