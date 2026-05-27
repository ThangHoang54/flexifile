from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
from app.services.legacy import cleanup_media_file, run_ffmpeg_conversion, run_ffmpeg_extraction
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

# ================= MP3 =============== #
@router.post("/mp3-to-wav") # checked
async def convert_mp3_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mp3", ".wav", "audio/wav",
        {'acodec': 'pcm_s16le'} # pcm_s16le is standard WAV
    )

@router.post("/mp3-to-ogg") # checked
async def convert_mp3_to_ogg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mp3", ".ogg", "audio/ogg",
        {'acodec': 'libvorbis', 'audio_bitrate': '192k'}
    )

@router.post("/mp3-to-flac") # checked
async def convert_mp3_to_flac(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mp3", ".flac", "audio/flac",
        {'acodec': 'flac'}
    )

@router.post("/mp3-to-aac") # checked
async def convert_mp3_to_aac(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mp3", ".aac", "audio/aac",
        {'acodec': 'aac', 'audio_bitrate': '192k'}
    )

@router.post("/mp3-to-m4c")  # checked
async def convert_mp3_to_m4c(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    .m4c is not a real format, so we encode to .m4a (AAC) under the hood
    and rename the output to .m4c for consistency.
    """
    import tempfile, os
    import ffmpeg
    from app.services.legacy.common_def import cleanup_media_file
    from fastapi.responses import FileResponse

    temp_input = tempfile.NamedTemporaryFile(suffix=".mp3", delete=False)
    temp_output = tempfile.NamedTemporaryFile(suffix=".m4a", delete=False)
    try:
        content = await input_file.read()
        temp_input.write(content)
        temp_input.close()

        (
            ffmpeg
            .input(temp_input.name)
            .output(temp_output.name, acodec="aac", audio_bitrate="128k")
            .overwrite_output()
            .run(capture_stdout=True, capture_stderr=True)
        )

        background_tasks.add_task(cleanup_media_file, temp_input.name)
        background_tasks.add_task(cleanup_media_file, temp_output.name)

        # Rename the output to .m4c if you want users to see that extension
        display_name = input_file.filename.rsplit('.', 1)[0] + ".m4c"

        return FileResponse(
            temp_output.name,
            media_type="audio/x-m4a",
            filename=display_name
        )
    except ffmpeg.Error as e:
        err = e.stderr.decode() if e.stderr else str(e)
        raise HTTPException(status_code=500, detail=f"FFmpeg failed: {err}")
    finally:
        background_tasks.add_task(cleanup_media_file, temp_input.name)
        background_tasks.add_task(cleanup_media_file, temp_output.name)
   

# ================= WAV =============== #
@router.post("/wav-to-mp3") # checked
async def convert_wav_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".wav", ".mp3", "audio/mpeg",
        {'acodec': 'libmp3lame', 'audio_bitrate': '192k'}
    )

@router.post("/wav-to-ogg") # checked
async def convert_wav_to_ogg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".wav", ".ogg", "audio/ogg",
        {'acodec': 'libvorbis', 'audio_bitrate': '192k'}
    )

@router.post("/wav-to-flac") # checked
async def convert_wav_to_flac(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".wav", ".flac", "audio/flac",
        {'acodec': 'flac'} # WAV to FLAC is lossless
    )

@router.post("/wav-to-aac") # checked
async def convert_wav_to_aac(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".wav", ".aac", "audio/aac",
        {'acodec': 'aac', 'audio_bitrate': '192k'}
    )

# ================= FLAC =============== #
@router.post("/flac-to-mp3") # checked
async def convert_flac_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".flac", ".mp3", "audio/mpeg",
        {'acodec': 'libmp3lame', 'audio_bitrate': '320k'} # High quality from lossless
    )

@router.post("/flac-to-wav") # checked
async def convert_flac_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".flac", ".wav", "audio/wav",
        {'acodec': 'pcm_s16le'}
    )

@router.post("/flac-to-ogg") # checked
async def convert_flac_to_ogg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".flac", ".ogg", "audio/ogg",
        {'acodec': 'libvorbis', 'audio_bitrate': '256k'}
    )

# ================= OGG =============== #
@router.post("/ogg-to-mp3") # checked
async def convert_ogg_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".ogg", ".mp3", "audio/mpeg",
        {'acodec': 'libmp3lame', 'audio_bitrate': '192k'}
    )

@router.post("/ogg-to-wav") # checked
async def convert_ogg_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".ogg", ".wav", "audio/wav",
        {'acodec': 'pcm_s16le'}
    )

# ================= AAC =============== #
@router.post("/aac-to-mp3") # checked
async def convert_aac_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".aac", ".mp3", "audio/mpeg",
        {'acodec': 'libmp3lame', 'audio_bitrate': '192k'}
    )

@router.post("/aac-to-wav") # checked
async def convert_aac_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    # We check for .aac despite the route typo
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".aac", ".wav", "audio/wav",
        {'acodec': 'pcm_s16le'}
    )

# ================= M4C =============== #
@router.post("/m4c-to-mp3") # checked
async def convert_m4c_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".m4c", ".mp3", "audio/mpeg",
        {'acodec': 'libmp3lame', 'audio_bitrate': '192k'}
    )

@router.post("/m4c-to-wav") # checked
async def convert_m4c_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".m4c", ".wav", "audio/wav",
        {'acodec': 'pcm_s16le'}
    )

# ================= OPUS =============== #
@router.post("/opus-to-mp3") # checked
async def convert_opus_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".opus", ".mp3", "audio/mpeg",
        {'acodec': 'libmp3lame', 'audio_bitrate': '192k'}
    )

@router.post("/opus-to-wav") # checked
async def convert_opus_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".opus", ".wav", "audio/wav",
        {'acodec': 'pcm_s16le'}
    )

@router.post("/opus-to-ogg") # checked
async def convert_opus_to_ogg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".opus", ".ogg", "audio/ogg",
        {'acodec': 'libvorbis', 'audio_bitrate': '192k'}
    )

# ================= WMA =============== #
@router.post("/wma-to-mp3") # checked
async def convert_wma_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".wma", ".mp3", "audio/mpeg",
        {'acodec': 'libmp3lame', 'audio_bitrate': '192k'}
    )

@router.post("/wma-to-wav") # checked
async def convert_wma_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".wma", ".wav", "audio/wav",
        {'acodec': 'pcm_s16le'}
    )

# ================= AIFF =============== #
@router.post("/aiff-to-mp3") # checked
async def convert_aiff_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".aiff", ".mp3", "audio/mpeg",
        {'acodec': 'libmp3lame', 'audio_bitrate': '192k'}
    )

@router.post("/aiff-to-wav") # checked
async def convert_aiff_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".aiff", ".wav", "audio/wav",
        {'acodec': 'pcm_s16le'}
    )

# ================= WV =============== #
@router.post("/wv-to-flac") # checked
async def convert_wv_to_flac(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".wv", ".flac", "audio/flac",
        {'acodec': 'flac'}
    )

@router.post("/wv-to-wav") # checked
async def convert_wv_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".wv", ".wav", "audio/wav",
        {'acodec': 'pcm_s16le'}
    )

# ================= MP4 =============== #
@router.post("/mp4-to-avi") # checked
async def convert_mp4_to_avi(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts MP4 → AVI."""
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mp4", ".avi", "video/x-msvideo",
        {
            'vcodec': 'libx264',
            'crf': 18,
            'preset': 'slow',
            'acodec': 'aac',
            'audio_bitrate': '192k',
            'movflags': '+faststart'
        }
    )

@router.post("/mp4-to-mp3") # checked
async def convert_mp4_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Extracts audio from MP4 → MP3."""
    return await run_ffmpeg_extraction(
        background_tasks, input_file, ".mp4", ".mp3", "audio/mpeg",
        output_acodec='libmp3lame' # Use libmp3lame for better quality
    )

@router.post("/mp4-to-wav") # checked
async def convert_mp4_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_extraction(
        background_tasks, input_file, ".mp4", ".wav", "audio/wav",
        output_acodec='pcm_s16le'
    )

@router.post("/mp4-to-mov") # checked
async def convert_mp4_to_mov(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mp4", ".mov", "video/quicktime",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'}
    )

@router.post("/mp4-to-mkv") # checked
async def convert_mp4_to_mkv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mp4", ".mkv", "video/x-matroska",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'}
    )

@router.post("/mp4-to-webm") # checked
async def convert_mp4_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mp4", ".webm", "video/webm",
        {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'} # Modern, high-quality codecs
    )

@router.post("/mp4-to-gif") # checked
async def convert_mp4_to_gif(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts MP4 -> GIF with high quality palette generation"""
    if not input_file.filename.lower().endswith(".mp4"):
        raise HTTPException(status_code=400, detail="Input file must be a .mp4 file.")

    temp_mp4 = tempfile.NamedTemporaryFile(suffix=".mp4", delete=False)
    temp_gif = tempfile.NamedTemporaryFile(suffix=".gif", delete=False)
    
    try:
        content = await input_file.read()
        temp_mp4.write(content)
        temp_mp4.close()

        # High-quality GIF conversion with palettegen/paletteuse
        # 1. Apply common filters
        input_stream = ffmpeg.input(temp_mp4.name)
        processed_stream = input_stream.filter('fps', fps=10, round='up').filter('scale', 320, -1, flags='lanczos')
        
        # 2. Split the stream
        split_streams = processed_stream.filter_multi_output('split')
        stream_s0 = split_streams[0]
        stream_s1 = split_streams[1]

        # 3. Generate palette
        palette = stream_s0.filter('palettegen')
        
        # 4. Use palette
        final_stream = ffmpeg.filter([stream_s1, palette], 'paletteuse')
        
        # 5. Run
        final_stream.output(temp_gif.name, loop=0).run(overwrite_output=True, capture_stdout=True, capture_stderr=True)

        background_tasks.add_task(cleanup_media_file, temp_mp4.name)
        background_tasks.add_task(cleanup_media_file, temp_gif.name)
           
        return FileResponse(
            temp_gif.name,
            media_type="image/gif",
            filename=input_file.filename.replace(".mp4", ".gif")
        )
        
    except ffmpeg.Error as e:
        traceback.print_exc()
        cleanup_media_file(temp_mp4.name)
        cleanup_media_file(temp_gif.name)
        error_detail = e.stderr.decode('utf-8') if e.stderr else str(e)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {error_detail}")
    
    except Exception as e:
        traceback.print_exc()
        try:
            cleanup_media_file(temp_gif.name)
            cleanup_media_file(temp_mp4.name)
        except Exception as ce:
           pass
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# ================= WEBM =============== #
@router.post("/webm-to-mp4") # checked
async def convert_webm_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".webm", ".mp4", "video/mp4",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'}
    )

@router.post("/webm-to-mov") # checked
async def convert_webm_to_mov(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".webm", ".mov", "video/quicktime",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'}
    )

@router.post("/webm-to-avi") # checked
async def convert_webm_to_avi(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".webm", ".avi", "video/x-msvideo",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'}
    )

# ================= MOV =============== #
@router.post("/mov-to-mp4") # checked
async def convert_mov_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mov", ".mp4", "video/mp4",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'}
    )

@router.post("/mov-to-webm") # checked
async def convert_mov_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mov", ".webm", "video/webm",
        {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'}
    )

# ================= MKV =============== #
@router.post("/mkv-to-mp4") # checked
async def convert_mkv_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mkv", ".mp4", "video/mp4",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'}
    )

@router.post("/mkv-to-webm") # checked
async def convert_mkv_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".mkv", ".webm", "video/webm",
        {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'}
    )

# ================= AVI =============== #
@router.post("/avi-to-mp4") # checked 
async def convert_avi_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Converts AVI → MP4 using FFmpeg."""
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".avi", ".mp4", "video/mp4",
        {
            'vcodec': 'libx264',
            'crf': 18,
            'preset': 'slow',
            'acodec': 'aac',
            'audio_bitrate': '192k',
            'movflags': '+faststart'
        }
    )

@router.post("/avi-to-mp3") # checked
async def convert_avi_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """Extracts audio from AVI → MP3."""
    return await run_ffmpeg_extraction(
        background_tasks, input_file, ".avi", ".mp3", "audio/mpeg",
        output_acodec='libmp3lame'
    )

@router.post("/avi-to-webm") # checked
async def convert_avi_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".avi", ".webm", "video/webm",
        {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'}
    )

# ================= FLV =============== #
@router.post("/flv-to-mp4") # checked
async def convert_flv_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".flv", ".mp4", "video/mp4",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'}
    )

@router.post("/flv-to-webm") # checked
async def convert_flv_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".flv", ".webm", "video/webm",
        {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'}
    )

# ================= WMV =============== #
@router.post("/wmv-to-mp4") # checked
async def convert_wmv_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".wmv", ".mp4", "video/mp4",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'}
    )

@router.post("/wmv-to-webm") # checked
async def convert_wmv_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".wmv", ".webm", "video/webm",
        {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'}
    )

# ================= M2TS =============== #
@router.post("/m2ts-to-mp4") # checked
async def convert_m2ts_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".m2ts", ".mp4", "video/mp4",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'}
    )

@router.post("/m2ts-to-mkv") # checked
async def convert_m2ts_to_mkv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".m2ts", ".mkv", "video/x-matroska",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'}
    )

# ================= TS =============== #
@router.post("/ts-to-mp4") # checked
async def convert_ts_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".ts", ".mp4", "video/mp4",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'}
    )

@router.post("/ts-to-mkv") # checked
async def convert_ts_to_mkv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await run_ffmpeg_conversion(
        background_tasks, input_file, ".ts", ".mkv", "video/x-matroska",
        {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'}
    )
