from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.img_utils import convert_png_to_jpg, convert_png_to_webp, convert_png_to_bmp, convert_png_to_tiff, convert_jpg_to_png, convert_jpg_to_webp, convert_jpg_to_bmp, convert_jpg_to_tiff, convert_jpg_to_gif, convert_webp_to_jpg, convert_webp_to_png, convert_webp_to_tiff, convert_gif_to_png, convert_gif_to_jpg, convert_gif_to_mp4, convert_bmp_to_png, convert_bmp_to_jpg, convert_tiff_to_png, convert_tiff_to_jpg, convert_tiff_to_webp, convert_ico_to_png, convert_ico_to_jpg, convert_svg_to_png, convert_svg_to_jpg, convert_svg_to_pdf, convert_heic_to_png, convert_heic_to_jpg, convert_heic_to_webp, convert_avif_to_png, convert_avif_to_jpg, convert_avif_to_webp, convert_psd_to_png, convert_psd_to_jpg, convert_raw_to_tiff, convert_raw_to_jpg, convert_exr_to_png, convert_exr_to_jpg, convert_exr_to_tiff, convert_tga_to_png, convert_tga_to_jpg
from core.stats import increment_conversion

router_image = APIRouter()

# ============ JPG =============== #
@router_image.post("/jpg-to-png") # checked
async def jpg_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_jpg_to_png(background_tasks, input_file)

@router_image.post("/jpg-to-webp") # checked
async def jpg_to_webp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_jpg_to_webp(background_tasks, input_file)

@router_image.post("/jpg-to-bmp") # checked
async def jpg_to_bmp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_jpg_to_bmp(background_tasks, input_file)

@router_image.post("/jpg-to-tiff") # checked
async def jpg_to_tiff(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_jpg_to_tiff(background_tasks, input_file)

@router_image.post("/jpg-to-gif") # checked
async def jpg_to_gif(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_jpg_to_gif(background_tasks, input_file)

# ============ PNG =============== #
@router_image.post("/png-to-jpg") # checked
async def png_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_png_to_jpg(background_tasks, input_file)

@router_image.post("/png-to-webp") # checked
async def png_to_webp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_png_to_webp(background_tasks, input_file)

@router_image.post("/png-to-bmp") # checked
async def png_to_bmp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_png_to_bmp(background_tasks, input_file)

@router_image.post("/png-to-tiff") # checked
async def png_to_tiff(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_png_to_tiff(background_tasks, input_file)

# ============ WebP =============== #
@router_image.post("/webp-to-png") # checked
async def webp_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_webp_to_png(background_tasks, input_file)

@router_image.post("/webp-to-jpg") # checked
async def webp_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_webp_to_jpg(background_tasks, input_file)

@router_image.post("/webp-to-tiff") # checked
async def webp_to_tiff(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_webp_to_tiff(background_tasks, input_file)

# ============ GIF =============== #
@router_image.post("/gif-to-png") # checked
async def gif_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_gif_to_png(background_tasks, input_file)

@router_image.post("/gif-to-jpg") # checked
async def gif_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_gif_to_jpg(background_tasks, input_file)

@router_image.post("/gif-to-mp4") # checked
async def gif_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_gif_to_mp4(background_tasks, input_file)

# ============ BMP =============== #
@router_image.post("/bmp-to-png") # checked
async def bmp_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_bmp_to_png(background_tasks, input_file)

@router_image.post("/bmp-to-jpg") # checked
async def bmp_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_bmp_to_jpg(background_tasks, input_file)

# ============ TIFF =============== #
@router_image.post("/tiff-to-png") # checked
async def tiff_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tiff_to_png(background_tasks, input_file)

@router_image.post("/tiff-to-jpg") # checked
async def tiff_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tiff_to_jpg(background_tasks, input_file)

@router_image.post("/tiff-to-webp") # checked
async def tiff_to_webp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tiff_to_webp(background_tasks, input_file)

# ============ ICO =============== #
@router_image.post("/ico-to-png") # checked
async def ico_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_ico_to_png(background_tasks, input_file)

@router_image.post("/ico-to-jpg") # checked
async def ico_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_ico_to_jpg(background_tasks, input_file)

# ============ SVG =============== #
@router_image.post("/svg-to-png") # checked
async def svg_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_svg_to_png(background_tasks, input_file)

@router_image.post("/svg-to-jpg") # checked
async def svg_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_svg_to_jpg(background_tasks, input_file)

@router_image.post("/svg-to-pdf") # 
async def svg_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_svg_to_pdf(background_tasks, input_file)

# ============ HEIC =============== #
@router_image.post("/heic-to-png") # checked
async def heic_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_heic_to_png(background_tasks, input_file)

@router_image.post("/heic-to-jpg") # checked
async def heic_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_heic_to_jpg(background_tasks, input_file)

@router_image.post("/heic-to-webp") # checked
async def heic_to_webp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_heic_to_webp(background_tasks, input_file)

# ============ AVIF =============== #
@router_image.post("/avif-to-png") # checked
async def avif_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_avif_to_png(background_tasks, input_file)

@router_image.post("/avif-to-jpg") # checked
async def avif_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_avif_to_jpg(background_tasks, input_file)

@router_image.post("/avif-to-webp") # checked
async def avif_to_webp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_avif_to_webp(background_tasks, input_file)

# ============ PSD =============== #
@router_image.post("/psd-to-png") # checked
async def psd_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_psd_to_png(background_tasks, input_file)

@router_image.post("/psd-to-jpg") # checked
async def psd_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_psd_to_jpg(background_tasks, input_file)

# ============ RAW =============== #
@router_image.post("/raw-to-tiff") # checked
async def raw_to_tiff(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_raw_to_tiff(background_tasks, input_file)

@router_image.post("/raw-to-jpg") # checked
async def raw_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_raw_to_jpg(background_tasks, input_file)

# ============ EXR =============== #
@router_image.post("/exr-to-png") # checked
async def exr_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_exr_to_png(background_tasks, input_file)

@router_image.post("/exr-to-jpg") # checked
async def exr_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_exr_to_jpg(background_tasks, input_file)

@router_image.post("/exr-to-tiff") # checked
async def exr_to_tiff(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_exr_to_tiff(background_tasks, input_file)

# ============ TGA =============== #
@router_image.post("/tga-to-png") # checked
async def tga_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tga_to_png(background_tasks, input_file)

@router_image.post("/tga-to-jpg") # checked
async def tga_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tga_to_jpg(background_tasks, input_file)
