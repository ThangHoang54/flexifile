from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
from support import cleanup_file
import os
import tempfile
import zipfile
import tarfile
import gzip
import shutil

router = APIRouter()

# ================= ZIP =============== #
@router.post("/zip-to-tar") # checked
async def convert_zip_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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
            background_tasks.add_task(shutil.rmtree, temp_dir, ignore_errors=True)

        return FileResponse(
            temp_tar_path,
            media_type="application/x-tar",
            filename=input_file.filename.replace(".zip", ".tar")
        )

    except Exception as e:
        cleanup_file(temp_zip_path)
        cleanup_file(temp_tar_path)
        shutil.rmtree(temp_dir, ignore_errors=True)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/zip-to-gz") # checked
async def convert_zip_to_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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

@router.post("/zip-to-tar.gz")
async def convert_zip_to_tar_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

@router.post("/zip-to-7z") 
async def convert_zip_to_7z(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    pass

# ================= TAR =============== #
@router.post("/tar-to-zip") # checked
async def convert_tar_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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
            background_tasks.add_task(shutil.rmtree, temp_dir, ignore_errors=True)

        return FileResponse(
            temp_zip_path,
            media_type="application/zip",
            filename=input_file.filename.replace(".tar", ".zip")
        )

    except Exception as e:
        cleanup_file(temp_tar_path)
        cleanup_file(temp_zip_path)
        shutil.rmtree(temp_dir, ignore_errors=True)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/tar-to-gz") # checked
async def convert_tar_to_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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

@router.post("/tar-to-7z") 
async def convert_tar_to_7z(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

# ================= TAR.GZ =============== #
@router.post("/tar.gz-to-zip") 
async def convert_tar_gz_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

@router.post("/tar.gz-to-7z") 
async def convert_tar_gz_to_7z(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

# ================= TAR.BZ2 =============== #
@router.post("/tar.bz2-to-zip") 
async def convert_tar_bz2_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

@router.post("/tar.bz2-to-tar.gz") 
async def convert_tar_bz2_to_tar_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

# ================= TAR.XZ =============== #
@router.post("/tar.xz-to-zip") 
async def convert_tar_xz_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

@router.post("/tar.xz-to-tar.gz") 
async def convert_tar_xz_to_tar_gz(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

# ================= GZ =============== #
@router.post("/gz-to-zip") # checked
async def convert_gz_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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
                background_tasks.add_task(shutil.rmtree, temp_extract_dir, ignore_errors=True)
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
                background_tasks.add_task(shutil.rmtree, temp_extract_dir, ignore_errors=True)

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
        shutil.rmtree(temp_extract_dir, ignore_errors=True)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/gz-to-tar") # checked
async def convert_gz_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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
            background_tasks.add_task(shutil.rmtree, temp_dir, ignore_errors=True)

        return FileResponse(
            temp_tar_path,
            media_type="application/x-tar",
            filename=input_file.filename.replace(".gz", ".tar")
        )

    except Exception as e:
        cleanup_file(temp_gz_path)
        cleanup_file(temp_tar_path)
        shutil.rmtree(temp_dir, ignore_errors=True)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
    
# ================= BZ2 =============== #
@router.post("/bz2-to-zip") 
async def convert_bz2_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

@router.post("/bz2-to-tar") 
async def convert_bz2_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

# ================= XZ =============== #
@router.post("/xz-to-zip") 
async def convert_xz_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

@router.post("/xz-to-tar") 
async def convert_xz_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

# ================= 7Z =============== #
@router.post("/7z-to-zip") 
async def convert_7z_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

@router.post("/7z-to-tar") 
async def convert_7z_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

# ================= RAR =============== #
@router.post("/rar-to-zip") 
async def convert_rar_to_zip(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass

@router.post("/rar-to-tar") 
async def convert_rar_to_tar(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    pass
