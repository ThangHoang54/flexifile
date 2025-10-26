from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.media_utils import check_audio, convert_mp3_to_wav, convert_mp3_to_ogg, convert_mp3_to_flac, convert_mp3_to_aac, convert_mp3_to_m4c, convert_wav_to_mp3, convert_wav_to_ogg, convert_wav_to_flac, convert_wav_to_aac, convert_flac_to_mp3, convert_flac_to_wav, convert_flac_to_ogg, convert_ogg_to_mp3, convert_ogg_to_wav, convert_aac_to_mp3, convert_aac_to_wav, convert_m4c_to_mp3, convert_m4c_to_wav, convert_opus_to_mp3, convert_opus_to_wav, convert_opus_to_ogg, convert_wma_to_mp3, convert_wma_to_wav, convert_aiff_to_mp3, convert_aiff_to_wav, convert_wv_to_flac, convert_wv_to_wav, convert_mp4_to_avi, convert_mp4_to_mp3, convert_mp4_to_wav, convert_mp4_to_mov, convert_mp4_to_mkv, convert_mp4_to_webm, convert_mp4_to_gif, convert_webm_to_mp4, convert_webm_to_mov, convert_webm_to_avi, convert_mov_to_mp4, convert_mov_to_webm, convert_mkv_to_mp4, convert_mkv_to_webm, convert_avi_to_mp3, convert_avi_to_mp4, convert_avi_to_webm, convert_flv_to_mp4, convert_flv_to_webm, convert_wmv_to_mp4, convert_wmv_to_webm, convert_m2ts_to_mp4, convert_m2ts_to_mkv, convert_ts_to_mp4, convert_ts_to_mkv

router_media = APIRouter()

@router_media.post("/check-audio") # Checked
async def check_valid_audio(input_file: UploadFile = File(...)) -> FileResponse:
    return await check_audio(input_file)

# ================= MP3 =============== #
@router_media.post("/mp3-to-wav")
async def mp3_to_wav(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp3_to_wav(input_file, background_tasks)

@router_media.post("/mp3-to-ogg")
async def mp3_to_ogg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp3_to_ogg(input_file, background_tasks)

@router_media.post("/mp3-to-flac")
async def mp3_to_flac(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp3_to_flac(input_file, background_tasks)

@router_media.post("/mp3-to-aac")
async def mp3_to_aac(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp3_to_aac(input_file, background_tasks)

@router_media.post("/mp3-to-m4c")
async def mp3_to_m4c(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp3_to_m4c(input_file, background_tasks)

# ================= WAV =============== #
@router_media.post("/wav-to-mp3")
async def wav_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_wav_to_mp3(input_file, background_tasks)

@router_media.post("/wav-to-ogg")
async def wav_to_ogg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_wav_to_ogg(input_file, background_tasks)

@router_media.post("/wav-to-flac")
async def wav_to_flac(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_wav_to_flac(input_file, background_tasks)

@router_media.post("/wav-to-aac")
async def wav_to_aac(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_wav_to_aac (input_file, background_tasks)

# ================= FLAC =============== #
@router_media.post("/flac-to-mp3")
async def flac_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_flac_to_mp3(input_file, background_tasks)

@router_media.post("/flac-to-wav")
async def flac_to_wav(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_flac_to_wav(input_file, background_tasks)

@router_media.post("/flac-to-ogg")
async def flac_to_ogg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_flac_to_ogg(input_file, background_tasks)

# ================= OGG =============== #
@router_media.post("/ogg-to-mp3")
async def ogg_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_ogg_to_mp3(input_file, background_tasks)

@router_media.post("/ogg-to-wav")
async def ogg_to_wav(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_ogg_to_wav(input_file, background_tasks)

# ================= AAC =============== #
@router_media.post("/aac-to-mp3")
async def aac_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_aac_to_mp3(input_file, background_tasks)

@router_media.post("/acc-to-wav")
async def aac_to_wav(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_aac_to_wav(input_file, background_tasks)

# ================= M4C =============== #
@router_media.post("/m4c-to-mp3")
async def m4c_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_m4c_to_mp3(input_file, background_tasks)

@router_media.post("/m4c-to-wav")
async def m4c_to_wav(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_m4c_to_wav(input_file, background_tasks)

# ================= OPUS =============== #
@router_media.post("/opus-to-mp3")
async def opus_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_opus_to_mp3(input_file, background_tasks)

@router_media.post("/opus-to-wav")
async def opus_to_wav(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_opus_to_wav(input_file, background_tasks)

@router_media.post("/opus-to-ogg")
async def opus_to_ogg(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_opus_to_ogg(input_file, background_tasks)

# ================= WMA =============== #
@router_media.post("/wma-to-mp3")
async def wma_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_wma_to_mp3(input_file, background_tasks)

@router_media.post("/wma-to-wav")
async def wma_to_wav(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_wma_to_wav(input_file, background_tasks)

# ================= AIFF =============== #
@router_media.post("/aiff-to-mp3")
async def aiff_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_aiff_to_mp3(input_file, background_tasks)

@router_media.post("/aiff-to-wav")
async def aiff_to_wav(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_aiff_to_wav(input_file, background_tasks)

# ================= WV =============== #
@router_media.post("/wv-to-flac")
async def wv_to_flac(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_wv_to_flac(input_file, background_tasks)

@router_media.post("/wv-to-wav")
async def wv_to_wav(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_wv_to_wav(input_file, background_tasks)

# ============ MP4 =============== #
@router_media.post("/mp4-to-avi") # Checked
async def mp4_to_avi(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp4_to_avi(input_file, background_tasks)

@router_media.post("/mp4-to-mp3") # Checked
async def mp4_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp4_to_mp3(input_file, background_tasks)

@router_media.post("/mp4-to-wav") 
async def mp4_to_wav(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp4_to_wav(input_file, background_tasks)

@router_media.post("/mp4-to-mov") 
async def mp4_to_mov(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp4_to_mov(input_file, background_tasks)

@router_media.post("/mp4-to-mkv") 
async def mp4_to_mkv(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp4_to_mkv(input_file, background_tasks)

@router_media.post("/mp4-to-webm") 
async def mp4_to_webm(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp4_to_webm(input_file, background_tasks)

@router_media.post("/mp4-to-gif") 
async def mp4_to_gif(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mp4_to_gif(input_file, background_tasks)

# ================= WEBM =============== #
@router_media.post("/webm-to-mp4")
async def webm_to_mp4(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_webm_to_mp4(input_file, background_tasks)

@router_media.post("/webm-to-mov")
async def webm_to_mov(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_webm_to_mov(input_file, background_tasks)

@router_media.post("/webm-to-avi")
async def webm_to_avi(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_webm_to_avi(input_file, background_tasks)

# ================= MOV =============== #
@router_media.post("/mov-to-mp4")
async def mov_to_mp4(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mov_to_mp4(input_file, background_tasks)

@router_media.post("/mov-to-webm")
async def mov_to_webm(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mov_to_webm(input_file, background_tasks)

# ================= MKV =============== #
@router_media.post("/mkv-to-mp4")
async def mkv_to_mp4(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mkv_to_mp4(input_file, background_tasks)

@router_media.post("/mkv-to-webm")
async def mkv_to_webm(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mkv_to_webm(input_file, background_tasks)

# ============ AVI =============== #
@router_media.post("/avi-to-mp4") # Checked
async def avi_to_mp4(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_avi_to_mp4(input_file, background_tasks)

@router_media.post("/avi-to-mp3") # Checked
async def avi_to_mp3(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_avi_to_mp3(input_file, background_tasks)

@router_media.post("/avi-to-webm") 
async def avi_to_avi(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_avi_to_webm(input_file, background_tasks)

# ================= FLV =============== #
@router_media.post("/flv-to-mp4")
async def flv_to_mp4(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_flv_to_mp4(input_file, background_tasks)

@router_media.post("/flv-to-webm")
async def flv_to_webm(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_flv_to_webm(input_file, background_tasks)

# ================= WMV =============== #
@router_media.post("/wmv-to-mp4")
async def wmv_to_mp4(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_wmv_to_mp4(input_file, background_tasks)

@router_media.post("/wmv-to-webm")
async def wmv_to_webm(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_wmv_to_webm(input_file, background_tasks)

# ================= M2TS =============== #
@router_media.post("/m2ts-to-mp4")
async def m2ts_to_mp4(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_m2ts_to_mp4(input_file, background_tasks)

@router_media.post("/m2ts-to-mkv")
async def m2ts_to_mkv(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_m2ts_to_mkv(input_file, background_tasks)

# ================= TS =============== #
@router_media.post("/ts-to-mp4")
async def ts_to_mp4(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_ts_to_mp4(input_file, background_tasks)

@router_media.post("/ts-to-mkv")
async def ts_to_mkv(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_ts_to_mkv(input_file, background_tasks)
