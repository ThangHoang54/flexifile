from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
from support import cleanup_file
from PIL import Image
import tempfile

router = APIRouter()

# ================= JPG =============== #
@router.post("/jpg-to-png") # checked
async def convert_jpg_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts JPG → PNG."""
    if not input_file.filename.lower().endswith((".jpg", ".jpeg")):
        raise HTTPException(status_code=400, detail="Input file must be a .jpg or .jpeg file.")

    temp_jpg = tempfile.NamedTemporaryFile(suffix=".jpg", delete=False)
    temp_png = tempfile.NamedTemporaryFile(suffix=".png", delete=False)

    try:
        # Save uploaded file
        content = await input_file.read()
        temp_jpg.write(content)
        temp_jpg.close()

        # Convert JPG → PNG
        with Image.open(temp_jpg.name) as img:
            img = img.convert("RGB")
            img.save(temp_png.name, "PNG", optimize=True)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_jpg.name)
            background_tasks.add_task(cleanup_file, temp_png.name)

        return FileResponse(
            temp_png.name,
            media_type="image/png",
            filename=input_file.filename.rsplit(".", 1)[0] + ".png"
        )

    except Exception as e:
        cleanup_file(temp_jpg.name)
        cleanup_file(temp_png.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/jpg-to-webp") # checked
async def convert_jpg_to_webp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts JPG → WEBP."""
    if not input_file.filename.lower().endswith((".jpg", ".jpeg")):
        raise HTTPException(status_code=400, detail="Input file must be a .jpg or .jpeg file.")

    temp_jpg = tempfile.NamedTemporaryFile(suffix=".jpg", delete=False)
    temp_webp = tempfile.NamedTemporaryFile(suffix=".webp", delete=False)

    try:
        # Save uploaded file
        content = await input_file.read()
        temp_jpg.write(content)
        temp_jpg.close()

        # Convert JPG → WEBP
        with Image.open(temp_jpg.name) as img:
            img = img.convert("RGB")
            img.save(temp_webp.name, "WEBP", quality=90, method=6)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_jpg.name)
            background_tasks.add_task(cleanup_file, temp_webp.name)

        return FileResponse(
            temp_webp.name,
            media_type="image/webp",
            filename=input_file.filename.rsplit(".", 1)[0] + ".webp"
        )

    except Exception as e:
        cleanup_file(temp_jpg.name)
        cleanup_file(temp_webp.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/jpg-to-gif") # checked
async def convert_jpg_to_gif(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts JPG → GIF."""
    if not input_file.filename.lower().endswith((".jpg", ".jpeg")):
        raise HTTPException(status_code=400, detail="Input file must be a .jpg or .jpeg file.")

    temp_jpg = tempfile.NamedTemporaryFile(suffix=".jpg", delete=False)
    temp_gif = tempfile.NamedTemporaryFile(suffix=".gif", delete=False)

    try:
        # Save uploaded file
        content = await input_file.read()
        temp_jpg.write(content)
        temp_jpg.close()

        # Convert JPG → GIF
        with Image.open(temp_jpg.name) as img:
            img = img.convert("RGB")
            img.save(temp_gif.name, "GIF")

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_jpg.name)
            background_tasks.add_task(cleanup_file, temp_gif.name)

        return FileResponse(
            temp_gif.name,
            media_type="image/gif",
            filename=input_file.filename.rsplit(".", 1)[0] + ".gif"
        )

    except Exception as e:
        cleanup_file(temp_jpg.name)
        cleanup_file(temp_gif.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# ================= PNG =============== #
@router.post("/png-to-jpg") # checked
async def convert_png_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts PNG → JPG using Pillow."""
    if not input_file.filename.lower().endswith(".png"):
        raise HTTPException(status_code=400, detail="Input file must be a .png file.")

    temp_png = tempfile.NamedTemporaryFile(suffix=".png", delete=False)
    temp_jpg = tempfile.NamedTemporaryFile(suffix=".jpg", delete=False)

    try:
        # Save uploaded PNG
        content = await input_file.read()
        temp_png.write(content)
        temp_png.close()

        # Convert PNG → JPG
        with Image.open(temp_png.name) as img:
            # PNG can have transparency; fill with white background
            if img.mode in ("RGBA", "LA"):
                background = Image.new("RGB", img.size, (255, 255, 255))
                background.paste(img, mask=img.split()[-1])
                background.save(temp_jpg.name, "JPEG", quality=90, optimize=True)
            else:
                img.convert("RGB").save(temp_jpg.name, "JPEG", quality=90, optimize=True)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_png.name)
            background_tasks.add_task(cleanup_file, temp_jpg.name)

        return FileResponse(
            temp_jpg.name,
            media_type="image/jpeg",
            filename=input_file.filename.replace(".png", ".jpg")
        )

    except Exception as e:
        cleanup_file(temp_png.name)
        cleanup_file(temp_jpg.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/png-to-webp") # checked
async def convert_png_to_webp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts PNG → WEBP."""
    if not input_file.filename.lower().endswith(".png"):
        raise HTTPException(status_code=400, detail="Input file must be a .png file.")

    temp_png = tempfile.NamedTemporaryFile(suffix=".png", delete=False)
    temp_webp = tempfile.NamedTemporaryFile(suffix=".webp", delete=False)

    try:
        # Save uploaded PNG
        content = await input_file.read()
        temp_png.write(content)
        temp_png.close()

        # Convert PNG → WEBP
        with Image.open(temp_png.name) as img:
            img.save(temp_webp.name, "WEBP", quality=95, method=6)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_png.name)
            background_tasks.add_task(cleanup_file, temp_webp.name)

        return FileResponse(
            temp_webp.name,
            media_type="image/webp",
            filename=input_file.filename.replace(".png", ".webp")
        )

    except Exception as e:
        cleanup_file(temp_png.name)
        cleanup_file(temp_webp.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/png-to-gif") # checked
async def convert_png_to_gif(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts PNG → GIF."""
    if not input_file.filename.lower().endswith(".png"):
        raise HTTPException(status_code=400, detail="Input file must be a .png file.")

    temp_png = tempfile.NamedTemporaryFile(suffix=".png", delete=False)
    temp_gif = tempfile.NamedTemporaryFile(suffix=".gif", delete=False)

    try:
        # Save uploaded PNG
        content = await input_file.read()
        temp_png.write(content)
        temp_png.close()

        # Convert PNG → GIF
        with Image.open(temp_png.name) as img:
            # Convert transparency properly for GIF palette
            img = img.convert("RGBA")
            img.save(temp_gif.name, "GIF", save_all=True, optimize=True)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_png.name)
            background_tasks.add_task(cleanup_file, temp_gif.name)

        return FileResponse(
            temp_gif.name,
            media_type="image/gif",
            filename=input_file.filename.replace(".png", ".gif")
        )

    except Exception as e:
        cleanup_file(temp_png.name)
        cleanup_file(temp_gif.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
    
# ================= WebP =============== #
@router.post("/webp-to-png") # checked
async def convert_webp_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts WEBP → PNG."""
    if not input_file.filename.lower().endswith(".webp"):
        raise HTTPException(status_code=400, detail="Input file must be a .webp file.")

    temp_webp = tempfile.NamedTemporaryFile(suffix=".webp", delete=False)
    temp_png = tempfile.NamedTemporaryFile(suffix=".png", delete=False)

    try:
        # Save uploaded WEBP
        content = await input_file.read()
        temp_webp.write(content)
        temp_webp.close()

        # Convert WEBP → PNG
        with Image.open(temp_webp.name) as img:
            img = img.convert("RGBA") if img.mode in ("P", "RGBA") else img.convert("RGB")
            img.save(temp_png.name, "PNG", optimize=True)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_webp.name)
            background_tasks.add_task(cleanup_file, temp_png.name)

        return FileResponse(
            temp_png.name,
            media_type="image/png",
            filename=input_file.filename.replace(".webp", ".png")
        )

    except Exception as e:
        cleanup_file(temp_webp.name)
        cleanup_file(temp_png.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/webp-to-jpg") # checked
async def convert_webp_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts WEBP → JPG."""
    if not input_file.filename.lower().endswith(".webp"):
        raise HTTPException(status_code=400, detail="Input file must be a .webp file.")

    temp_webp = tempfile.NamedTemporaryFile(suffix=".webp", delete=False)
    temp_jpg = tempfile.NamedTemporaryFile(suffix=".jpg", delete=False)

    try:
        # Save uploaded WEBP
        content = await input_file.read()
        temp_webp.write(content)
        temp_webp.close()

        # Convert WEBP → JPG
        with Image.open(temp_webp.name) as img:
            img = img.convert("RGB")  # Ensure no alpha for JPEG
            img.save(temp_jpg.name, "JPEG", quality=90, optimize=True)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_webp.name)
            background_tasks.add_task(cleanup_file, temp_jpg.name)

        return FileResponse(
            temp_jpg.name,
            media_type="image/jpeg",
            filename=input_file.filename.replace(".webp", ".jpg")
        )

    except Exception as e:
        cleanup_file(temp_webp.name)
        cleanup_file(temp_jpg.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/webp-to-gif") # checked
async def convert_webp_to_gif(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts WEBP → GIF."""
    if not input_file.filename.lower().endswith(".webp"):
        raise HTTPException(status_code=400, detail="Input file must be a .webp file.")

    temp_webp = tempfile.NamedTemporaryFile(suffix=".webp", delete=False)
    temp_gif = tempfile.NamedTemporaryFile(suffix=".gif", delete=False)

    try:
        # Save uploaded WEBP
        content = await input_file.read()
        temp_webp.write(content)
        temp_webp.close()

        # Convert WEBP → GIF
        with Image.open(temp_webp.name) as img:
            img = img.convert("RGBA")
            img.save(temp_gif.name, "GIF", save_all=True, optimize=True)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_webp.name)
            background_tasks.add_task(cleanup_file, temp_gif.name)

        return FileResponse(
            temp_gif.name,
            media_type="image/gif",
            filename=input_file.filename.replace(".webp", ".gif")
        )

    except Exception as e:
        cleanup_file(temp_webp.name)
        cleanup_file(temp_gif.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
    
# ================= GIF =============== #
@router.post("/gif-to-png") # checked
async def convert_gif_to_png(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts GIF → PNG."""
    if not input_file.filename.lower().endswith(".gif"):
        raise HTTPException(status_code=400, detail="Input file must be a .gif file.")

    temp_gif = tempfile.NamedTemporaryFile(suffix=".gif", delete=False)
    temp_png = tempfile.NamedTemporaryFile(suffix=".png", delete=False)

    try:
        # Save uploaded GIF
        content = await input_file.read()
        temp_gif.write(content)
        temp_gif.close()

        # Convert GIF → PNG (use first frame if animated)
        with Image.open(temp_gif.name) as img:
            img.seek(0)  # First frame
            img = img.convert("RGBA")
            img.save(temp_png.name, "PNG", optimize=True)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_gif.name)
            background_tasks.add_task(cleanup_file, temp_png.name)

        return FileResponse(
            temp_png.name,
            media_type="image/png",
            filename=input_file.filename.replace(".gif", ".png")
        )

    except Exception as e:
        cleanup_file(temp_gif.name)
        cleanup_file(temp_png.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/gif-to-jpg") # checked
async def convert_gif_to_jpg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts GIF → JPG."""
    if not input_file.filename.lower().endswith(".gif"):
        raise HTTPException(status_code=400, detail="Input file must be a .gif file.")

    temp_gif = tempfile.NamedTemporaryFile(suffix=".gif", delete=False)
    temp_jpg = tempfile.NamedTemporaryFile(suffix=".jpg", delete=False)

    try:
        # Save uploaded GIF
        content = await input_file.read()
        temp_gif.write(content)
        temp_gif.close()

        # Convert GIF → JPG (only first frame, no transparency)
        with Image.open(temp_gif.name) as img:
            img.seek(0)
            img = img.convert("RGB")
            img.save(temp_jpg.name, "JPEG", quality=90, optimize=True)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_gif.name)
            background_tasks.add_task(cleanup_file, temp_jpg.name)

        return FileResponse(
            temp_jpg.name,
            media_type="image/jpeg",
            filename=input_file.filename.replace(".gif", ".jpg")
        )

    except Exception as e:
        cleanup_file(temp_gif.name)
        cleanup_file(temp_jpg.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/gif-to-webp") # checked
async def convert_gif_to_webp(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts GIF → WEBP (supports both static and animated GIFs)."""
    if not input_file.filename.lower().endswith(".gif"):
        raise HTTPException(status_code=400, detail="Input file must be a .gif file.")

    temp_gif = tempfile.NamedTemporaryFile(suffix=".gif", delete=False)
    temp_webp = tempfile.NamedTemporaryFile(suffix=".webp", delete=False)

    try:
        # Save uploaded GIF
        content = await input_file.read()
        temp_gif.write(content)
        temp_gif.close()

        # Convert GIF → WEBP (preserve animation if exists)
        with Image.open(temp_gif.name) as img:
            if getattr(img, "is_animated", False):
                img.save(temp_webp.name, "WEBP", save_all=True, optimize=True, loop=0, quality=90, method=6)
            else:
                img.convert("RGBA").save(temp_webp.name, "WEBP", quality=90, method=6)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_gif.name)
            background_tasks.add_task(cleanup_file, temp_webp.name)

        return FileResponse(
            temp_webp.name,
            media_type="image/webp",
            filename=input_file.filename.replace(".gif", ".webp")
        )

    except Exception as e:
        cleanup_file(temp_gif.name)
        cleanup_file(temp_webp.name)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
    