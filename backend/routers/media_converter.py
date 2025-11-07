from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.media_utils import check_audio, convert_mp3_to_wav, convert_mp3_to_ogg, convert_mp3_to_flac, convert_mp3_to_aac, convert_mp3_to_m4c, convert_wav_to_mp3, convert_wav_to_ogg, convert_wav_to_flac, convert_wav_to_aac, convert_flac_to_mp3, convert_flac_to_wav, convert_flac_to_ogg, convert_ogg_to_mp3, convert_ogg_to_wav, convert_aac_to_mp3, convert_aac_to_wav, convert_m4c_to_mp3, convert_m4c_to_wav, convert_opus_to_mp3, convert_opus_to_wav, convert_opus_to_ogg, convert_wma_to_mp3, convert_wma_to_wav, convert_aiff_to_mp3, convert_aiff_to_wav, convert_wv_to_flac, convert_wv_to_wav, convert_mp4_to_avi, convert_mp4_to_mp3, convert_mp4_to_wav, convert_mp4_to_mov, convert_mp4_to_mkv, convert_mp4_to_webm, convert_mp4_to_gif, convert_webm_to_mp4, convert_webm_to_mov, convert_webm_to_avi, convert_mov_to_mp4, convert_mov_to_webm, convert_mkv_to_mp4, convert_mkv_to_webm, convert_avi_to_mp3, convert_avi_to_mp4, convert_avi_to_webm, convert_flv_to_mp4, convert_flv_to_webm, convert_wmv_to_mp4, convert_wmv_to_webm, convert_m2ts_to_mp4, convert_m2ts_to_mkv, convert_ts_to_mp4, convert_ts_to_mkv
from core.stats import increment_conversion

router_media = APIRouter()

@router_media.post("/check-audio") # Checked
async def check_valid_audio(input_file: UploadFile = File(...)) -> FileResponse:
    return await check_audio(input_file)

# ================= MP3 =============== #
@router_media.post("/mp3-to-wav") # Checked
async def mp3_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp3_to_wav(background_tasks, input_file)

@router_media.post("/mp3-to-ogg") # Checked
async def mp3_to_ogg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp3_to_ogg(background_tasks, input_file)

@router_media.post("/mp3-to-flac") # Checked
async def mp3_to_flac(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp3_to_flac(background_tasks, input_file)

@router_media.post("/mp3-to-aac") # Checked
async def mp3_to_aac(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp3_to_aac(background_tasks, input_file)

@router_media.post("/mp3-to-m4c") # Checked
async def mp3_to_m4c(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp3_to_m4c(background_tasks, input_file)

# ================= WAV =============== #
@router_media.post("/wav-to-mp3") # Checked
async def wav_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_wav_to_mp3(background_tasks, input_file)

@router_media.post("/wav-to-ogg") # Checked
async def wav_to_ogg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_wav_to_ogg(background_tasks, input_file)

@router_media.post("/wav-to-flac") # Checked
async def wav_to_flac(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_wav_to_flac(background_tasks, input_file)

@router_media.post("/wav-to-aac") # Checked
async def wav_to_aac(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_wav_to_aac(background_tasks, input_file)

# ================= FLAC =============== #
@router_media.post("/flac-to-mp3") # Checked
async def flac_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_flac_to_mp3(background_tasks, input_file)

@router_media.post("/flac-to-wav") # Checked
async def flac_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_flac_to_wav(background_tasks, input_file)

@router_media.post("/flac-to-ogg") # Checked
async def flac_to_ogg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_flac_to_ogg(background_tasks, input_file)

# ================= OGG =============== #
@router_media.post("/ogg-to-mp3") # Checked
async def ogg_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_ogg_to_mp3(background_tasks, input_file)

@router_media.post("/ogg-to-wav") # Checked
async def ogg_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_ogg_to_wav(background_tasks, input_file)

# ================= AAC =============== #
@router_media.post("/aac-to-mp3") # Checked
async def aac_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_aac_to_mp3(background_tasks, input_file)

@router_media.post("/aac-to-wav") # Checked
async def aac_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_aac_to_wav(background_tasks, input_file)

# ================= M4C =============== #
@router_media.post("/m4c-to-mp3") # Checked
async def m4c_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_m4c_to_mp3(background_tasks, input_file)

@router_media.post("/m4c-to-wav") # Checked
async def m4c_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_m4c_to_wav(background_tasks, input_file)

# ================= OPUS =============== #
@router_media.post("/opus-to-mp3") # Checked
async def opus_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_opus_to_mp3(background_tasks, input_file)

@router_media.post("/opus-to-wav") # Checked
async def opus_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_opus_to_wav(background_tasks, input_file)

@router_media.post("/opus-to-ogg") # Checked
async def opus_to_ogg(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_opus_to_ogg(background_tasks, input_file)

# ================= WMA =============== #
@router_media.post("/wma-to-mp3") # Checked
async def wma_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_wma_to_mp3(background_tasks, input_file)

@router_media.post("/wma-to-wav") # Checked
async def wma_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_wma_to_wav(background_tasks, input_file)

# ================= AIFF =============== #
@router_media.post("/aiff-to-mp3") # Checked
async def aiff_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_aiff_to_mp3(background_tasks, input_file)

@router_media.post("/aiff-to-wav") # Checked
async def aiff_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_aiff_to_wav(background_tasks, input_file)

# ================= WV =============== #
@router_media.post("/wv-to-flac") # Checked
async def wv_to_flac(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_wv_to_flac(background_tasks, input_file)

@router_media.post("/wv-to-wav") # Checked
async def wv_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_wv_to_wav(background_tasks, input_file)

# ============ MP4 =============== #
@router_media.post("/mp4-to-avi") # Checked
async def mp4_to_avi(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp4_to_avi(background_tasks, input_file)

@router_media.post("/mp4-to-mp3") # Checked
async def mp4_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp4_to_mp3(background_tasks, input_file)

@router_media.post("/mp4-to-wav") # Checked
async def mp4_to_wav(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp4_to_wav(background_tasks, input_file)

@router_media.post("/mp4-to-mov") # Checked
async def mp4_to_mov(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp4_to_mov(background_tasks, input_file)

@router_media.post("/mp4-to-mkv") # Checked
async def mp4_to_mkv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp4_to_mkv(background_tasks, input_file)

@router_media.post("/mp4-to-webm") # Checked
async def mp4_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp4_to_webm(background_tasks, input_file)

@router_media.post("/mp4-to-gif") # Checked
async def mp4_to_gif(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mp4_to_gif(background_tasks, input_file)

# ================= WEBM =============== #
@router_media.post("/webm-to-mp4") # Checked
async def webm_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_webm_to_mp4(background_tasks, input_file)

@router_media.post("/webm-to-mov") # Checked
async def webm_to_mov(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_webm_to_mov(background_tasks, input_file)

@router_media.post("/webm-to-avi") # Checked
async def webm_to_avi(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_webm_to_avi(background_tasks, input_file)

# ================= MOV =============== #
@router_media.post("/mov-to-mp4") # Checked
async def mov_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mov_to_mp4(background_tasks, input_file)

@router_media.post("/mov-to-webm") # Checked
async def mov_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mov_to_webm(background_tasks, input_file)

# ================= MKV =============== #
@router_media.post("/mkv-to-mp4") # Checked
async def mkv_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mkv_to_mp4(background_tasks, input_file)

@router_media.post("/mkv-to-webm") # Checked
async def mkv_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mkv_to_webm(background_tasks, input_file)

# ============ AVI =============== #
@router_media.post("/avi-to-mp4") # Checked
async def avi_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_avi_to_mp4(background_tasks, input_file)

@router_media.post("/avi-to-mp3") # Checked
async def avi_to_mp3(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_avi_to_mp3(background_tasks, input_file)

@router_media.post("/avi-to-webm") # Checked
async def avi_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_avi_to_webm(background_tasks, input_file)

# ================= FLV =============== #
@router_media.post("/flv-to-mp4") # Checked
async def flv_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_flv_to_mp4(background_tasks, input_file)

@router_media.post("/flv-to-webm") # Checked
async def flv_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_flv_to_webm(background_tasks, input_file)

# ================= WMV =============== #
@router_media.post("/wmv-to-mp4") # Checked
async def wmv_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_wmv_to_mp4(background_tasks, input_file)

@router_media.post("/wmv-to-webm") # Checked
async def wmv_to_webm(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_wmv_to_webm(background_tasks, input_file)

# ================= M2TS =============== #
@router_media.post("/m2ts-to-mp4") # Checked
async def m2ts_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_m2ts_to_mp4(background_tasks, input_file)

@router_media.post("/m2ts-to-mkv") # Checked
async def m2ts_to_mkv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_m2ts_to_mkv(background_tasks, input_file)

# ================= TS =============== #
@router_media.post("/ts-to-mp4") # Checked
async def ts_to_mp4(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_ts_to_mp4(background_tasks, input_file)

@router_media.post("/ts-to-mkv") # Checked
async def ts_to_mkv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_ts_to_mkv(background_tasks, input_file)
