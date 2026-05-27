from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
from app.services.legacy import cleanup_file, cleanup_dir
import os
import tempfile
import zipfile
import tarfile
import gzip
import bz2 # Added for .bz2 support
import lzma # Added for .xz support
import py7zr
import shutil
import rarfile

router = APIRouter()

# ================= ZIP =============== #
@router.post("/zip-to-tar") # checked
async def convert_zip_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts ZIP → TAR by extracting and re-packing contents."""
    if not input_file.filename.lower().endswith(".zip"):
        raise HTTPException(status_code=400, detail="Input file must be a .zip file.")

    # Prepare temporary paths
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="zip_extract_")
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name

    try:
        # Save uploaded ZIP file
        with open(temp_zip_path, "wb") as f:
            f.write(await input_file.read())

        # Extract ZIP
        with zipfile.ZipFile(temp_zip_path, "r") as zip_ref:
            zip_ref.extractall(temp_dir)

        # Re-pack into TAR
        with tarfile.open(temp_tar_path, "w") as tar:
            tar.add(temp_dir, arcname=".")

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_zip_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_tar_path,
            media_type="application/x-tar",
            filename=input_file.filename.replace(".zip", ".tar")
        )

    except Exception as e:
        cleanup_file(temp_zip_path)
        cleanup_file(temp_tar_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/zip-to-gz") # checked
async def convert_zip_to_gz(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts ZIP → GZ by compressing the ZIP itself (single-file gzip)."""
    if not input_file.filename.lower().endswith(".zip"):
        raise HTTPException(status_code=400, detail="Input file must be a .zip file.")

    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name
    temp_gz_path = tempfile.NamedTemporaryFile(suffix=".gz", delete=False).name

    try:
        # Save uploaded ZIP
        with open(temp_zip_path, "wb") as f:
            f.write(await input_file.read())

        # Compress ZIP → GZ
        with open(temp_zip_path, "rb") as src:
            with gzip.open(temp_gz_path, "wb") as dst:
                shutil.copyfileobj(src, dst)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_zip_path)
            background_tasks.add_task(cleanup_file, temp_gz_path)

        return FileResponse(
            temp_gz_path,
            media_type="application/gzip",
            filename=input_file.filename.replace(".zip", ".gz")
        )

    except Exception as e:
        cleanup_file(temp_zip_path)
        cleanup_file(temp_gz_path)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/zip-to-tar.gz") # checked
async def convert_zip_to_tar_gz(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts ZIP → TAR.GZ by extracting, re-packing as TAR, then Gzipping."""
    if not input_file.filename.lower().endswith(".zip"):
        raise HTTPException(status_code=400, detail="Input file must be a .zip file.")

    # Prepare temporary paths
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="zip_extract_")
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_targz_path = tempfile.NamedTemporaryFile(suffix=".tar.gz", delete=False).name

    try:
        # Save uploaded ZIP file
        with open(temp_zip_path, "wb") as f:
            f.write(await input_file.read())

        # Extract ZIP
        with zipfile.ZipFile(temp_zip_path, "r") as zip_ref:
            zip_ref.extractall(temp_dir)

        # Re-pack into TAR
        with tarfile.open(temp_tar_path, "w") as tar:
            tar.add(temp_dir, arcname=".")

        # Compress TAR → TAR.GZ
        with open(temp_tar_path, "rb") as src:
            with gzip.open(temp_targz_path, "wb") as dst:
                shutil.copyfileobj(src, dst)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_zip_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_file, temp_targz_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_targz_path,
            media_type="application/gzip",
            filename=input_file.filename.replace(".zip", ".tar.gz")
        )

    except Exception as e:
        cleanup_file(temp_zip_path)
        cleanup_file(temp_tar_path)
        cleanup_file(temp_targz_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/zip-to-7z") # checked
async def convert_zip_to_7z(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts ZIP → 7Z by extracting and re-packing the contents."""
    if not input_file.filename.lower().endswith(".zip"):
        raise HTTPException(status_code=400, detail="Input file must be a .zip file.")

    # Prepare temporary paths
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="zip_extract_")
    temp_7z_path = tempfile.NamedTemporaryFile(suffix=".7z", delete=False).name

    try:
        # Save uploaded ZIP
        with open(temp_zip_path, "wb") as f:
            f.write(await input_file.read())

        # Extract ZIP
        with zipfile.ZipFile(temp_zip_path, "r") as zip_ref:
            zip_ref.extractall(temp_dir)

        # Re-pack contents as 7Z
        with py7zr.SevenZipFile(temp_7z_path, 'w') as archive:
            archive.writeall(temp_dir, arcname='.') # arcname='.' ensures files are at the root

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_zip_path)
            background_tasks.add_task(cleanup_file, temp_7z_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_7z_path,
            media_type="application/x-7z-compressed",
            filename=input_file.filename.replace(".zip", ".7z")
        )

    except zipfile.BadZipFile:
        cleanup_file(temp_zip_path)
        cleanup_file(temp_7z_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=400, detail="Input file is not a valid ZIP archive.")
    except Exception as e:
        cleanup_file(temp_zip_path)
        cleanup_file(temp_7z_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# ================= TAR =============== #
@router.post("/tar-to-zip") # checked
async def convert_tar_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts TAR → ZIP by extracting and re-packing the contents."""
    if not input_file.filename.lower().endswith(".tar"):
        raise HTTPException(status_code=400, detail="Input file must be a .tar file.")

    # Prepare temporary paths
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="tar_extract_")
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name

    try:
        # Save uploaded TAR
        with open(temp_tar_path, "wb") as f:
            f.write(await input_file.read())

        # Extract TAR
        with tarfile.open(temp_tar_path, "r") as tar_ref:
            tar_ref.extractall(temp_dir)

        # Re-pack contents as ZIP
        with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
            for root, dirs, files in os.walk(temp_dir):
                for file in files:
                    full_path = os.path.join(root, file)
                    arcname = os.path.relpath(full_path, temp_dir)
                    zipf.write(full_path, arcname=arcname)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_file, temp_zip_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_zip_path,
            media_type="application/zip",
            filename=input_file.filename.replace(".tar", ".zip")
        )

    except Exception as e:
        cleanup_file(temp_tar_path)
        cleanup_file(temp_zip_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/tar-to-gz") # checked
async def convert_tar_to_gz(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts TAR → GZ by compressing the TAR itself (standard .tar.gz)."""
    if not input_file.filename.lower().endswith(".tar"):
        raise HTTPException(status_code=400, detail="Input file must be a .tar file.")

    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_targz_path = tempfile.NamedTemporaryFile(suffix=".tar.gz", delete=False).name

    try:
        # Save uploaded TAR
        with open(temp_tar_path, "wb") as f:
            f.write(await input_file.read())

        # Compress TAR → TAR.GZ
        with open(temp_tar_path, "rb") as src:
            with gzip.open(temp_targz_path, "wb") as dst:
                shutil.copyfileobj(src, dst)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_file, temp_targz_path)

        return FileResponse(
            temp_targz_path,
            media_type="application/gzip",
            filename=input_file.filename.replace(".tar", ".tar.gz")
        )

    except Exception as e:
        cleanup_file(temp_tar_path)
        cleanup_file(temp_targz_path)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/tar-to-7z") # checked
async def convert_tar_to_7z(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts TAR → 7Z by extracting and re-packing the contents."""
    if not input_file.filename.lower().endswith(".tar"):
        raise HTTPException(status_code=400, detail="Input file must be a .tar file.")

    # Prepare temporary paths
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="tar_extract_")
    temp_7z_path = tempfile.NamedTemporaryFile(suffix=".7z", delete=False).name

    try:
        # Save uploaded TAR
        with open(temp_tar_path, "wb") as f:
            f.write(await input_file.read())

        # Extract TAR
        with tarfile.open(temp_tar_path, "r") as tar_ref:
            tar_ref.extractall(temp_dir)

        # Re-pack contents as 7Z
        with py7zr.SevenZipFile(temp_7z_path, 'w') as archive:
            archive.writeall(temp_dir, arcname='.') # arcname='.' ensures files are at the root

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_file, temp_7z_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_7z_path,
            media_type="application/x-7z-compressed",
            filename=input_file.filename.replace(".tar", ".7z")
        )

    except tarfile.ReadError:
        cleanup_file(temp_tar_path)
        cleanup_file(temp_7z_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=400, detail="Input file is not a valid TAR archive.")
    except Exception as e:
        cleanup_file(temp_tar_path)
        cleanup_file(temp_7z_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
    
# ================= TAR.GZ =============== #
@router.post("/tar.gz-to-zip") # checked 
async def convert_tar_gz_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts TAR.GZ → ZIP by decompressing, extracting, and re-packing."""
    if not input_file.filename.lower().endswith(".tar.gz"):
        raise HTTPException(status_code=400, detail="Input file must be a .tar.gz file.")

    temp_targz_path = tempfile.NamedTemporaryFile(suffix=".tar.gz", delete=False).name
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="targz_extract_")
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name

    try:
        # Save uploaded TAR.GZ
        with open(temp_targz_path, "wb") as f:
            f.write(await input_file.read())

        # Decompress GZ → TAR
        with gzip.open(temp_targz_path, "rb") as src:
            with open(temp_tar_path, "wb") as dst:
                shutil.copyfileobj(src, dst)

        # Extract TAR
        with tarfile.open(temp_tar_path, "r") as tar_ref:
            tar_ref.extractall(temp_dir)

        # Re-pack contents as ZIP
        with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
            for root, dirs, files in os.walk(temp_dir):
                for file in files:
                    full_path = os.path.join(root, file)
                    arcname = os.path.relpath(full_path, temp_dir)
                    zipf.write(full_path, arcname=arcname)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_targz_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_file, temp_zip_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_zip_path,
            media_type="application/zip",
            filename=input_file.filename.replace(".tar.gz", ".zip")
        )

    except Exception as e:
        cleanup_file(temp_targz_path)
        cleanup_file(temp_tar_path)
        cleanup_file(temp_zip_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/tar.gz-to-7z") # checked
async def convert_tar_gz_to_7z(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts TAR.GZ → 7Z by decompressing, extracting, and re-packing."""
    if not input_file.filename.lower().endswith(".tar.gz"):
        raise HTTPException(status_code=400, detail="Input file must be a .tar.gz file.")

    # Prepare temporary paths
    temp_targz_path = tempfile.NamedTemporaryFile(suffix=".tar.gz", delete=False).name
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="targz_extract_")
    temp_7z_path = tempfile.NamedTemporaryFile(suffix=".7z", delete=False).name

    try:
        # Save uploaded TAR.GZ
        with open(temp_targz_path, "wb") as f:
            f.write(await input_file.read())

        # Decompress GZ → TAR
        with gzip.open(temp_targz_path, "rb") as src:
            with open(temp_tar_path, "wb") as dst:
                shutil.copyfileobj(src, dst)

        # Extract TAR
        with tarfile.open(temp_tar_path, "r") as tar_ref:
            tar_ref.extractall(temp_dir)

        # Re-pack contents as 7Z
        with py7zr.SevenZipFile(temp_7z_path, 'w') as archive:
            archive.writeall(temp_dir, arcname='.') # arcname='.' ensures files are at the root

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_targz_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_file, temp_7z_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_7z_path,
            media_type="application/x-7z-compressed",
            filename=input_file.filename.replace(".tar.gz", ".7z")
        )

    except tarfile.ReadError:
        cleanup_file(temp_targz_path)
        cleanup_file(temp_tar_path)
        cleanup_file(temp_7z_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=400, detail="Input file is not a valid TAR archive.")
    except Exception as e:
        cleanup_file(temp_targz_path)
        cleanup_file(temp_tar_path)
        cleanup_file(temp_7z_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# ================= TAR.BZ2 =============== #
@router.post("/tar.bz2-to-zip") # checked
async def convert_tar_bz2_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts TAR.BZ2 → ZIP by decompressing, extracting, and re-packing."""
    if not input_file.filename.lower().endswith(".tar.bz2"):
        raise HTTPException(status_code=400, detail="Input file must be a .tar.bz2 file.")

    temp_tarbz2_path = tempfile.NamedTemporaryFile(suffix=".tar.bz2", delete=False).name
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="tarbz2_extract_")
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name

    try:
        # Save uploaded TAR.BZ2
        with open(temp_tarbz2_path, "wb") as f:
            f.write(await input_file.read())

        # Decompress BZ2 → TAR
        with bz2.open(temp_tarbz2_path, "rb") as src:
            with open(temp_tar_path, "wb") as dst:
                shutil.copyfileobj(src, dst)

        # Extract TAR
        with tarfile.open(temp_tar_path, "r") as tar_ref:
            tar_ref.extractall(temp_dir)

        # Re-pack contents as ZIP
        with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
            for root, dirs, files in os.walk(temp_dir):
                for file in files:
                    full_path = os.path.join(root, file)
                    arcname = os.path.relpath(full_path, temp_dir)
                    zipf.write(full_path, arcname=arcname)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_tarbz2_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_file, temp_zip_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_zip_path,
            media_type="application/zip",
            filename=input_file.filename.replace(".tar.bz2", ".zip")
        )

    except Exception as e:
        cleanup_file(temp_tarbz2_path)
        cleanup_file(temp_tar_path)
        cleanup_file(temp_zip_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/tar.bz2-to-tar.gz") # checked
async def convert_tar_bz2_to_tar_gz(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts TAR.BZ2 → TAR.GZ by decompressing and re-compressing."""
    if not input_file.filename.lower().endswith(".tar.bz2"):
        raise HTTPException(status_code=400, detail="Input file must be a .tar.bz2 file.")

    temp_tarbz2_path = tempfile.NamedTemporaryFile(suffix=".tar.bz2", delete=False).name
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_targz_path = tempfile.NamedTemporaryFile(suffix=".tar.gz", delete=False).name

    try:
        # Save uploaded TAR.BZ2
        with open(temp_tarbz2_path, "wb") as f:
            f.write(await input_file.read())

        # Decompress BZ2 → TAR
        with bz2.open(temp_tarbz2_path, "rb") as src:
            with open(temp_tar_path, "wb") as dst:
                shutil.copyfileobj(src, dst)

        # Compress TAR → TAR.GZ
        with open(temp_tar_path, "rb") as src:
            with gzip.open(temp_targz_path, "wb") as dst:
                shutil.copyfileobj(src, dst)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_tarbz2_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_file, temp_targz_path)

        return FileResponse(
            temp_targz_path,
            media_type="application/gzip",
            filename=input_file.filename.replace(".tar.bz2", ".tar.gz")
        )

    except Exception as e:
        cleanup_file(temp_tarbz2_path)
        cleanup_file(temp_tar_path)
        cleanup_file(temp_targz_path)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# ================= TAR.XZ =============== #
@router.post("/tar.xz-to-zip") # checked
async def convert_tar_xz_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts TAR.XZ → ZIP by decompressing, extracting, and re-packing."""
    if not input_file.filename.lower().endswith(".tar.xz"):
        raise HTTPException(status_code=400, detail="Input file must be a .tar.xz file.")

    temp_tarxz_path = tempfile.NamedTemporaryFile(suffix=".tar.xz", delete=False).name
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="tarxz_extract_")
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name

    try:
        # Save uploaded TAR.XZ
        with open(temp_tarxz_path, "wb") as f:
            f.write(await input_file.read())

        # Decompress XZ → TAR
        with lzma.open(temp_tarxz_path, "rb") as src:
            with open(temp_tar_path, "wb") as dst:
                shutil.copyfileobj(src, dst)

        # Extract TAR
        with tarfile.open(temp_tar_path, "r") as tar_ref:
            tar_ref.extractall(temp_dir)

        # Re-pack contents as ZIP
        with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
            for root, dirs, files in os.walk(temp_dir):
                for file in files:
                    full_path = os.path.join(root, file)
                    arcname = os.path.relpath(full_path, temp_dir)
                    zipf.write(full_path, arcname=arcname)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_tarxz_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_file, temp_zip_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_zip_path,
            media_type="application/zip",
            filename=input_file.filename.replace(".tar.xz", ".zip")
        )

    except Exception as e:
        cleanup_file(temp_tarxz_path)
        cleanup_file(temp_tar_path)
        cleanup_file(temp_zip_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/tar.xz-to-tar.gz") # checked
async def convert_tar_xz_to_tar_gz(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts TAR.XZ → TAR.GZ by decompressing and re-compressing."""
    if not input_file.filename.lower().endswith(".tar.xz"):
        raise HTTPException(status_code=400, detail="Input file must be a .tar.xz file.")

    temp_tarxz_path = tempfile.NamedTemporaryFile(suffix=".tar.xz", delete=False).name
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_targz_path = tempfile.NamedTemporaryFile(suffix=".tar.gz", delete=False).name

    try:
        # Save uploaded TAR.XZ
        with open(temp_tarxz_path, "wb") as f:
            f.write(await input_file.read())

        # Decompress XZ → TAR
        with lzma.open(temp_tarxz_path, "rb") as src:
            with open(temp_tar_path, "wb") as dst:
                shutil.copyfileobj(src, dst)

        # Compress TAR → TAR.GZ
        with open(temp_tar_path, "rb") as src:
            with gzip.open(temp_targz_path, "wb") as dst:
                shutil.copyfileobj(src, dst)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_tarxz_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_file, temp_targz_path)

        return FileResponse(
            temp_targz_path,
            media_type="application/gzip",
            filename=input_file.filename.replace(".tar.xz", ".tar.gz")
        )

    except Exception as e:
        cleanup_file(temp_tarxz_path)
        cleanup_file(temp_tar_path)
        cleanup_file(temp_targz_path)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# ================= GZ =============== #
@router.post("/gz-to-zip") # checked
async def convert_gz_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a .gz (single compressed file or .tar.gz) → .zip.
    Automatically detects if the GZ contains a TAR archive and extracts appropriately.
    """
    if not input_file.filename.lower().endswith(".gz"):
        raise HTTPException(status_code=400, detail="Input file must be a .gz file.")

    temp_gz_path = tempfile.NamedTemporaryFile(suffix=".gz", delete=False).name
    temp_extract_dir = tempfile.mkdtemp(prefix="gz_extract_")
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name

    try:
        # Save uploaded GZ file
        with open(temp_gz_path, "wb") as f:
            f.write(await input_file.read())

        # Attempt to detect and extract .tar.gz
        is_tar_gz = input_file.filename.lower().endswith(".tar.gz")

        if is_tar_gz:
            # Decompress → extract TAR
            with gzip.open(temp_gz_path, "rb") as gz_ref:
                with tempfile.NamedTemporaryFile(suffix=".tar", delete=False) as temp_tar:
                    shutil.copyfileobj(gz_ref, temp_tar)
                    temp_tar_path = temp_tar.name

            with tarfile.open(temp_tar_path, "r") as tar_ref:
                tar_ref.extractall(temp_extract_dir)

            # Convert extracted content → ZIP
            with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
                for root, dirs, files in os.walk(temp_extract_dir):
                    for file in files:
                        full_path = os.path.join(root, file)
                        arcname = os.path.relpath(full_path, temp_extract_dir)
                        zipf.write(full_path, arcname=arcname)

            # Schedule cleanup
            if background_tasks:
                background_tasks.add_task(cleanup_file, temp_tar_path)
                background_tasks.add_task(cleanup_dir, temp_extract_dir)
        else:
            # Simple .gz (single file compression)
            # Decompress to a single file inside temp_extract_dir
            decompressed_path = os.path.join(temp_extract_dir, os.path.splitext(os.path.basename(input_file.filename))[0])
            with gzip.open(temp_gz_path, "rb") as gz_ref:
                with open(decompressed_path, "wb") as out_f:
                    shutil.copyfileobj(gz_ref, out_f)

            # Create a ZIP with that single file
            with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
                zipf.write(decompressed_path, arcname=os.path.basename(decompressed_path))

            if background_tasks:
                background_tasks.add_task(cleanup_dir, temp_extract_dir)

        # Always cleanup main GZ and ZIP
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_gz_path)
            background_tasks.add_task(cleanup_file, temp_zip_path)

        return FileResponse(
            temp_zip_path,
            media_type="application/zip",
            filename=input_file.filename.replace(".gz", ".zip")
        )

    except Exception as e:
        cleanup_file(temp_gz_path)
        cleanup_file(temp_zip_path)
        cleanup_dir(temp_extract_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/gz-to-tar") # checked
async def convert_gz_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a .gz (single file or .tar.gz) → .tar.
    - If the GZ is actually a .tar.gz, this just decompresses it.
    - If it’s a simple GZ file, it wraps the decompressed file into a .tar.
    """
    if not input_file.filename.lower().endswith(".gz"):
        raise HTTPException(status_code=400, detail="Input file must be a .gz file.")

    temp_gz_path = tempfile.NamedTemporaryFile(suffix=".gz", delete=False).name
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="gz_extract_")

    try:
        # Save uploaded GZ file
        with open(temp_gz_path, "wb") as f:
            f.write(await input_file.read())

        is_tar_gz = input_file.filename.lower().endswith(".tar.gz")

        if is_tar_gz:
            # Just decompress TAR.GZ → TAR
            with gzip.open(temp_gz_path, "rb") as gz_ref:
                with open(temp_tar_path, "wb") as out_f:
                    shutil.copyfileobj(gz_ref, out_f)
        else:
            # Decompress simple GZ → TAR with single file inside
            decompressed_path = os.path.join(temp_dir, os.path.splitext(os.path.basename(input_file.filename))[0])
            with gzip.open(temp_gz_path, "rb") as gz_ref:
                with open(decompressed_path, "wb") as out_f:
                    shutil.copyfileobj(gz_ref, out_f)

            # Create TAR containing the single file
            with tarfile.open(temp_tar_path, "w") as tar_ref:
                tar_ref.add(decompressed_path, arcname=os.path.basename(decompressed_path))

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_gz_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_tar_path,
            media_type="application/x-tar",
            filename=input_file.filename.replace(".gz", ".tar")
        )

    except Exception as e:
        cleanup_file(temp_gz_path)
        cleanup_file(temp_tar_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
    
# ================= BZ2 =============== #
@router.post("/bz2-to-zip") # checked
async def convert_bz2_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a .bz2 (single file or .tar.bz2) → .zip.
    Automatically detects if the BZ2 contains a TAR archive and extracts appropriately.
    """
    if not input_file.filename.lower().endswith(".bz2"):
        raise HTTPException(status_code=400, detail="Input file must be a .bz2 file.")

    temp_bz2_path = tempfile.NamedTemporaryFile(suffix=".bz2", delete=False).name
    temp_extract_dir = tempfile.mkdtemp(prefix="bz2_extract_")
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name
    temp_tar_path = None # To store intermediate tar path
    
    output_filename = "output.zip"

    try:
        # Save uploaded BZ2 file
        with open(temp_bz2_path, "wb") as f:
            f.write(await input_file.read())

        is_tar_bz2 = input_file.filename.lower().endswith(".tar.bz2")

        if is_tar_bz2:
            # Decompress → extract TAR
            with bz2.open(temp_bz2_path, "rb") as bz2_ref:
                with tempfile.NamedTemporaryFile(suffix=".tar", delete=False) as temp_tar:
                    shutil.copyfileobj(bz2_ref, temp_tar)
                    temp_tar_path = temp_tar.name

            with tarfile.open(temp_tar_path, "r") as tar_ref:
                tar_ref.extractall(temp_extract_dir)

            # Convert extracted content → ZIP
            with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
                for root, dirs, files in os.walk(temp_extract_dir):
                    for file in files:
                        full_path = os.path.join(root, file)
                        arcname = os.path.relpath(full_path, temp_extract_dir)
                        zipf.write(full_path, arcname=arcname)
            
            output_filename = input_file.filename.replace(".tar.bz2", ".zip")

        else:
            # Simple .bz2 (single file compression)
            decompressed_name = os.path.splitext(os.path.basename(input_file.filename))[0]
            if not decompressed_name: decompressed_name = "file"
            decompressed_path = os.path.join(temp_extract_dir, decompressed_name)
            
            with bz2.open(temp_bz2_path, "rb") as bz2_ref:
                with open(decompressed_path, "wb") as out_f:
                    shutil.copyfileobj(bz2_ref, out_f)

            # Create a ZIP with that single file
            with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
                zipf.write(decompressed_path, arcname=os.path.basename(decompressed_path))
            
            output_filename = input_file.filename.replace(".bz2", ".zip")
            if not output_filename.endswith(".zip"):
                output_filename = os.path.splitext(input_file.filename)[0] + ".zip"

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_bz2_path)
            background_tasks.add_task(cleanup_file, temp_zip_path)
            if temp_tar_path:
                background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_dir, temp_extract_dir)

        return FileResponse(
            temp_zip_path,
            media_type="application/zip",
            filename=output_filename
        )

    except Exception as e:
        cleanup_file(temp_bz2_path)
        cleanup_file(temp_zip_path)
        if temp_tar_path:
            cleanup_file(temp_tar_path)
        cleanup_dir(temp_extract_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/bz2-to-tar") # checked
async def convert_bz2_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a .bz2 (single file or .tar.bz2) → .tar.
    - If the BZ2 is actually a .tar.bz2, this just decompresses it.
    - If it is a simple BZ2 file, it wraps the decompressed file into a .tar.
    """
    if not input_file.filename.lower().endswith(".bz2"):
        raise HTTPException(status_code=400, detail="Input file must be a .bz2 file.")

    temp_bz2_path = tempfile.NamedTemporaryFile(suffix=".bz2", delete=False).name
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="bz2_extract_")
    
    output_filename = "output.tar"

    try:
        # Save uploaded BZ2 file
        with open(temp_bz2_path, "wb") as f:
            f.write(await input_file.read())

        is_tar_bz2 = input_file.filename.lower().endswith(".tar.bz2")

        if is_tar_bz2:
            # Just decompress TAR.BZ2 → TAR
            with bz2.open(temp_bz2_path, "rb") as bz2_ref:
                with open(temp_tar_path, "wb") as out_f:
                    shutil.copyfileobj(bz2_ref, out_f)
            output_filename = input_file.filename.replace(".tar.bz2", ".tar")
        else:
            # Decompress simple BZ2 → TAR with single file inside
            decompressed_name = os.path.splitext(os.path.basename(input_file.filename))[0]
            if not decompressed_name: decompressed_name = "file"
            decompressed_path = os.path.join(temp_dir, decompressed_name)
            
            with bz2.open(temp_bz2_path, "rb") as bz2_ref:
                with open(decompressed_path, "wb") as out_f:
                    shutil.copyfileobj(bz2_ref, out_f)

            # Create TAR containing the single file
            with tarfile.open(temp_tar_path, "w") as tar_ref:
                tar_ref.add(decompressed_path, arcname=os.path.basename(decompressed_path))
            
            output_filename = input_file.filename.replace(".bz2", ".tar")
            if not output_filename.endswith(".tar"):
                output_filename = os.path.splitext(input_file.filename)[0] + ".tar"

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_bz2_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_tar_path,
            media_type="application/x-tar",
            filename=output_filename
        )

    except Exception as e:
        cleanup_file(temp_bz2_path)
        cleanup_file(temp_tar_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# ================= XZ =============== #
@router.post("/xz-to-zip") # checked
async def convert_xz_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a .xz (single file or .tar.xz) → .zip.
    Automatically detects if the XZ contains a TAR archive and extracts appropriately.
    """
    if not input_file.filename.lower().endswith(".xz"):
        raise HTTPException(status_code=400, detail="Input file must be a .xz file.")

    temp_xz_path = tempfile.NamedTemporaryFile(suffix=".xz", delete=False).name
    temp_extract_dir = tempfile.mkdtemp(prefix="xz_extract_")
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name
    temp_tar_path = None # To store intermediate tar path
    
    output_filename = "output.zip"

    try:
        # Save uploaded XZ file
        with open(temp_xz_path, "wb") as f:
            f.write(await input_file.read())

        is_tar_xz = input_file.filename.lower().endswith(".tar.xz")

        if is_tar_xz:
            # Decompress → extract TAR
            with lzma.open(temp_xz_path, "rb") as xz_ref:
                with tempfile.NamedTemporaryFile(suffix=".tar", delete=False) as temp_tar:
                    shutil.copyfileobj(xz_ref, temp_tar)
                    temp_tar_path = temp_tar.name

            with tarfile.open(temp_tar_path, "r") as tar_ref:
                tar_ref.extractall(temp_extract_dir)

            # Convert extracted content → ZIP
            with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
                for root, dirs, files in os.walk(temp_extract_dir):
                    for file in files:
                        full_path = os.path.join(root, file)
                        arcname = os.path.relpath(full_path, temp_extract_dir)
                        zipf.write(full_path, arcname=arcname)
            
            output_filename = input_file.filename.replace(".tar.xz", ".zip")

        else:
            # Simple .xz (single file compression)
            decompressed_name = os.path.splitext(os.path.basename(input_file.filename))[0]
            if not decompressed_name: decompressed_name = "file"
            decompressed_path = os.path.join(temp_extract_dir, decompressed_name)
            
            with lzma.open(temp_xz_path, "rb") as xz_ref:
                with open(decompressed_path, "wb") as out_f:
                    shutil.copyfileobj(xz_ref, out_f)

            # Create a ZIP with that single file
            with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
                zipf.write(decompressed_path, arcname=os.path.basename(decompressed_path))
            
            output_filename = input_file.filename.replace(".xz", ".zip")
            if not output_filename.endswith(".zip"):
                output_filename = os.path.splitext(input_file.filename)[0] + ".zip"


        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_xz_path)
            background_tasks.add_task(cleanup_file, temp_zip_path)
            if temp_tar_path:
                background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_dir, temp_extract_dir)

        return FileResponse(
            temp_zip_path,
            media_type="application/zip",
            filename=output_filename
        )

    except Exception as e:
        cleanup_file(temp_xz_path)
        cleanup_file(temp_zip_path)
        if temp_tar_path:
            cleanup_file(temp_tar_path)
        cleanup_dir(temp_extract_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/xz-to-tar") # checked
async def convert_xz_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a .xz (single file or .tar.xz) → .tar.
    - If the XZ is actually a .tar.xz, this just decompresses it.
    - If it’s a simple XZ file, it wraps the decompressed file into a .tar.
    """
    if not input_file.filename.lower().endswith(".xz"):
        raise HTTPException(status_code=400, detail="Input file must be a .xz file.")

    temp_xz_path = tempfile.NamedTemporaryFile(suffix=".xz", delete=False).name
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="xz_extract_")
    
    output_filename = "output.tar"

    try:
        # Save uploaded XZ file
        with open(temp_xz_path, "wb") as f:
            f.write(await input_file.read())

        is_tar_xz = input_file.filename.lower().endswith(".tar.xz")

        if is_tar_xz:
            # Just decompress TAR.XZ → TAR
            with lzma.open(temp_xz_path, "rb") as xz_ref:
                with open(temp_tar_path, "wb") as out_f:
                    shutil.copyfileobj(xz_ref, out_f)
            output_filename = input_file.filename.replace(".tar.xz", ".tar")
        else:
            # Decompress simple XZ → TAR with single file inside
            decompressed_name = os.path.splitext(os.path.basename(input_file.filename))[0]
            if not decompressed_name: decompressed_name = "file"
            decompressed_path = os.path.join(temp_dir, decompressed_name)
            
            with lzma.open(temp_xz_path, "rb") as xz_ref:
                with open(decompressed_path, "wb") as out_f:
                    shutil.copyfileobj(xz_ref, out_f)

            # Create TAR containing the single file
            with tarfile.open(temp_tar_path, "w") as tar_ref:
                tar_ref.add(decompressed_path, arcname=os.path.basename(decompressed_path))
            
            output_filename = input_file.filename.replace(".xz", ".tar")
            if not output_filename.endswith(".tar"):
                output_filename = os.path.splitext(input_file.filename)[0] + ".tar"

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_xz_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_tar_path,
            media_type="application/x-tar",
            filename=output_filename
        )

    except Exception as e:
        cleanup_file(temp_xz_path)
        cleanup_file(temp_tar_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# ================= 7Z =============== #
@router.post("/7z-to-zip") # checked
async def convert_7z_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts 7Z → ZIP by extracting and re-packing the contents."""
    if not input_file.filename.lower().endswith(".7z"):
        raise HTTPException(status_code=400, detail="Input file must be a .7z file.")

    # Prepare temporary paths
    temp_7z_path = tempfile.NamedTemporaryFile(suffix=".7z", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="7z_extract_")
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name

    try:
        # Save uploaded 7Z
        with open(temp_7z_path, "wb") as f:
            f.write(await input_file.read())

        # Extract 7Z
        with py7zr.SevenZipFile(temp_7z_path, "r") as z:
            z.extractall(path=temp_dir)

        # Re-pack contents as ZIP
        with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
            for root, dirs, files in os.walk(temp_dir):
                for file in files:
                    full_path = os.path.join(root, file)
                    arcname = os.path.relpath(full_path, temp_dir)
                    zipf.write(full_path, arcname=arcname)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_7z_path)
            background_tasks.add_task(cleanup_file, temp_zip_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_zip_path,
            media_type="application/zip",
            filename=input_file.filename.replace(".7z", ".zip")
        )

    except py7zr.exceptions.Bad7zFile:
        cleanup_file(temp_7z_path)
        cleanup_file(temp_zip_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=400, detail="Input file is not a valid 7z archive or is corrupted.")
    except Exception as e:
        cleanup_file(temp_7z_path)
        cleanup_file(temp_zip_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/7z-to-tar") # checked
async def convert_7z_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts 7Z → TAR by extracting and re-packing the contents."""
    if not input_file.filename.lower().endswith(".7z"):
        raise HTTPException(status_code=400, detail="Input file must be a .7z file.")

    # Prepare temporary paths
    temp_7z_path = tempfile.NamedTemporaryFile(suffix=".7z", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="7z_extract_")
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name

    try:
        # Save uploaded 7Z
        with open(temp_7z_path, "wb") as f:
            f.write(await input_file.read())

        # Extract 7Z
        with py7zr.SevenZipFile(temp_7z_path, "r") as z:
            z.extractall(path=temp_dir)

        # Re-pack contents as TAR
        with tarfile.open(temp_tar_path, "w") as tar:
            tar.add(temp_dir, arcname=".") # Add all files from temp_dir

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_7z_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_tar_path,
            media_type="application/x-tar",
            filename=input_file.filename.replace(".7z", ".tar")
        )

    except py7zr.exceptions.Bad7zFile:
        cleanup_file(temp_7z_path)
        cleanup_file(temp_tar_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=400, detail="Input file is not a valid 7z archive or is corrupted.")
    except Exception as e:
        cleanup_file(temp_7z_path)
        cleanup_file(temp_tar_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# ================= RAR =============== #
@router.post("/rar-to-zip") # checked
async def convert_rar_to_zip(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts RAR → ZIP by extracting and re-packing the contents."""
    if not input_file.filename.lower().endswith(".rar"):
        raise HTTPException(status_code=400, detail="Input file must be a .rar file.")

    # Prepare temporary paths
    temp_rar_path = tempfile.NamedTemporaryFile(suffix=".rar", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="rar_extract_")
    temp_zip_path = tempfile.NamedTemporaryFile(suffix=".zip", delete=False).name

    try:
        # Save uploaded RAR
        with open(temp_rar_path, "wb") as f:
            f.write(await input_file.read())

        # Extract RAR
        with rarfile.RarFile(temp_rar_path, "r") as rf:
            rf.extractall(path=temp_dir)

        # Re-pack contents as ZIP
        with zipfile.ZipFile(temp_zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
            for root, dirs, files in os.walk(temp_dir):
                for file in files:
                    full_path = os.path.join(root, file)
                    arcname = os.path.relpath(full_path, temp_dir)
                    zipf.write(full_path, arcname=arcname)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_rar_path)
            background_tasks.add_task(cleanup_file, temp_zip_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_zip_path,
            media_type="application/zip",
            filename=input_file.filename.replace(".rar", ".zip")
        )

    except rarfile.RarCannotExec as e:
        cleanup_file(temp_rar_path)
        cleanup_file(temp_zip_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=501, detail=f"RAR conversion failed {e}. The 'unrar' executable was not found in the system PATH.")
    except rarfile.BadRarFile:
        cleanup_file(temp_rar_path)
        cleanup_file(temp_zip_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=400, detail="Input file is not a valid RAR archive.")
    except Exception as e:
        cleanup_file(temp_rar_path)
        cleanup_file(temp_zip_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/rar-to-tar") # checked
async def convert_rar_to_tar(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts RAR → TAR by extracting and re-packing the contents."""
    if not input_file.filename.lower().endswith(".rar"):
        raise HTTPException(status_code=400, detail="Input file must be a .rar file.")

    # Prepare temporary paths
    temp_rar_path = tempfile.NamedTemporaryFile(suffix=".rar", delete=False).name
    temp_dir = tempfile.mkdtemp(prefix="rar_extract_")
    temp_tar_path = tempfile.NamedTemporaryFile(suffix=".tar", delete=False).name

    try:
        # Save uploaded RAR
        with open(temp_rar_path, "wb") as f:
            f.write(await input_file.read())

        # Extract RAR
        with rarfile.RarFile(temp_rar_path, "r") as rf:
            rf.extractall(path=temp_dir)

        # Re-pack contents as TAR
        with tarfile.open(temp_tar_path, "w") as tar:
            tar.add(temp_dir, arcname=".") # Add all files from temp_dir

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_rar_path)
            background_tasks.add_task(cleanup_file, temp_tar_path)
            background_tasks.add_task(cleanup_dir, temp_dir)

        return FileResponse(
            temp_tar_path,
            media_type="application/x-tar",
            filename=input_file.filename.replace(".rar", ".tar")
        )

    except rarfile.RarCannotExec as e:
        cleanup_file(temp_rar_path)
        cleanup_file(temp_tar_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=501, detail=f"RAR conversion failed {e}. The 'unrar' executable was not found in the system PATH.")
    except rarfile.BadRarFile:
        cleanup_file(temp_rar_path)
        cleanup_file(temp_tar_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=400, detail="Input file is not a valid RAR archive.")
    except Exception as e:
        cleanup_file(temp_rar_path)
        cleanup_file(temp_tar_path)
        cleanup_dir(temp_dir)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
