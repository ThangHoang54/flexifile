from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.img_utils import convert_png_to_jpg, convert_png_to_webp, convert_png_to_gif, convert_jpg_to_png, convert_jpg_to_webp, convert_jpg_to_gif, convert_webp_to_jpg, convert_webp_to_png, convert_webp_to_gif, convert_gif_to_png, convert_gif_to_jpg, convert_gif_to_webp

router_image = APIRouter()

# ============ JPG =============== #
@router_image.post("/jpg-to-png") # checked
async def jpg_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_jpg_to_png(input_file, background_tasks)

@router_image.post("/jpg-to-webp") # checked
async def jpg_to_webp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_jpg_to_webp(input_file, background_tasks)

@router_image.post("/jpg-to-gif") # checked
async def jpg_to_gif(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_jpg_to_gif(input_file, background_tasks)

# ============ PNG =============== #
@router_image.post("/png-to-jpg") # checked
async def png_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_png_to_jpg(input_file, background_tasks)

@router_image.post("/png-to-webp") # checked
async def png_to_webp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_png_to_webp(input_file, background_tasks)

@router_image.post("/png-to-gif") # checked
async def png_to_gif(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_png_to_gif(input_file, background_tasks)

# ============ WebP =============== #
@router_image.post("/webp-to-png") # checked
async def webp_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_webp_to_png(input_file, background_tasks)

@router_image.post("/webp-to-jpg") # checked
async def webp_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_webp_to_jpg(input_file, background_tasks)

@router_image.post("/webp-to-gif") # checked
async def webp_to_gif(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_webp_to_gif(input_file, background_tasks)

# ============ GIF =============== #
@router_image.post("/gif-to-png") # checked
async def gif_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_gif_to_png(input_file, background_tasks)

@router_image.post("/gif-to-jpg") # checked
async def gif_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_gif_to_jpg(input_file, background_tasks)

@router_image.post("/gif-to-webp") # checked
async def gif_to_webp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_gif_to_webp(input_file, background_tasks)