import os, time, shutil, logging
import tempfile
from fastapi import UploadFile, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
import pypandoc
import traceback
import subprocess
from typing import Optional, List
import uuid
from PIL import Image
import ffmpeg
from pathlib import Path

# --- Basic Logging Configuration ---
# Set up logging to print to your console
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s",
)
log = logging.getLogger(__name__)

def cleanup_file(path: str, is_dir: bool = False):
    """Safely removes a file or directory."""
    if not path:
        return
    try:
        if os.path.exists(path):
            if is_dir:
                # This is the logic you are missing
                print(f"--- Cleanup: Removing directory {path} ---")
                shutil.rmtree(path)
            else:
                print(f"--- Cleanup: Removing file {path} ---")
                os.remove(path)
    except Exception as e:
        # Log cleanup errors but don't crash the app
        print(f"!!! WARNING: Failed to cleanup {path}. Error: {e} !!!")

def get_temp_dir():
    """Returns the system's temporary directory."""
    return tempfile.gettempdir()

def save_upload_to_temp(upload_file: UploadFile) -> str:
    """
    Saves an UploadFile to a secure temporary file and returns the path.
    """
    try:
        suffix = os.path.splitext(upload_file.filename or ".tmp")[1]
        # Create a valid path for ANY operating system (e.g., C:\Users\...\Temp\file.csv)
        temp_path = os.path.join(get_temp_dir(), f"{uuid.uuid4()}{suffix}")
        
        log.info(f"Attempting to save uploaded file to: {temp_path}")
        
        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(upload_file.file, buffer)
            
        log.info(f"Successfully saved file: {temp_path}")
        return temp_path
    except Exception as e:
        # Use log.error() here, NOT print()
        log.error(f"Failed to save file to {temp_path}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Could not save input file: {e}")
    finally:
        upload_file.file.close()
        log.info(f"Closed input file stream for: {upload_file.filename}")

def generate_temp_output_path(output_filename: str) -> str:
    """
    Generates a secure temporary file path for an output file.
    """
    # Create a valid path for ANY operating system
    path = os.path.join(get_temp_dir(), f"{uuid.uuid4()}-{output_filename}")
    log.info(f"Generated temp output path: {path}")
    return path

# === Document ===
def run_playwright_conversion(html_content: str, output_path: str):
    """
    This is a blocking (sync) function that runs Playwright.
    It's designed to be called in a separate thread.
    """
    browser_dir = Path.home() / ".cache/ms-playwright"
    if not browser_dir.exists() or not any(browser_dir.iterdir()):
        subprocess.run(["playwright", "install", "chromium"], check=True)
    
    from playwright.sync_api import sync_playwright

    print("MD→PDF Step 2 (HTML→PDF) using Playwright [in thread]")
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.set_content(html_content)
        page.pdf(
            path=output_path,
            format="A4",
            print_background=True,
            margin={'top': '1in', 'right': '1in', 'bottom': '1in', 'left': '1in'}
        )
        browser.close()
    print("Playwright thread complete")

async def run_pandoc_conversion(background_tasks: BackgroundTasks, input_file: UploadFile, input_format: str, output_format: str, output_suffix: str, output_media_type: str, extra_args: Optional[List[str]] = None):
    """
    Generic helper to run a pypandoc conversion.
    """
    if extra_args is None:
        extra_args = ["--standalone"]

    temp_input_path = None
    temp_output_path = None

    try:
        # 1. Save input file
        input_content = await input_file.read()
        fd_in, temp_input_path = tempfile.mkstemp(suffix=f".{input_format}")
        with os.fdopen(fd_in, "wb") as f:
            f.write(input_content)

        # 2. Create output file path
        fd_out, temp_output_path = tempfile.mkstemp(suffix=output_suffix)
        os.close(fd_out)

        # 3. Run conversion
        pypandoc.convert_file(
            temp_input_path,
            output_format,
            format=input_format,
            outputfile=temp_output_path,
            extra_args=extra_args
        )

        # 4. Schedule cleanup
        background_tasks.add_task(cleanup_file, temp_input_path)
        background_tasks.add_task(cleanup_file, temp_output_path)

        # 5. Return response
        return FileResponse(
            temp_output_path,
            media_type=output_media_type,
            filename=input_file.filename.rsplit('.', 1)[0] + output_suffix
        )
    except Exception as e:
        if temp_input_path:
            cleanup_file(temp_input_path)
        if temp_output_path:
            cleanup_file(temp_output_path)
        
        print("\n" + "!" * 60)
        print(f"Pandoc Conversion Error ({input_format} -> {output_format})")
        print(f"File: {input_file.filename}")
        print(f"Error: {type(e).__name__}: {str(e)}")
        traceback.print_exc()
        print("!" * 60 + "\n")
        
        raise HTTPException(
            status_code=500, 
            detail=f"Pandoc conversion failed: {str(e)}"
        )

async def run_libreoffice_conversion(background_tasks: BackgroundTasks, input_file: UploadFile, output_format: str, output_suffix: str, output_media_type: str):
    """
    Generic helper to run a LibreOffice conversion.
    """
    temp_input_path = None
    temp_dir = None
    
    try:
        # 1. Create a temporary directory for LibreOffice to work in
        temp_dir = tempfile.mkdtemp()
        
        # 2. Save input file inside the temp directory
        input_filename = input_file.filename or "inputfile"
        temp_input_path = os.path.join(temp_dir, input_filename)
        with open(temp_input_path, "wb") as f:
            f.write(await input_file.read())

        # 3. Run LibreOffice (soffice/libreoffice) conversion
        output_filename = input_filename.rsplit(".", 1)[0] + output_suffix
        temp_output_path = os.path.join(temp_dir, output_filename)

        # `--convert-to` writes to `--outdir` with the same basename.
        cmd = [
            "soffice",
            "--headless",
            "--nologo",
            "--nolockcheck",
            "--nodefault",
            "--norestore",
            "--convert-to",
            output_format,
            "--outdir",
            temp_dir,
            temp_input_path,
        ]

        try:
            process = subprocess.run(
                cmd,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                timeout=60,  # conversions can be slow on cold start
            )
        except FileNotFoundError:
            cmd[0] = "libreoffice"
            process = subprocess.run(
                cmd,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                timeout=60,
            )

        if process.returncode != 0:
            stdout = process.stdout.decode("utf-8", errors="replace")
            stderr = process.stderr.decode("utf-8", errors="replace")
            raise RuntimeError(f"LibreOffice failed (exit {process.returncode}). stdout: {stdout}\nstderr: {stderr}")

        if not os.path.exists(temp_output_path):
            # fall back to searching.
            expected_ext = output_suffix.lower()
            candidates = [
                os.path.join(temp_dir, name)
                for name in os.listdir(temp_dir)
                if name.lower().endswith(expected_ext)
            ]
            if not candidates:
                raise RuntimeError("LibreOffice finished but no output file was created.")
            temp_output_path = max(candidates, key=lambda p: os.path.getmtime(p))

        # 4. Schedule cleanup (deletes the whole directory)
        background_tasks.add_task(cleanup_file, temp_dir, is_dir=True)

        # 5. Return response
        return FileResponse(
            temp_output_path,
            media_type=output_media_type,
            filename=output_filename
        )
    except FileNotFoundError:
        if temp_dir:
            cleanup_file(temp_dir, is_dir=True)
        raise HTTPException(
            status_code=501,
            detail="libreoffice/soffice not found on server.",
        )
    except Exception as e:
        if temp_dir:
            cleanup_file(temp_dir, is_dir=True) # Immediate cleanup on error
        
        print("\n" + "!" * 60)
        print(f"LibreOffice Conversion Error (-> {output_format})")
        print(f"File: {input_file.filename}")
        print(f"Error: {type(e).__name__}: {str(e)}")
        traceback.print_exc()
        print("!" * 60 + "\n")
        
        raise HTTPException(
            status_code=500, 
            detail=f"LibreOffice conversion failed: {str(e)}"
        )
    
async def run_ebook_convert_conversion(background_tasks: BackgroundTasks, input_file: UploadFile, output_suffix: str, output_media_type: str):
    """
    Generic helper to run a conversion using Calibre's 'ebook-convert'.
    """
    temp_input_path = None
    temp_output_path = None
    input_suffix = f".{input_file.filename.rsplit('.', 1)[-1]}"
    
    try:
        # 1. Save input file (e.g., .mobi)
        input_content = await input_file.read()
        fd_in, temp_input_path = tempfile.mkstemp(suffix=input_suffix)
        with os.fdopen(fd_in, "wb") as f:
            f.write(input_content)

        # 2. Create output file path (e.g., .pdf or .epub)
        fd_out, temp_output_path = tempfile.mkstemp(suffix=output_suffix)
        os.close(fd_out) # Close handle, ebook-convert will write to the path

        # 3. Run Calibre's ebook-convert command
        cmd = [
            "ebook-convert",
            temp_input_path,  # Input file
            temp_output_path  # Output file
        ]
        
        # Give a longer timeout, ebook conversion can be slow
        process = subprocess.run(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            timeout=120 
        )

        if process.returncode != 0:
            error_message = process.stderr.decode('utf-8')
            raise RuntimeError(f"ebook-convert failed: {error_message}")

        if not os.path.exists(temp_output_path) or os.path.getsize(temp_output_path) == 0:
            raise RuntimeError("ebook-convert finished but no output file was created.")

        # 4. Schedule cleanup
        background_tasks.add_task(cleanup_file, temp_input_path)
        background_tasks.add_task(cleanup_file, temp_output_path)

        # 5. Return response
        return FileResponse(
            temp_output_path,
            media_type=output_media_type,
            filename=input_file.filename.rsplit('.', 1)[0] + output_suffix
        )
    except FileNotFoundError:
        # This will happen on your Windows machine
        print("!!! ERROR: 'ebook-convert' command not found. Is Calibre installed and in your system PATH?")
        if temp_input_path: cleanup_file(temp_input_path)
        if temp_output_path: cleanup_file(temp_output_path)
        raise HTTPException(status_code=501, detail="Conversion tool 'ebook-convert' not found on server. This conversion is not implemented.")
    except Exception as e:
        if temp_input_path: cleanup_file(temp_input_path)
        if temp_output_path: cleanup_file(temp_output_path)
        
        print("\n" + "!" * 60)
        print(f"ebook-convert Conversion Error")
        print(f"File: {input_file.filename}")
        print(f"Error: {type(e).__name__}: {str(e)}")
        traceback.print_exc()
        print("!" * 60 + "\n")
        
        raise HTTPException(
            status_code=500, 
            detail=f"Calibre conversion failed: {str(e)}"
        )

# === Image ===
def convert_with_white_bg(img: Image.Image, output_path: str, format: str):
    """Converts an image (potentially with transparency) to a format without it (e.g., JPEG)."""
    if img.mode in ("RGBA", "LA", "P"):
        log.info("Image has alpha/palette, creating white background.")
        background = Image.new("RGB", img.size, (255, 255, 255))
        # Use mask if available (RGBA, LA), otherwise just paste (P)
        mask = img.split()[-1] if img.mode in ("RGBA", "LA") else None
        background.paste(img, mask=mask)
        background.save(output_path, format, quality=90, optimize=True)
    else:
        log.info("Image has no alpha, converting directly.")
        img.convert("RGB").save(output_path, format, quality=90, optimize=True)

async def handle_image_conversion(background_tasks: BackgroundTasks, input_file: UploadFile, output_extension: str, output_media_type: str, conversion_function: callable,):
    """
    Master helper for all image conversions.
    Handles file I/O, cleanup, and error handling.
    """
    input_path = None
    output_path = None
    
    try:
        # 1. Save upload to a temp file (low memory)
        input_path = save_upload_to_temp(input_file)
        
        # 2. Generate output path
        output_filename = input_file.filename.rsplit(".", 1)[0] + output_extension
        output_path = generate_temp_output_path(output_filename)

        # 3. Run the specific conversion logic
        log.info(f"Converting {input_path} -> {output_path}...")
        conversion_function(input_path, output_path)
        log.info("Conversion complete.")

        # 4. Schedule temp files for cleanup (after the response is sent)
        background_tasks.add_task(cleanup_file, input_path)
        background_tasks.add_task(cleanup_file, output_path)

        # 5. Return FileResponse, streaming from disk (low memory)
        return FileResponse(
            path=output_path,
            media_type=output_media_type,
            filename=output_filename,
        )
    except Exception as e:
        log.error(f"Conversion failed for {input_file.filename}", exc_info=True)
        # Clean up any files immediately on failure
        if input_path:
            cleanup_file(input_path)
        if output_path:
            cleanup_file(output_path)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# === Media ===
def cleanup_media_file(path: str):
    """Safely delete temporary files with a retry delay (Windows-safe)."""
    for _ in range(5):
        try:
            if os.path.exists(path):
                os.remove(path)
            break
        except PermissionError:
            time.sleep(0.2)  # wait 200ms and retry
        except Exception as e:
            print(f"Error cleaning up file {path}: {e}")
            break

async def run_ffmpeg_conversion(background_tasks: BackgroundTasks, input_file: UploadFile, input_suffix: str, output_suffix: str, output_media_type: str, ffmpeg_output_kwargs: dict):
    """
    Generic helper to run an ffmpeg conversion.
    Handles temp file creation, cleanup, and error reporting.
    """
    
    if not input_file.filename.lower().endswith(input_suffix):
        raise HTTPException(
            status_code=400, 
            detail=f"Input file must be a {input_suffix} file."
        )

    temp_input = tempfile.NamedTemporaryFile(suffix=input_suffix, delete=False)
    temp_output = tempfile.NamedTemporaryFile(suffix=output_suffix, delete=False)

    try:
        content = await input_file.read()
        temp_input.write(content)
        temp_input.close() 

        (
            ffmpeg
            .input(temp_input.name)
            .output(
                temp_output.name, 
                **ffmpeg_output_kwargs
            ) 
            .overwrite_output() 
            .run(capture_stdout=True, capture_stderr=True)
        )

        background_tasks.add_task(cleanup_media_file, temp_input.name)
        background_tasks.add_task(cleanup_media_file, temp_output.name)

        return FileResponse(
            temp_output.name,
            media_type=output_media_type,
            filename=input_file.filename.rsplit('.', 1)[0] + output_suffix
        )

    except ffmpeg.Error as e:
        error_log_detail = e.stderr.decode('utf-8') if e.stderr else "No stderr output from ffmpeg."
        print("\n" + "="*20 + " FFMPEG CONVERSION ERROR " + "="*20)
        print(f"ROUTE: {input_suffix}-to-{output_suffix}")
        print("FFMPEG STDERR:")
        print(error_log_detail)
        print("="*60 + "\n")
        traceback.print_exc() 
        
        cleanup_media_file(temp_input.name)
        cleanup_media_file(temp_output.name)
        error_detail = e.stderr.decode('utf-8') if e.stderr else str(e)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {error_detail}")
    
    except Exception as e:
        traceback.print_exc()
        cleanup_media_file(temp_input.name)
        cleanup_media_file(temp_output.name)
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}")

async def run_ffmpeg_extraction(background_tasks: BackgroundTasks, input_file: UploadFile, input_suffix: str, output_suffix: str, output_media_type: str, output_acodec: str):
    """
    Generic helper to extract audio from a video file.
    Includes a probe to check for an audio stream first.
    """
    
    if not input_file.filename.lower().endswith(input_suffix):
        raise HTTPException(
            status_code=400, 
            detail=f"Input file must be a {input_suffix} file."
        )

    temp_input = tempfile.NamedTemporaryFile(suffix=input_suffix, delete=False)
    temp_output = tempfile.NamedTemporaryFile(suffix=output_suffix, delete=False)

    try:
        content = await input_file.read()
        temp_input.write(content)
        temp_input.close()

        try:
            probe = ffmpeg.probe(temp_input.name)
            has_audio = any(s.get("codec_type") == "audio" for s in probe.get("streams", []))
        except ffmpeg.Error as e:
            cleanup_media_file(temp_input.name)
            cleanup_media_file(temp_output.name)
            raise HTTPException(status_code=400, detail=f"File is invalid or corrupted: {e.stderr.decode('utf-8')}")

        if not has_audio:
            cleanup_media_file(temp_input.name)
            cleanup_media_file(temp_output.name)
            raise HTTPException(
                status_code=400,
                detail=f"This {input_suffix} file contains no audio track to extract."
            )

        (
            ffmpeg
            .input(temp_input.name)
            .output(
                temp_output.name, 
                vn=None, 
                acodec=output_acodec
            )
            .overwrite_output() 
            .run(capture_stdout=True, capture_stderr=True) 
        )
        
        background_tasks.add_task(cleanup_media_file, temp_input.name)
        background_tasks.add_task(cleanup_media_file, temp_output.name)
        
        return FileResponse(
            temp_output.name,
            media_type=output_media_type,
            filename=input_file.filename.rsplit('.', 1)[0] + output_suffix
        )

    except ffmpeg.Error as e:
        error_log_detail = e.stderr.decode('utf-8') if e.stderr else "No stderr output from ffmpeg."
        print("\n" + "="*20 + " FFMPEG EXTRACTION ERROR " + "="*20)
        print(f"ROUTE: {input_suffix}-to-{output_suffix}")
        print("FFMPEG STDERR:")
        print(error_log_detail)
        print("="*60 + "\n")
        traceback.print_exc() 
        
        cleanup_media_file(temp_input.name)
        cleanup_media_file(temp_output.name)
        error_detail = e.stderr.decode('utf-8') if e.stderr else str(e)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {error_detail}")
    
    except Exception as e:
        traceback.print_exc()
        cleanup_media_file(temp_input.name)
        cleanup_media_file(temp_output.name)
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}")

# === Archive ===
def cleanup_dir(path: str):
    """Delete a directory recursively safely"""
    try:
        shutil.rmtree(path, ignore_errors=True)
    except Exception as e:
        print(f"Error cleaning up file {path}: {e}")
    
# === Data ===
async def handle_conversion(background_tasks: BackgroundTasks, input_file: UploadFile,output_filename: str, output_media_type: str, conversion_function: callable):
    """
    Generic wrapper to handle file conversion process.
    """
    log.info(f"handle_conversion started for: {input_file.filename} -> {output_filename}")
    input_path = None
    output_path = None
    
    try:
        log.info("Step 1: Saving input file...")
        input_path = save_upload_to_temp(input_file)
        log.info(f"Step 1 Complete. Input path: {input_path}")
        
        log.info("Step 2: Generating output path...")
        output_path = generate_temp_output_path(output_filename)
        log.info(f"Step 2 Complete. Output path: {output_path}")
        
        log.info(f"Step 3: Executing conversion function...")
        conversion_function(input_path, output_path)
        log.info(f"Step 3 Complete. Conversion function finished.")
        
        log.info(f"Step 4: Scheduling input file for cleanup: {input_path}")
        background_tasks.add_task(cleanup_file, input_path)
        log.info(f"Step 4b: Scheduling output file for cleanup: {output_path}")
        background_tasks.add_task(cleanup_file, output_path)
        
        log.info(f"Step 5: Returning FileResponse for: {output_path}")
        return FileResponse(
            path=output_path,
            media_type=output_media_type,
            filename=output_filename,
        )
    except Exception as e:
        # Use log.error() here, NOT print()
        log.error(f"--- !!! CONVERSION FAILED !!! ---", exc_info=True)
        
        if input_path:
            log.info(f"Cleaning up failed input file: {input_path}")
            cleanup_file(input_path)
        if output_path:
            log.info(f"Cleaning up failed output file: {output_path}")
            cleanup_file(output_path)
            
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
