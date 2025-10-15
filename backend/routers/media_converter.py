from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.media_utils import check_audio, convert_avi_to_mp3, convert_avi_to_mp4, convert_mp4_to_avi, convert_mp4_to_mp3

router_media = APIRouter()

@router_media.post("/check-audio") # Checked
async def check_valid_audio(input_file: UploadFile = File(...)) -> FileResponse:
    return await check_audio(input_file)

# ============ AVI =============== #
@router_media.post("/avi-to-mp4") # Checked
async def avi_to_mp4(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_avi_to_mp4(input_file, background_tasks)

@router_media.post("/avi-to-mp3") # Checked
async def avi_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_avi_to_mp3(input_file, background_tasks)

# ============ MP4 =============== #
@router_media.post("/mp4-to-avi") # Checked
async def mp4_to_avi(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp4_to_avi(input_file, background_tasks)

@router_media.post("/mp4-to-mp3") # Checked
async def mp4_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp4_to_mp3(input_file, background_tasks)