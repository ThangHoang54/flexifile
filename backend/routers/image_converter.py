from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.img_utils import convert_png_to_jpg, convert_png_to_webp, convert_png_to_bmp, convert_png_to_tiff, convert_jpg_to_png, convert_jpg_to_webp, convert_jpg_to_bmp, convert_jpg_to_tiff, convert_jpg_to_gif, convert_webp_to_jpg, convert_webp_to_png, convert_webp_to_tiff, convert_gif_to_png, convert_gif_to_jpg, convert_gif_to_mp4, convert_bmp_to_png, convert_bmp_to_jpg, convert_tiff_to_png, convert_tiff_to_jpg, convert_tiff_to_webp, convert_ico_to_png, convert_ico_to_jpg, convert_svg_to_png, convert_svg_to_jpg, convert_svg_to_pdf, convert_heic_to_png, convert_heic_to_jpg, convert_heic_to_webp, convert_avif_to_png, convert_avif_to_jpg, convert_avif_to_webp, convert_psd_to_png, convert_psd_to_jpg, convert_raw_to_tiff, convert_raw_to_jpg, convert_exr_to_png, convert_exr_to_jpg, convert_exr_to_tiff, convert_tga_to_png, convert_tga_to_jpg

router_image = APIRouter()

# ============ JPG =============== #
@router_image.post("/jpg-to-png") # checked
async def jpg_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_jpg_to_png(input_file, background_tasks)

@router_image.post("/jpg-to-webp") # checked
async def jpg_to_webp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_jpg_to_webp(input_file, background_tasks)

@router_image.post("/jpg-to-bmp")
async def jpg_to_bmp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_jpg_to_bmp(input_file, background_tasks)

@router_image.post("/jpg-to-tiff") 
async def jpg_to_tiff(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_jpg_to_tiff(input_file, background_tasks)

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

@router_image.post("/png-to-bmp") 
async def png_to_bmp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_png_to_bmp(input_file, background_tasks)

@router_image.post("/png-to-tiff") 
async def png_to_tiff(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_png_to_tiff(input_file, background_tasks)

# ============ WebP =============== #
@router_image.post("/webp-to-png") # checked
async def webp_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_webp_to_png(input_file, background_tasks)

@router_image.post("/webp-to-jpg") # checked
async def webp_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_webp_to_jpg(input_file, background_tasks)

@router_image.post("/webp-to-tiff") 
async def webp_to_gif(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_webp_to_tiff(input_file, background_tasks)

# ============ GIF =============== #
@router_image.post("/gif-to-png") # checked
async def gif_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_gif_to_png(input_file, background_tasks)

@router_image.post("/gif-to-jpg") # checked
async def gif_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_gif_to_jpg(input_file, background_tasks)

@router_image.post("/gif-to-mp4")
async def gif_to_webp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_gif_to_mp4(input_file, background_tasks)

# ============ BMP =============== #
@router_image.post("/bmp-to-png")
async def bmp_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_bmp_to_png(input_file, background_tasks)

@router_image.post("/bmp-to-jpg")
async def bmp_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_bmp_to_jpg(input_file, background_tasks)

# ============ TIFF =============== #
@router_image.post("/tiff-to-png")
async def tiff_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tiff_to_png(input_file, background_tasks)

@router_image.post("/tiff-to-jpg")
async def tiff_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tiff_to_jpg(input_file, background_tasks)

@router_image.post("/tiff-to-webp")
async def tiff_to_webp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tiff_to_webp(input_file, background_tasks)

# ============ ICO =============== #
@router_image.post("/ico-to-png")
async def ico_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_ico_to_png(input_file, background_tasks)

@router_image.post("/ico-to-jpg")
async def ico_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_ico_to_jpg(input_file, background_tasks)

# ============ SVG =============== #
@router_image.post("/svg-to-png")
async def svg_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_svg_to_png(input_file, background_tasks)

@router_image.post("/svg-to-jpg")
async def svg_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_svg_to_jpg(input_file, background_tasks)

@router_image.post("/svg-to-pdf")
async def svg_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_svg_to_pdf(input_file, background_tasks)

# ============ HEIC =============== #
@router_image.post("/heic-to-png")
async def heic_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_heic_to_png(input_file, background_tasks)

@router_image.post("/heic-to-jpg")
async def heic_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_heic_to_jpg(input_file, background_tasks)

@router_image.post("/heic-to-webp")
async def heic_to_webp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_heic_to_webp(input_file, background_tasks)

# ============ AVIF =============== #

@router_image.post("/avif-to-png")
async def avif_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_avif_to_png(input_file, background_tasks)

@router_image.post("/avif-to-jpg")
async def avif_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_avif_to_jpg(input_file, background_tasks)

@router_image.post("/avif-to-webp")
async def avif_to_webp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_avif_to_webp(input_file, background_tasks)

# ============ PSD =============== #
@router_image.post("/psd-to-png")
async def psd_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_psd_to_png(input_file, background_tasks)

@router_image.post("/bsd-to-jpg")
async def psd_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_psd_to_jpg(input_file, background_tasks)

# ============ RAW =============== #
@router_image.post("/raw-to-tiff")
async def raw_to_tiff(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_raw_to_tiff(input_file, background_tasks)

@router_image.post("/raw-to-jpg")
async def raw_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_raw_to_jpg(input_file, background_tasks)

# ============ EXR =============== #
@router_image.post("/exr-to-png")
async def exr_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_exr_to_png(input_file, background_tasks)

@router_image.post("/exr-to-jpg")
async def exr_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_exr_to_jpg(input_file, background_tasks)

@router_image.post("/exr-to-tiff")
async def exr_to_tiff(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_exr_to_tiff(input_file, background_tasks)

# ============ TGA =============== #
@router_image.post("/tga-to-png")
async def tga_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tga_to_png(input_file, background_tasks)

@router_image.post("/tga-to-jpg")
async def tga_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tga_to_jpg(input_file, background_tasks)
