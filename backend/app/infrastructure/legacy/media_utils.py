import asyncio
import ffmpeg
from pathlib import Path

async def _run_ffmpeg(input_path: Path, output_path: Path, kwargs: dict) -> None:
    """Helper to run ffmpeg in a background thread."""
    def _process():
        ffmpeg.input(str(input_path)).output(str(output_path), **kwargs).overwrite_output().run(capture_stdout=True, capture_stderr=True)
    await asyncio.to_thread(_process)

async def _run_ffmpeg_extract(input_path: Path, output_path: Path, acodec: str) -> None:
    """Helper to check for audio streams and extract them."""
    def _process():
        probe = ffmpeg.probe(str(input_path))
        if not any(s.get("codec_type") == "audio" for s in probe.get("streams", [])):
            raise ValueError("File contains no audio track to extract.")
        ffmpeg.input(str(input_path)).output(str(output_path), vn=None, acodec=acodec).overwrite_output().run(capture_stdout=True, capture_stderr=True)
    await asyncio.to_thread(_process)

# ================= AUDIO EXPORTS =============== #
async def convert_mp3_to_wav(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'pcm_s16le'})

async def convert_mp3_to_ogg(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libvorbis', 'audio_bitrate': '192k'})

async def convert_mp3_to_flac(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'flac'})

async def convert_mp3_to_aac(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'aac', 'audio_bitrate': '192k'})

async def convert_mp3_to_m4c(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'aac', 'audio_bitrate': '128k'})

async def convert_wav_to_mp3(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libmp3lame', 'audio_bitrate': '192k'})

async def convert_wav_to_ogg(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libvorbis', 'audio_bitrate': '192k'})

async def convert_wav_to_flac(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'flac'})

async def convert_wav_to_aac(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'aac', 'audio_bitrate': '192k'})

async def convert_flac_to_mp3(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libmp3lame', 'audio_bitrate': '320k'})

async def convert_flac_to_wav(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'pcm_s16le'})

async def convert_flac_to_ogg(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libvorbis', 'audio_bitrate': '256k'})

async def convert_ogg_to_mp3(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libmp3lame', 'audio_bitrate': '192k'})

async def convert_ogg_to_wav(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'pcm_s16le'})

async def convert_aac_to_mp3(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libmp3lame', 'audio_bitrate': '192k'})

async def convert_aac_to_wav(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'pcm_s16le'})

async def convert_m4c_to_mp3(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libmp3lame', 'audio_bitrate': '192k'})

async def convert_m4c_to_wav(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'pcm_s16le'})

async def convert_opus_to_mp3(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libmp3lame', 'audio_bitrate': '192k'})

async def convert_opus_to_wav(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'pcm_s16le'})

async def convert_opus_to_ogg(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libvorbis', 'audio_bitrate': '192k'})

async def convert_wma_to_mp3(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libmp3lame', 'audio_bitrate': '192k'})

async def convert_wma_to_wav(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'pcm_s16le'})

async def convert_aiff_to_mp3(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'libmp3lame', 'audio_bitrate': '192k'})

async def convert_aiff_to_wav(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'pcm_s16le'})

async def convert_wv_to_flac(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'flac'})

async def convert_wv_to_wav(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'acodec': 'pcm_s16le'})

# ================= VIDEO EXPORTS =============== #
async def convert_mp4_to_avi(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'crf': 18, 'preset': 'slow', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'})

async def convert_mp4_to_mp3(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg_extract(input_path, output_path, 'libmp3lame')

async def convert_mp4_to_wav(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg_extract(input_path, output_path, 'pcm_s16le')

async def convert_mp4_to_mov(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'})

async def convert_mp4_to_mkv(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'})

async def convert_mp4_to_webm(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'})

async def convert_mp4_to_gif(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        input_stream = ffmpeg.input(str(input_path))
        processed_stream = input_stream.filter('fps', fps=10, round='up').filter('scale', 320, -1, flags='lanczos')
        split_streams = processed_stream.filter_multi_output('split')
        palette = split_streams[0].filter('palettegen')
        ffmpeg.filter([split_streams[1], palette], 'paletteuse').output(str(output_path), loop=0).run(overwrite_output=True, capture_stdout=True, capture_stderr=True)
    await asyncio.to_thread(_process)

async def convert_webm_to_mp4(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'})

async def convert_webm_to_mov(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'})

async def convert_webm_to_avi(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'})

async def convert_mov_to_mp4(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'})

async def convert_mov_to_webm(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'})

async def convert_mkv_to_mp4(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'})

async def convert_mkv_to_webm(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'})

async def convert_avi_to_mp4(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'crf': 18, 'preset': 'slow', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'})

async def convert_avi_to_mp3(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg_extract(input_path, output_path, 'libmp3lame')

async def convert_avi_to_webm(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'})

async def convert_flv_to_mp4(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'})

async def convert_flv_to_webm(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'})

async def convert_wmv_to_mp4(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'})

async def convert_wmv_to_webm(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libvpx-vp9', 'acodec': 'libopus'})

async def convert_m2ts_to_mp4(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'})

async def convert_m2ts_to_mkv(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'})

async def convert_ts_to_mp4(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k', 'movflags': '+faststart'})

async def convert_ts_to_mkv(input_path: Path, output_path: Path) -> None: # checked
    await _run_ffmpeg(input_path, output_path, {'vcodec': 'libx264', 'acodec': 'aac', 'audio_bitrate': '192k'})