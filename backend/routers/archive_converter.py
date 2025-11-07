from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.archive_utils import convert_zip_to_tar, convert_zip_to_gz, convert_zip_to_tar_gz, convert_zip_to_7z, convert_tar_to_zip, convert_tar_to_gz, convert_tar_to_7z, convert_tar_gz_to_zip, convert_tar_gz_to_7z, convert_tar_bz2_to_zip, convert_tar_bz2_to_tar_gz, convert_tar_xz_to_zip,convert_tar_xz_to_tar_gz, convert_gz_to_tar, convert_gz_to_zip, convert_bz2_to_zip, convert_bz2_to_tar, convert_xz_to_zip, convert_xz_to_tar, convert_7z_to_zip, convert_7z_to_tar, convert_rar_to_zip, convert_rar_to_tar
from core.stats import increment_conversion

router_archive = APIRouter()

# ============ ZIP =============== #
@router_archive.post("/zip-to-tar") # checked
async def zip_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_zip_to_tar(background_tasks, input_file)

@router_archive.post("/zip-to-gz") # checked
async def zip_to_gz(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_zip_to_gz(background_tasks, input_file)

@router_archive.post("/zip-to-tar.gz") # checked
async def zip_to_tar_gz(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_zip_to_tar_gz(background_tasks, input_file)

@router_archive.post("/zip-to-7z") # checked
async def zip_to_7z(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_zip_to_7z(background_tasks, input_file)

# ============ TAR =============== #
@router_archive.post("/tar-to-zip") # checked
async def tar_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tar_to_zip(background_tasks, input_file)

@router_archive.post("/tar-to-gz") # checked
async def tar_to_gz(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tar_to_gz(background_tasks, input_file)

@router_archive.post("/tar-to-7z") # checked
async def tar_to_7z(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tar_to_7z(background_tasks, input_file)

# ================= TAR.GZ =============== #
@router_archive.post("/tar.gz-to-zip") # checked
async def tar_gz_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tar_gz_to_zip(background_tasks, input_file)

@router_archive.post("/tar.gz-to-7z") # checked
async def tar_gz_to_7z(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tar_gz_to_7z(background_tasks, input_file)

# ================= TAR.BZ2 =============== #
@router_archive.post("/tar.bz2-to-zip") # checked
async def tar_bz2_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tar_bz2_to_zip(background_tasks, input_file)

@router_archive.post("/tar.bz2-to-tar.gz") # checked
async def tar_bz2_to_tar_gz(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tar_bz2_to_tar_gz(background_tasks, input_file)

# ================= TAR.XZ =============== #
@router_archive.post("/tar.xz-to-zip") # checked
async def tar_xz_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tar_xz_to_zip(background_tasks, input_file)

@router_archive.post("/tar.xz-to-tar.gz") # checked
async def tar_xz_to_tar_gz(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tar_xz_to_tar_gz(background_tasks, input_file)

# ============ GZ =============== #
@router_archive.post("/gz-to-zip") # checked
async def gz_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_gz_to_zip(background_tasks, input_file)

@router_archive.post("/gz-to-tar") # checked
async def gz_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_gz_to_tar(background_tasks, input_file)

# ================= BZ2 =============== #
@router_archive.post("/bz2-to-zip") # checked
async def bz2_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_bz2_to_zip(background_tasks, input_file)

@router_archive.post("/bz2-to-tar") # checked
async def bz2_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_bz2_to_tar(background_tasks, input_file)

# ================= XZ =============== #
@router_archive.post("/xz-to-zip") # checked
async def xz_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_xz_to_zip(background_tasks, input_file)

@router_archive.post("/xz-to-tar") # checked
async def xz_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_xz_to_tar(background_tasks, input_file)

# ================= 7Z =============== #
@router_archive.post("/7z-to-zip") # checked
async def sevenz_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_7z_to_zip(background_tasks, input_file)

@router_archive.post("/7z-to-tar") # checked
async def sevenz_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_7z_to_tar(background_tasks, input_file)

# ================= RAR =============== #
@router_archive.post("/rar-to-zip") # checked
async def rar_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_rar_to_zip(background_tasks, input_file)

@router_archive.post("/rar-to-tar") # checked
async def rar_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_rar_to_tar(background_tasks, input_file)