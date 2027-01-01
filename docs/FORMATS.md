# Supported Formats

FlexiFile supports **73 formats** across **163 conversion paths** using open-source libraries and zero paid conversion APIs. Lightweight image and structured-data conversions can run directly in the browser; heavier document, media, archive, and raw-image conversions run on the FastAPI backend.

| Category  | Formats | Paths |
|-----------|:-------:|:-----:|
| Documents | 11      | 28    |
| Images    | 23      | 37    |
| Media     | 19      | 51    |
| Archives  | 10      | 23    |
| Data      | 10      | 24    |
| **Total** | **73**  | **163** |

## Documents (11 formats, 28 paths)

**Libraries:** `pypandoc`, `pdf2docx`, `python-docx`, `pdfminer.six`, `reportlab`, `pypdf`, `PyMuPDF`, `ebooklib`, `odfpy`, `python-pptx`

**Formats:** `txt`, `md`, `html`, `pdf`, `docx`, `odt`, `rtf`, `epub`, `mobi`, `pptx`, `mdx`

| From    | To |
|---------|----|
| `.txt`  | `.md`, `.html`, `.pdf` |
| `.md`   | `.html`, `.pdf`, `.docx` |
| `.html` | `.md`, `.pdf`, `.txt` |
| `.pdf`  | `.txt`, `.md`, `.docx`, `.epub` |
| `.docx` | `.pdf`, `.txt`, `.md` |
| `.odt`  | `.docx`, `.pdf` |
| `.rtf`  | `.txt`, `.md` |
| `.epub` | `.pdf`, `.md` |
| `.mobi` | `.pdf`, `.epub` |
| `.pptx` | `.pdf` |
| `.mdx`  | `.html`, `.pdf` |

## Images (23 formats, 37 paths)

**Libraries:** `Pillow`, `pillow-heif`, `cairosvg`, `rawpy`, `psd-tools`, `imageio`

**Formats:** `jpg`, `jpeg`, `png`, `webp`, `bmp`, `gif`, `tiff`, `ico`, `svg`, `heic`, `avif`, `psd`, `exr`, `tga`, `raw`, `cr2`, `nef`, `arw`, `raf`, `orf`, `rw2`, `pef`, `dng`

| From | To |
|------|----|
| `.jpg`, `.jpeg` | `.png`, `.webp`, `.bmp`, `.tiff`, `.gif` |
| `.png` | `.jpg`, `.webp`, `.bmp`, `.tiff` |
| `.webp` | `.jpg`, `.png`, `.tiff` |
| `.gif` | `.png`, `.jpg` |
| `.bmp` | `.jpg`, `.png` |
| `.tiff` | `.jpg`, `.png`, `.webp` |
| `.ico` | `.jpg`, `.png` |
| `.svg` | `.png`, `.pdf`, `.jpg` |
| `.heic`, `.avif` | `.jpg`, `.png`, `.webp` |
| `.psd` | `.jpg`, `.png` |
| `.raw`, `.cr2`, `.nef`, `.arw`, `.raf`, `.orf`, `.rw2`, `.pef`, `.dng` | `.tiff`, `.jpg` |
| `.exr` | `.jpg`, `.png`, `.tiff` |
| `.tga` | `.jpg`, `.png` |

## Media (19 formats, 51 paths)

**Libraries:** `ffmpeg-python`, `moviepy`, `pydub` (requires `ffmpeg` on the backend host)

### Audio (10 formats)

`mp3`, `wav`, `ogg`, `flac`, `aac`, `m4a`, `opus`, `wma`, `aiff`, `wv`

| From | To |
|------|----|
| `.mp3` | `.wav`, `.ogg`, `.flac`, `.aac`, `.m4a` |
| `.wav` | `.mp3`, `.ogg`, `.flac`, `.aac` |
| `.flac` | `.mp3`, `.wav`, `.ogg` |
| `.ogg` | `.mp3`, `.wav` |
| `.aac`, `.m4a` | `.mp3`, `.wav` |
| `.opus` | `.mp3`, `.wav`, `.ogg` |
| `.wma` | `.mp3`, `.wav` |
| `.aiff` | `.wav`, `.mp3` |
| `.wv` | `.wav`, `.flac` |

### Video (9 formats)

`mp4`, `avi`, `mov`, `mkv`, `webm`, `flv`, `wmv`, `m2ts`, `ts`

| From | To |
|------|----|
| `.mp4` | `.avi`, `.mov`, `.mkv`, `.webm`, `.gif`, `.mp3` (audio), `.wav` (audio) |
| `.webm` | `.mp4`, `.mov`, `.avi` |
| `.mov` | `.mp4`, `.webm` |
| `.mkv` | `.mp4`, `.webm` |
| `.avi` | `.mp4`, `.webm`, `.mp3` |
| `.flv` | `.mp4`, `.webm` |
| `.wmv` | `.mp4`, `.webm` |
| `.m2ts`, `.ts` | `.mp4`, `.mkv` |
| `.gif` | `.mp4` |

## Archives (10 formats, 23 paths)

**Libraries:** `shutil`, `py7zr`, `patool`, `tarfile`, `gzip`, `bz2`, `lzma`

**Formats:** `zip`, `tar`, `tar.gz`, `tar.bz2`, `tar.xz`, `gz`, `bz2`, `xz`, `7z`, `rar`

| From       | To |
|------------|----|
| `.zip`     | `.tar`, `.gz`, `.tar.gz`, `.7z` |
| `.tar`     | `.zip`, `.gz`, `.7z` |
| `.tar.gz`  | `.zip`, `.7z` |
| `.tar.bz2` | `.zip`, `.tar.gz` |
| `.tar.xz`  | `.zip`, `.tar.gz` |
| `.gz`      | `.zip`, `.tar` |
| `.bz2`     | `.zip`, `.tar` |
| `.xz`      | `.zip`, `.tar` |
| `.7z`      | `.zip`, `.tar` |
| `.rar`     | `.zip`, `.tar` |

## Data (10 formats, 24 paths)

**Libraries:** `pandas`, `pyyaml`, `json`, `xmltodict`, `openpyxl`, `pyarrow`

**Formats:** `csv`, `json`, `yaml`, `yml`, `xlsx`, `parquet`, `xml`, `ndjson`, `tsv`, `feather`

| From           | To |
|----------------|----|
| `.csv`         | `.json`, `.xlsx`, `.yaml`, `.parquet`, `.tsv` |
| `.json`        | `.csv`, `.yaml`, `.ndjson` |
| `.yaml`, `.yml` | `.json` |
| `.xlsx`        | `.csv`, `.json`, `.parquet` |
| `.parquet`     | `.csv`, `.feather`, `.json` |
| `.xml`         | `.json`, `.csv` |
| `.ndjson`      | `.json`, `.csv` |
| `.tsv`         | `.csv`, `.json` |
| `.feather`     | `.csv`, `.parquet` |

---

[Back to README](../README.md) · [Setup Guide](SETUP.md)
