import asyncio
import subprocess
from pathlib import Path
from PIL import Image
from psd_tools import PSDImage
import rawpy
import OpenEXR
import Imath
import numpy as np
import pillow_heif

pillow_heif.register_heif_opener()

def _convert_with_white_bg(img: Image.Image, output_path: Path, fmt: str) -> None:
    """Safely handles Alpha channels and format-specific Pillow quirks."""
    # Pillow strictly requires "JPEG", not "JPG"
    if fmt.upper() == "JPG":
        fmt = "JPEG"
        
    # Strip Alpha/Transparency channel safely
    if img.mode in ("RGBA", "LA", "P"):
        bg = Image.new("RGB", img.size, (255, 255, 255))
        mask = img.split()[-1] if img.mode in ("RGBA", "LA") else None
        bg.paste(img, mask=mask)
        img = bg
    elif img.mode != "RGB":
        img = img.convert("RGB")
        
    # Save safely 
    if fmt.upper() == "BMP":
        img.save(output_path, fmt.upper())
    else:
        img.save(output_path, fmt.upper(), quality=90, optimize=True)

# ================= JPG =============== #
async def convert_jpg_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            if img.mode == 'CMYK': img = img.convert('RGB')
            img.save(output_path, "PNG", optimize=True)
    await asyncio.to_thread(_process)

async def convert_jpg_to_webp(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            img.save(output_path, "WEBP", quality=90, method=6)
    await asyncio.to_thread(_process)

async def convert_jpg_to_bmp(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            img.convert("RGB").save(output_path, "BMP")
    await asyncio.to_thread(_process)

async def convert_jpg_to_tiff(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            img.save(output_path, "TIFF", compression="tiff_deflate")
    await asyncio.to_thread(_process)

async def convert_jpg_to_gif(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            img.convert('RGB').save(output_path, "GIF")
    await asyncio.to_thread(_process)

# ================= PNG =============== #
async def convert_png_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            _convert_with_white_bg(img, output_path, "JPEG")
    await asyncio.to_thread(_process)

async def convert_png_to_webp(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            img.save(output_path, "WEBP", quality=95, method=6, lossless=True)
    await asyncio.to_thread(_process)

async def convert_png_to_bmp(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            _convert_with_white_bg(img, output_path, "BMP")
    await asyncio.to_thread(_process)

async def convert_png_to_tiff(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            img.save(output_path, "TIFF", compression="tiff_deflate")
    await asyncio.to_thread(_process)

# ================= WebP =============== #
async def convert_webp_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            img.save(output_path, "PNG", optimize=True)
    await asyncio.to_thread(_process)

async def convert_webp_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            _convert_with_white_bg(img, output_path, "JPEG")
    await asyncio.to_thread(_process)

async def convert_webp_to_tiff(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            img.save(output_path, "TIFF", compression="tiff_deflate")
    await asyncio.to_thread(_process)

# ================= GIF =============== #
async def convert_gif_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            img.seek(0)
            img.save(output_path, "PNG", optimize=True)
    await asyncio.to_thread(_process)

async def convert_gif_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img:
            img.seek(0)
            _convert_with_white_bg(img, output_path, "JPEG")
    await asyncio.to_thread(_process)

async def convert_gif_to_mp4(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        command = [
            "ffmpeg", "-i", str(input_path), "-movflags", "+faststart",
            "-pix_fmt", "yuv420p", "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2",
            "-c:v", "libx264", "-crf", "20", "-b:v", "0", "-preset", "medium",
            "-y", str(output_path)
        ]
        subprocess.run(command, capture_output=True, text=True, check=True)
    await asyncio.to_thread(_process)

# ================= BMP & TIFF =============== #
async def convert_bmp_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: img.save(output_path, "PNG", optimize=True)
    await asyncio.to_thread(_process)

async def convert_bmp_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: img.convert("RGB").save(output_path, "JPEG", quality=90)
    await asyncio.to_thread(_process)

async def convert_tiff_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: img.save(output_path, "PNG", optimize=True)
    await asyncio.to_thread(_process)

async def convert_tiff_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: _convert_with_white_bg(img, output_path, "JPEG")
    await asyncio.to_thread(_process)

async def convert_tiff_to_webp(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: img.save(output_path, "WEBP", quality=95, method=6)
    await asyncio.to_thread(_process)

# ================= ICO & SVG =============== #
async def convert_ico_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: img.save(output_path, "PNG", optimize=True)
    await asyncio.to_thread(_process)

async def convert_ico_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: _convert_with_white_bg(img, output_path, "JPEG")
    await asyncio.to_thread(_process)

async def convert_svg_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        subprocess.run(["inkscape", str(input_path), "--export-type=png", f"--export-filename={output_path}"], check=True)
    await asyncio.to_thread(_process)

async def convert_svg_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_png = str(output_path.with_suffix(".png"))
        try:
            subprocess.run(["inkscape", str(input_path), "--export-type=png", f"--export-filename={temp_png}"], check=True)
            with Image.open(temp_png) as img:
                _convert_with_white_bg(img, output_path, "JPEG")
        finally:
            Path(temp_png).unlink(missing_ok=True)
    await asyncio.to_thread(_process)

async def convert_svg_to_pdf(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        subprocess.run(["inkscape", str(input_path), "--export-type=pdf", f"--export-filename={output_path}"], check=True)
    await asyncio.to_thread(_process)

# ============ HEIC =============== #
async def convert_heic_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: img.save(output_path, "PNG", optimize=True)
    await asyncio.to_thread(_process)

async def convert_heic_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: _convert_with_white_bg(img, output_path, "JPEG")
    await asyncio.to_thread(_process)

async def convert_heic_to_webp(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: img.save(output_path, "WEBP", quality=95, method=6)
    await asyncio.to_thread(_process)

# ============ AVIF =============== #
async def convert_avif_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: img.save(output_path, "PNG", optimize=True)
    await asyncio.to_thread(_process)

async def convert_avif_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: _convert_with_white_bg(img, output_path, "JPEG")
    await asyncio.to_thread(_process)

async def convert_avif_to_webp(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: img.save(output_path, "WEBP", quality=95, method=6)
    await asyncio.to_thread(_process)

# ============ PSD =============== #
async def convert_psd_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        psd = PSDImage.open(input_path)
        psd.composite().save(output_path, "PNG", optimize=True)
    await asyncio.to_thread(_process)

async def convert_psd_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        psd = PSDImage.open(input_path)
        _convert_with_white_bg(psd.composite(), output_path, "JPEG")
    await asyncio.to_thread(_process)

# ============ RAW =============== #
async def convert_raw_to_tiff(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with rawpy.imread(str(input_path)) as raw:
            rgb_array = raw.postprocess(use_auto_wb=True, no_auto_bright=True)
        Image.fromarray(rgb_array).save(output_path, "TIFF", compression="tiff_deflate")
    await asyncio.to_thread(_process)

async def convert_raw_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with rawpy.imread(str(input_path)) as raw:
            rgb_array = raw.postprocess(use_auto_wb=True)
        Image.fromarray(rgb_array).save(output_path, "JPEG", quality=90, optimize=True)
    await asyncio.to_thread(_process)

# ============ EXR =============== #
async def convert_exr_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        exr_file = OpenEXR.InputFile(str(input_path))
        dw = exr_file.header()['dataWindow']
        size = (dw.max.x - dw.min.x + 1, dw.max.y - dw.min.y + 1)
        FLOAT = Imath.PixelType(Imath.PixelType.FLOAT)
        channels = [np.frombuffer(exr_file.channel(c, FLOAT), dtype=np.float32).reshape(size[1], size[0]) for c in 'RGB']
        img = np.clip(np.stack(channels, axis=-1) * 255, 0, 255).astype("uint8")
        Image.fromarray(img).save(output_path, "PNG", optimize=True)
    await asyncio.to_thread(_process)

async def convert_exr_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        exr_file = OpenEXR.InputFile(str(input_path))
        dw = exr_file.header()['dataWindow']
        size = (dw.max.x - dw.min.x + 1, dw.max.y - dw.min.y + 1)
        FLOAT = Imath.PixelType(Imath.PixelType.FLOAT)
        channels = [np.frombuffer(exr_file.channel(c, FLOAT), dtype=np.float32).reshape(size[1], size[0]) for c in 'RGB']
        img = np.clip(np.stack(channels, axis=-1) * 255, 0, 255).astype("uint8")
        Image.fromarray(img).convert("RGB").save(output_path, "JPEG", quality=90, optimize=True)
    await asyncio.to_thread(_process)

async def convert_exr_to_tiff(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        exr_file = OpenEXR.InputFile(str(input_path))
        dw = exr_file.header()['dataWindow']
        size = (dw.max.x - dw.min.x + 1, dw.max.y - dw.min.y + 1)
        FLOAT = Imath.PixelType(Imath.PixelType.FLOAT)
        channels = [np.frombuffer(exr_file.channel(c, FLOAT), dtype=np.float32).reshape(size[1], size[0]) for c in 'RGB']
        img = np.clip(np.stack(channels, axis=-1) * 255, 0, 255).astype("uint8")
        Image.fromarray(img).save(output_path, "TIFF", compression="tiff_deflate")
    await asyncio.to_thread(_process)

# ============ TGA =============== #
async def convert_tga_to_png(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: img.save(output_path, "PNG", optimize=True)
    await asyncio.to_thread(_process)

async def convert_tga_to_jpg(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with Image.open(input_path) as img: _convert_with_white_bg(img, output_path, "JPEG")
    await asyncio.to_thread(_process)