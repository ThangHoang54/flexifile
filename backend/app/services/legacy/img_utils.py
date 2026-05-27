from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
from app.services.legacy import cleanup_file, handle_image_conversion, convert_with_white_bg, save_upload_to_temp, generate_temp_output_path
from PIL import Image
import logging, subprocess, os
from psd_tools import PSDImage
import rawpy
import OpenEXR, Imath, numpy as np
import pillow_heif

pillow_heif.register_heif_opener()

router = APIRouter()

# --- Logging Setup ---
logging.basicConfig(
    level=logging.INFO, 
    format="%(asctime)s - %(levelname)s - %(message)s"
    )
log = logging.getLogger(__name__)

# ================= JPG =============== #
@router.post("/jpg-to-png") # checked
async def convert_jpg_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            if img.mode == 'CMYK':
                img = img.convert('RGB')

            img.save(output_path, "PNG", optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/jpg-to-webp") # checked
async def convert_jpg_to_webp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "WEBP", quality=90, method=6)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".webp", "image/webp", convert
    )

@router.post("/jpg-to-bmp") # checked
async def convert_jpg_to_bmp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.convert("RGB").save(output_path, "BMP")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".bmp", "image/bmp", convert
    )

@router.post("/jpg-to-tiff") # checked
async def convert_jpg_to_tiff(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "TIFF", compression="tiff_deflate")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".tiff", "image/tiff", convert
    )

@router.post("/jpg-to-gif") # checked
async def convert_jpg_to_gif(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img = img.convert('RGB').save(output_path, "GIF")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".gif", "image/gif", convert
    )

# ================= PNG =============== #
@router.post("/png-to-jpg") # checked
async def convert_png_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            convert_with_white_bg(img, output_path, "JPEG")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

@router.post("/png-to-webp") # checked
async def convert_png_to_webp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            # Preserve transparency, use lossless
            img.save(output_path, "WEBP", quality=95, method=6, lossless=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".webp", "image/webp", convert
    )

@router.post("/png-to-bmp") # checked
async def convert_png_to_bmp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            convert_with_white_bg(img, output_path, "BMP")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".bmp", "image/bmp", convert
    )

@router.post("/png-to-tiff") # checked
async def convert_png_to_tiff(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "TIFF", compression="tiff_deflate")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".tiff", "image/tiff", convert
    )

# ================= WebP =============== #
@router.post("/webp-to-png") # checked
async def convert_webp_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "PNG", optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/webp-to-jpg") # checked
async def convert_webp_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            convert_with_white_bg(img, output_path, "JPEG")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

@router.post("/webp-to-tiff") # checked
async def convert_webp_to_tiff(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "TIFF", compression="tiff_deflate")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".tiff", "image/tiff", convert
    )

# ================= GIF =============== #
@router.post("/gif-to-png") # checked
async def convert_gif_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.seek(0) # Use first frame
            img.save(output_path, "PNG", optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/gif-to-jpg") # checked
async def convert_gif_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.seek(0) # Use first frame
            convert_with_white_bg(img, output_path, "JPEG")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

@router.post("/gif-to-mp4") # checked
async def convert_gif_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Special case: Uses FFmpeg
    """
    if not input_file.filename.lower().endswith(".gif"):
        raise HTTPException(status_code=400, detail="Input file must be a .gif file.")

    input_path = save_upload_to_temp(input_file)
    output_filename = input_file.filename.rsplit(".", 1)[0] + ".mp4"
    output_path = generate_temp_output_path(output_filename)
    
    try:
        # --- HIGH-QUALITY COMMAND ---
        command = [
            "ffmpeg",
            "-i", input_path,
            "-movflags", "+faststart",  # Good for web streaming
            "-pix_fmt", "yuv420p",     # Best compatibility
            "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", # Ensure even dimensions
            
            # --- Quality Improvements ---
            "-c:v", "libx264",         # Use the x264 codec
            "-crf", "20",              # Constant Rate Factor (0-51). Lower is better. 18-22 is great.
            "-b:v", "0",               # Tell ffmpeg to ignore bitrate and use CRF
            "-preset", "medium",       # A good balance of speed and compression
            # --------------------------
            
            "-y", # Overwrite output
            output_path
        ]
        
        result = subprocess.run(command, capture_output=True, text=True, check=True)
        log.info(f"FFmpeg conversion successful: {result.stdout}")

        background_tasks.add_task(cleanup_file, input_path)
        background_tasks.add_task(cleanup_file, output_path)
        return FileResponse(
            output_path,
            media_type="video/mp4",
            filename=output_filename
        )
    except subprocess.CalledProcessError as e:
        log.error(f"FFmpeg failed: {e.stderr}", exc_info=True)
        cleanup_file(input_path)
        cleanup_file(output_path)
        raise HTTPException(status_code=500, detail=f"GIF to MP4 conversion failed: {e.stderr}")
    except Exception as e:
        cleanup_file(input_path)
        cleanup_file(output_path)
        raise HTTPException(status_code=500, detail=f"An error occurred: {str(e)}")
   
# ============ BMP =============== #
@router.post("/bmp-to-png") # checked
async def convert_bmp_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "PNG", optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/bmp-to-jpg") # checked
async def convert_bmp_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.convert("RGB").save(output_path, "JPEG", quality=90, optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

# ============ TIFF =============== #
@router.post("/tiff-to-png") # checked
async def convert_tiff_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "PNG", optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/tiff-to-jpg") # checked
async def convert_tiff_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            convert_with_white_bg(img, output_path, "JPEG")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

@router.post("/tiff-to-webp") # checked
async def convert_tiff_to_webp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "WEBP", quality=95, method=6)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".webp", "image/webp", convert
    )

# ============ ICO =============== #
@router.post("/ico-to-png") # checked
async def convert_ico_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "PNG", optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/ico-to-jpg") # checked
async def convert_ico_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            convert_with_white_bg(img, output_path, "JPEG")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

# ============ SVG =============== #
@router.post("/svg-to-png") # checked
async def convert_svg_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        """
        Try Inkscape CLI (preferred for Windows), then fallback to Pillow via Wand if available.
        """
        try:
            subprocess.run(
                ["inkscape", input_path, "--export-type=png", f"--export-filename={output_path}"],
                check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE
            )
        except FileNotFoundError:
            raise HTTPException(status_code=501, detail="Inkscape not found. Please install it or add to PATH.")
        except subprocess.CalledProcessError as e:
            raise HTTPException(status_code=500, detail=f"Inkscape failed: {e.stderr.decode('utf-8')}")

    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/svg-to-jpg") # checked
async def convert_svg_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        """
        Convert SVG -> PNG (via Inkscape) -> JPG (via Pillow)
        """
        temp_png = os.path.splitext(output_path)[0] + "_temp.png"
        try:
            subprocess.run(
                ["inkscape", input_path, "--export-type=png", f"--export-filename={temp_png}"],
                check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE
            )
            with Image.open(temp_png) as img:
                convert_with_white_bg(img, output_path, "JPEG")
        except FileNotFoundError:
            raise HTTPException(status_code=501, detail="Inkscape not found. Please install it or add to PATH.")
        except subprocess.CalledProcessError as e:
            raise HTTPException(status_code=500, detail=f"Inkscape failed: {e.stderr.decode('utf-8')}")
        finally:
            if os.path.exists(temp_png):
                os.remove(temp_png)

    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

@router.post("/svg-to-pdf") # checked
async def convert_svg_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        """
        Use Inkscape to export SVG directly to PDF.
        """
        try:
            subprocess.run(
                ["inkscape", input_path, "--export-type=pdf", f"--export-filename={output_path}"],
                check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE
            )
        except FileNotFoundError:
            raise HTTPException(status_code=501, detail="Inkscape not found. Please install it or add to PATH.")
        except subprocess.CalledProcessError as e:
            raise HTTPException(status_code=500, detail=f"Inkscape failed: {e.stderr.decode('utf-8')}")

    return await handle_image_conversion(
        background_tasks, input_file, ".pdf", "application/pdf", convert
    )

# ============ HEIC =============== #
@router.post("/heic-to-png") # checked
async def convert_heic_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "PNG", optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/heic-to-jpg") # checked
async def convert_heic_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            convert_with_white_bg(img, output_path, "JPEG")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

@router.post("/heic-to-webp") # checked
async def convert_heic_to_webp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "WEBP", quality=95, method=6)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".webp", "image/webp", convert
    )

# ============ AVIF =============== #
@router.post("/avif-to-png") # checked
async def convert_avif_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "PNG", optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/avif-to-jpg") # checked
async def convert_avif_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            convert_with_white_bg(img, output_path, "JPEG")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

@router.post("/avif-to-webp") # checked
async def convert_avif_to_webp(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "WEBP", quality=95, method=6)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".webp", "image/webp", convert
    )

# ============ PSD =============== #
@router.post("/psd-to-png") # checked
async def convert_psd_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        psd = PSDImage.open(input_path)
        img = psd.composite() # Get merged image
        img.save(output_path, "PNG", optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/psd-to-jpg") # checked
async def convert_psd_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        psd = PSDImage.open(input_path)
        img = psd.composite() # Get merged image
        convert_with_white_bg(img, output_path, "JPEG")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

# ============ RAW =============== #
@router.post("/raw-to-tiff") # checked
async def convert_raw_to_tiff(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with rawpy.imread(input_path) as raw:
            # postprocess() returns a NumPy array
            rgb_array = raw.postprocess(use_auto_wb=True, no_auto_bright=True)
        # Convert NumPy array to Pillow image
        img = Image.fromarray(rgb_array)
        img.save(output_path, "TIFF", compression="tiff_deflate")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".tiff", "image/tiff", convert
    )

@router.post("/raw-to-jpg") # checked
async def convert_raw_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with rawpy.imread(input_path) as raw:
            rgb_array = raw.postprocess(use_auto_wb=True)
        img = Image.fromarray(rgb_array)
        img.save(output_path, "JPEG", quality=90, optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

# ============ EXR =============== #
@router.post("/exr-to-png") # checked
async def convert_exr_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):

        exr_file = OpenEXR.InputFile(input_path)
        dw = exr_file.header()['dataWindow']
        size = (dw.max.x - dw.min.x + 1, dw.max.y - dw.min.y + 1)
        FLOAT = Imath.PixelType(Imath.PixelType.FLOAT)

        # Read RGB channels
        channels = [np.frombuffer(exr_file.channel(c, FLOAT), dtype=np.float32)
                    .reshape(size[1], size[0]) for c in 'RGB']

        img = np.stack(channels, axis=-1)
        img = np.clip(img * 255, 0, 255).astype("uint8")
        Image.fromarray(img).save(output_path, "PNG", optimize=True)

    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/exr-to-jpg") # checked
async def convert_exr_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):

        exr_file = OpenEXR.InputFile(input_path)
        dw = exr_file.header()['dataWindow']
        size = (dw.max.x - dw.min.x + 1, dw.max.y - dw.min.y + 1)
        FLOAT = Imath.PixelType(Imath.PixelType.FLOAT)
        channels = [np.frombuffer(exr_file.channel(c, FLOAT), dtype=np.float32)
                    .reshape(size[1], size[0]) for c in 'RGB']

        img = np.stack(channels, axis=-1)
        img = np.clip(img * 255, 0, 255).astype("uint8")
        Image.fromarray(img).convert("RGB").save(output_path, "JPEG", quality=90, optimize=True)

    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )

@router.post("/exr-to-tiff") # checked
async def convert_exr_to_tiff(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):

        exr_file = OpenEXR.InputFile(input_path)
        dw = exr_file.header()['dataWindow']
        size = (dw.max.x - dw.min.x + 1, dw.max.y - dw.min.y + 1)
        FLOAT = Imath.PixelType(Imath.PixelType.FLOAT)
        channels = [np.frombuffer(exr_file.channel(c, FLOAT), dtype=np.float32)
                    .reshape(size[1], size[0]) for c in 'RGB']

        img = np.stack(channels, axis=-1)
        img = np.clip(img * 255, 0, 255).astype("uint8")
        Image.fromarray(img).save(output_path, "TIFF", compression="tiff_deflate")

    return await handle_image_conversion(
        background_tasks, input_file, ".tiff", "image/tiff", convert
    )

# ============ TGA =============== #
@router.post("/tga-to-png") # checked
async def convert_tga_to_png(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            img.save(output_path, "PNG", optimize=True)
    
    return await handle_image_conversion(
        background_tasks, input_file, ".png", "image/png", convert
    )

@router.post("/tga-to-jpg") # checked
async def convert_tga_to_jpg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        with Image.open(input_path) as img:
            convert_with_white_bg(img, output_path, "JPEG")
    
    return await handle_image_conversion(
        background_tasks, input_file, ".jpg", "image/jpeg", convert
    )
