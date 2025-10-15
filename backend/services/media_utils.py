from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
from support import cleanup_media_file
import tempfile, traceback, os
import ffmpeg

router = APIRouter()

@router.post("/check-audio")
async def check_audio(input_file: UploadFile = File(...)):
    """Check if uploaded media file contains an audio track."""
    try:
        suffix = os.path.splitext(input_file.filename)[1].lower()
        if suffix not in [".mp4", ".avi"]:
            return {"has_audio": False, "detail": "Unsupported format"}

        with tempfile.NamedTemporaryFile(suffix=suffix, delete=False) as tmp:
            tmp.write(await input_file.read())
            tmp_path = tmp.name

        probe = ffmpeg.probe(tmp_path)
        has_audio = any(s.get("codec_type") == "audio" for s in probe.get("streams", []))

        os.remove(tmp_path)
        return {"has_audio": has_audio}

    except Exception as e:
        return {"has_audio": False, "error": str(e)}

# ================= AVI =============== #
@router.post("/avi-to-mp4") # Checked
async def convert_avi_to_mp4(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts AVI → MP4 using FFmpeg."""

    if not input_file.filename.lower().endswith(".avi"):
        raise HTTPException(status_code=400, detail="Input file must be a .avi file.")

    temp_avi = tempfile.NamedTemporaryFile(suffix=".avi", delete=False)
    temp_mp4 = tempfile.NamedTemporaryFile(suffix=".mp4", delete=False)
    try:
        content = await input_file.read()
        temp_avi.write(content)
        temp_avi.close()
        
        ffmpeg.input(temp_avi.name).output(temp_mp4.name, vcodec="libx264", crf=18, preset="slow", acodec="aac", audio_bitrate="192k", moveflags="+faststart").run(overwrite_output=True, capture_stdout=True, capture_stderr=True)

        if background_tasks:
            background_tasks.add_task(cleanup_media_file, temp_avi.name)
            background_tasks.add_task(cleanup_media_file, temp_mp4.name)
            
        return FileResponse(
            temp_mp4.name,
            media_type="video/mp4",
            filename=input_file.filename.replace(".avi", ".mp4")
        )

    except Exception as e:
        traceback.print_exc()
        try:
            cleanup_media_file(temp_avi.name)
            cleanup_media_file(temp_mp4.name)
        except Exception as ce:
            pass
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/avi-to-mp3") # Checked
async def convert_avi_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Extracts audio from AVI → MP3."""

    if not input_file.filename.lower().endswith(".avi"):
        raise HTTPException(status_code=400, detail="Input file must be a .avi file.")

    temp_avi = tempfile.NamedTemporaryFile(suffix=".avi", delete=False)
    temp_mp3 = tempfile.NamedTemporaryFile(suffix=".mp3", delete=False)
    try:
        content = await input_file.read()
        temp_avi.write(content)
        temp_avi.close()

        # Probe metadata
        probe = ffmpeg.probe(temp_avi.name)
        has_audio = any(stream.get("codec_type") == "audio" for stream in probe.get("streams", []))
        if not has_audio:
            print("No audio stream found in AVI file")
            cleanup_media_file(temp_avi.name)
            cleanup_media_file(temp_mp3.name)
            raise HTTPException(
                status_code=400,
                detail="This MP4 file contains no audio track to extract."
            )

        ffmpeg.input(temp_avi.name).output(temp_mp3.name, vn=None, acodec="mp3").run(overwrite_output=True)

        if background_tasks:
            background_tasks.add_task(cleanup_media_file, temp_avi.name)
            background_tasks.add_task(cleanup_media_file, temp_mp3.name)
           
        return FileResponse(
            temp_mp3.name,
            media_type="audio/mpeg",
            filename=input_file.filename.replace(".avi", ".mp3")
        )

    except Exception as e:
        traceback.print_exc()
        try:
            cleanup_media_file(temp_avi.name)
            cleanup_media_file(temp_mp3.name)
        except Exception as ce:
            pass
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# ================= MP4 =============== #
@router.post("/mp4-to-avi") # Checked
async def convert_mp4_to_avi(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Converts MP4 → AVI."""

    if not input_file.filename.lower().endswith(".mp4"):
        raise HTTPException(status_code=400, detail="Input file must be a .mp4 file.")

    temp_mp4 = tempfile.NamedTemporaryFile(suffix=".mp4", delete=False)
    temp_avi = tempfile.NamedTemporaryFile(suffix=".avi", delete=False)
    try:
        content = await input_file.read()
        temp_mp4.write(content)
        temp_mp4.close()
        
        ffmpeg.input(temp_mp4.name).output(temp_avi.name, vcodec="libx264", crf=18, preset="slow", acodec="aac", audio_bitrate="192k", movflags="+faststart").run(overwrite_output=True, capture_stdout=True, capture_stderr=True)
        
        if background_tasks:
            background_tasks.add_task(cleanup_media_file, temp_mp4.name)
            background_tasks.add_task(cleanup_media_file, temp_avi.name)

        return FileResponse(
            temp_avi.name,
            media_type="video/x-msvideo",
            filename=input_file.filename.replace(".mp4", ".avi")
        )

    except Exception as e:
        traceback.print_exc()
        try:
            cleanup_media_file(temp_avi.name)
            cleanup_media_file(temp_mp4.name)
        except Exception as ce:
            pass
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/mp4-to-mp3") # Checked
async def convert_mp4_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """Extracts audio from MP4 → MP3."""

    if not input_file.filename.lower().endswith(".mp4"):
        raise HTTPException(status_code=400, detail="Input file must be a .mp4 file.")

    temp_mp4 = tempfile.NamedTemporaryFile(suffix=".mp4", delete=False)
    temp_mp3 = tempfile.NamedTemporaryFile(suffix=".mp3", delete=False)
    try:
        content = await input_file.read()
        temp_mp4.write(content)
        temp_mp4.close()

        # ✅ Probe metadata
        probe = ffmpeg.probe(temp_mp4.name)
        has_audio = any(stream.get("codec_type") == "audio" for stream in probe.get("streams", []))
        if not has_audio:
            print("No audio stream found in MP4 file")
            cleanup_media_file(temp_mp4.name)
            cleanup_media_file(temp_mp3.name)
            raise HTTPException(
                status_code=400,
                detail="This MP4 file contains no audio track to extract."
            )
        
        ffmpeg.input(temp_mp4.name).output(temp_mp3.name, vn=None, acodec="mp3").run(overwrite_output=True)

        if background_tasks:
            background_tasks.add_task(cleanup_media_file, temp_mp4.name)
            background_tasks.add_task(cleanup_media_file, temp_mp3.name)
           
        return FileResponse(
            temp_mp3.name,
            media_type="audio/mpeg",
            filename=input_file.filename.replace(".mp4", ".mp3")
        )

    except Exception as e:
        traceback.print_exc()
        try:
            cleanup_media_file(temp_mp3.name)
            cleanup_media_file(temp_mp4.name)
        except Exception as ce:
           pass
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
