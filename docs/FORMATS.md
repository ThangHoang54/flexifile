# 📋 Supported Formats

<p>
  <img src="https://img.shields.io/badge/Total%20Formats-73-f59e0b?style=flat-square" alt="73 Formats"/>
  <img src="https://img.shields.io/badge/Conversion%20Paths-163-3b82f6?style=flat-square" alt="163 Paths"/>
  <img src="https://img.shields.io/badge/Paid%20APIs-Zero-ef4444?style=flat-square" alt="Zero Paid APIs"/>
</p>

FlexiFile supports **73 formats** across **163 conversion paths**, powered entirely by free, open-source Python libraries.

---

## 📄 Documents

<p>
  <img src="https://img.shields.io/badge/Formats-11-6366f1?style=flat-square"/>
  <img src="https://img.shields.io/badge/Paths-28-8b5cf6?style=flat-square"/>
</p>

**Libraries:** `pypandoc` · `pdf2docx` · `python-docx` · `pdfminer.six` · `reportlab` · `pypdf` · `PyMuPDF` · `ebooklib` · `odfpy` · `python-pptx`

**Formats:** `txt` · `md` · `html` · `pdf` · `docx` · `odt` · `rtf` · `epub` · `mobi` · `pptx` · `mdx`

| From       | To                              |
|------------|---------------------------------|
| `.txt`     | `.md` · `.html` · `.pdf`       |
| `.md`      | `.html` · `.pdf` · `.docx`     |
| `.html`    | `.md` · `.pdf` · `.txt`        |
| `.pdf`     | `.txt` · `.md` · `.docx` · `.epub` |
| `.docx`    | `.pdf` · `.txt` · `.md`        |
| `.odt`     | `.docx` · `.pdf`               |
| `.rtf`     | `.txt` · `.md`                 |
| `.epub`    | `.pdf` · `.md`                 |
| `.mobi`    | `.pdf` · `.epub`               |
| `.pptx`    | `.pdf`                         |
| `.mdx`     | `.html` · `.pdf`               |

---

## 🖼️ Images

<p>
  <img src="https://img.shields.io/badge/Formats-23-ec4899?style=flat-square"/>
  <img src="https://img.shields.io/badge/Paths-37-f43f5e?style=flat-square"/>
</p>

**Libraries:** `Pillow` · `pillow-heif` · `cairosvg` · `rawpy` · `psd-tools` · `imageio`

**Formats:** `jpg` · `jpeg` · `png` · `webp` · `bmp` · `gif` · `tiff` · `ico` · `svg` · `heic` · `avif` · `psd` · `exr` · `tga` · `raw` · `cr2` · `nef` · `arw` · `raf` · `orf` · `rw2` · `pef` · `dng`

| From | To |
|------|----|
| `.jpg` / `.jpeg` | `.png` · `.webp` · `.bmp` · `.tiff` · `.gif` |
| `.png` | `.jpg` · `.webp` · `.bmp` · `.tiff` |
| `.webp` | `.jpg` · `.png` · `.tiff` |
| `.gif` | `.png` · `.jpg` |
| `.bmp` | `.jpg` · `.png` |
| `.tiff` | `.jpg` · `.png` · `.webp` |
| `.ico` | `.jpg` · `.png` |
| `.svg` | `.png` · `.pdf` · `.jpg` |
| `.heic` / `.avif` | `.jpg` · `.png` · `.webp` |
| `.psd` | `.jpg` · `.png` |
| `.raw` · `.cr2` · `.nef` · `.arw` · `.raf` · `.orf` · `.rw2` · `.pef` · `.dng` | `.tiff` · `.jpg` |
| `.exr` | `.jpg` · `.png` · `.tiff` |
| `.tga` | `.jpg` · `.png` |

---

## 🎬 Media (Audio + Video)

<p>
  <img src="https://img.shields.io/badge/Formats-19-14b8a6?style=flat-square"/>
  <img src="https://img.shields.io/badge/Paths-51-0ea5e9?style=flat-square"/>
</p>

**Libraries:** `ffmpeg-python` · `moviepy` · `pydub`

**🎧 Audio (10):** `mp3` · `wav` · `ogg` · `flac` · `aac` · `m4a` · `opus` · `wma` · `aiff` · `wv`

**🎥 Video (9):** `mp4` · `avi` · `mov` · `mkv` · `webm` · `flv` · `wmv` · `m2ts` · `ts`

#### 🎧 Audio Conversions

| From | To |
|------|----|
| `.mp3` | `.wav` · `.ogg` · `.flac` · `.aac` · `.m4a` |
| `.wav` | `.mp3` · `.ogg` · `.flac` · `.aac` |
| `.flac` | `.mp3` · `.wav` · `.ogg` |
| `.ogg` | `.mp3` · `.wav` |
| `.aac` / `.m4a` | `.mp3` · `.wav` |
| `.opus` | `.mp3` · `.wav` · `.ogg` |
| `.wma` | `.mp3` · `.wav` |
| `.aiff` | `.wav` · `.mp3` |
| `.wv` | `.wav` · `.flac` |

#### 🎥 Video Conversions

| From | To |
|------|----|
| `.mp4` | `.avi` · `.mov` · `.mkv` · `.webm` · `.gif` |
| `.mp4` | `.mp3` · `.wav` *(audio extraction)* |
| `.webm` | `.mp4` · `.mov` · `.avi` |
| `.mov` | `.mp4` · `.webm` |
| `.mkv` | `.mp4` · `.webm` |
| `.avi` | `.mp4` · `.webm` · `.mp3` |
| `.flv` | `.mp4` · `.webm` |
| `.wmv` | `.mp4` · `.webm` |
| `.m2ts` / `.ts` | `.mp4` · `.mkv` |
| `.gif` | `.mp4` |

---

## 🗜️ Archives

<p>
  <img src="https://img.shields.io/badge/Formats-10-f97316?style=flat-square"/>
  <img src="https://img.shields.io/badge/Paths-23-fb923c?style=flat-square"/>
</p>

**Libraries:** `shutil` · `py7zr` · `patool` · `tarfile` · `gzip` · `bz2` · `lzma`

**Formats:** `zip` · `tar` · `tar.gz` · `tar.bz2` · `tar.xz` · `gz` · `bz2` · `xz` · `7z` · `rar`

| From        | To                                |
|-------------|-----------------------------------|
| `.zip`      | `.tar` · `.gz` · `.tar.gz` · `.7z` |
| `.tar`      | `.zip` · `.gz` · `.7z`            |
| `.tar.gz`   | `.zip` · `.7z`                    |
| `.tar.bz2`  | `.zip` · `.tar.gz`                |
| `.tar.xz`   | `.zip` · `.tar.gz`                |
| `.gz`       | `.zip` · `.tar`                   |
| `.bz2`      | `.zip` · `.tar`                   |
| `.xz`       | `.zip` · `.tar`                   |
| `.7z`       | `.zip` · `.tar`                   |
| `.rar`      | `.zip` · `.tar`                   |

---

## 📊 Data

<p>
  <img src="https://img.shields.io/badge/Formats-10-10b981?style=flat-square"/>
  <img src="https://img.shields.io/badge/Paths-24-34d399?style=flat-square"/>
</p>

**Libraries:** `pandas` · `pyyaml` · `json` · `xmltodict` · `openpyxl` · `pyarrow`

**Formats:** `csv` · `json` · `yaml` · `yml` · `xlsx` · `parquet` · `xml` · `ndjson` · `tsv` · `feather`

| From              | To                                         |
|-------------------|--------------------------------------------|
| `.csv`            | `.json` · `.xlsx` · `.yaml` · `.parquet` · `.tsv` |
| `.json`           | `.csv` · `.yaml` · `.ndjson`               |
| `.yaml` / `.yml`  | `.json`                                    |
| `.xlsx`           | `.csv` · `.json` · `.parquet`              |
| `.parquet`        | `.csv` · `.feather` · `.json`              |
| `.xml`            | `.json` · `.csv`                           |
| `.ndjson`         | `.json` · `.csv`                           |
| `.tsv`            | `.csv` · `.json`                           |
| `.feather`        | `.csv` · `.parquet`                        |

---

<p align="center">
  <strong>73 formats · 163 conversion paths · 0 paid APIs</strong><br/>
  <sub>← <a href="../README.md">Back to README</a></sub>
</p>