<p align="center">
  <img src="/frontend/flexifile/public/FlexiFile-Logo.png" width="200"/>
</p>

<h1 align="center"> FlexiFile </h1>

**FlexiFile** was built to address the frustration many users face with online file converters — hidden limits, paywalls, watermarks, and unclear data practices that turn a simple conversion into a barrier. With **students, professionals, and small businesses** needing quick, reliable, and secure file conversion daily, there's a clear opportunity for a **transparent alternative**. 

FlexiFile fills this gap by offering a **free, web app** that converts **documents, images, audio, video, archives, and data files** without paid APIs, hidden restrictions, or watermarks. This approach makes file conversion **accessible, trustworthy, and extensible**, while also creating space for **community-driven growth and innovation**.

## ✨ Features

- 📂 **Convert Documents Instantly** — Upload and convert between DOCX, PDF, TXT, Markdown, EPUB, and more formats.  
- 🖼️ **Transform Images Easily** — Change image types like JPG, PNG, WebP, SVG, HEIC, PSD, and 10+ other formats with one click.  
- 🎧 **Convert Audio Files** — Transform MP3 to WAV, FLAC to OGG, and switch between 10 audio formats seamlessly.  
- 🎬 **Transform Video Files** — Convert MP4 to AVI, extract audio from videos, create GIFs, and work with 19 audio/video formats.  
- 🗜️ **Manage Archive Files** — Compress or extract ZIP, TAR, 7Z, RAR, and other compressed formats (10 formats) with fast, reliable performance.  
- 📊 **Process Data Files** — Convert CSV to JSON, XLSX to Parquet, and transform between 10 structured data formats.  
- 🧭 **Discover Useful Articles** — Explore long-form content that explains supported formats, best practices, and conversion tips.  
- 📬 **Subscribe for Updates** — Receive a warm welcome email and stay informed with FlexiFile's latest features.  
- ❓ **Find Quick Answers** — Browse the FAQ page to solve common questions and learn how to make the most of FlexiFile.  
- 🔒 **Enjoy Secure & Temporary Storage** — Your uploaded files are automatically deleted after 30 minutes to ensure privacy.  
- ⚡ **Experience a Fast & Ad-Free Platform** — No login, no distractions — just smooth, efficient file conversion.


## ⚡ FlexiFile Conversion Power

### 📄 1. Documents

**Purpose:** Human-readable files like reports, notes, presentations, and ebooks.  
**Libraries:** `pypandoc`, `pdf2docx`, `python-docx`, `pdfminer.six`, `reportlab`, `pypdf`, `PyMuPDF`, `ebooklib`, `odfpy`, `python-pptx`

**Supported Formats (11):**  
`txt`, `md`, `html`, `pdf`, `docx`, `odt`, `rtf`, `epub`, `mobi`, `pptx`, `mdx`

**Detailed Conversion Support:**

| From Format | Convert To | Notes |
|-------------|------------|-------|
| `.txt` | `.md`, `.html`, `.pdf` | Basic text conversion |
| `.md` | `.html`, `.pdf`, `.docx` | Markdown with rich formatting |
| `.html` | `.md`, `.pdf`, `.txt` | Web page conversion via pypandoc |
| `.pdf` | `.txt`, `.md`, `.docx`, `.epub` | Text extraction via pdfminer/pdf2docx |
| `.docx` | `.pdf`, `.txt`, `.md` | Microsoft Word document conversion |
| `.odt` | `.docx`, `.pdf` | OpenDocument format via odfpy |
| `.rtf` | `.txt`, `.md` | Rich Text Format conversion |
| `.epub` | `.pdf`, `.md` | E-book format via ebooklib |
| `.mobi` | `.pdf`, `.epub` | Kindle format conversion |
| `.pptx` | `.pdf` | PowerPoint presentations |
| `.mdx` | `.html`, `.pdf` | Extended Markdown conversion |

**Total:** 11 formats, 28 conversion paths

### 🖼️ 2. Images

**Purpose:** Photos, illustrations, icons, vector graphics, and professional image formats.  
**Libraries:** `Pillow`, `pillow-heif`, `cairosvg`, `rawpy`, `psd-tools`, `imageio`

**Supported Formats (23):**  
`jpg`, `jpeg`, `png`, `webp`, `bmp`, `gif`, `tiff`, `ico`, `svg`, `heic`, `avif`, `psd`, `raw`, [`.cr2`, `.nef`, `.arw`, `.raf`, `.orf`, `.rw2`, `.pef`, `.dng`]
, `exr`, `tga` 

**Detailed Conversion Support:**

| From Format | Convert To | Notes |
|-------------|------------|-------|
| `.jpg` / `.jpeg` | `.png`, `.webp`, `.bmp`, `.tiff`, `.gif` | Standard photo format conversion |
| `.png` | `.jpg`, `.webp`, `.bmp`, `.tiff` | Lossless format with transparency |
| `.webp` | `.jpg`, `.png`, `.tiff` | Next-gen web image format |
| `.gif` | `.png`, `.jpg` | Static frame extraction |
| `.bmp` | `.jpg`, `.png` | Legacy Windows bitmap |
| `.tiff` | `.jpg`, `.png`, `.webp` | Multi-page support available |
| `.ico` | `.jpg`, `.png` | Icon file conversion |
| `.svg` | `.png`, `.pdf`, `.jpg` | Vector to raster via CairoSVG |
| `.heic` / `.avif` | `.jpg`, `.png`, `.webp` | Modern Apple/web formats |
| `.psd` | `.jpg`, `.png` | Photoshop layered export |
| `.raw` / `.cr2` / `.nef` / `.arw` / `.raf` / `.orf` / `.rw2` / `.pef` / `.dng`| `.tiff`, `.jpg` | Camera raw formats via rawpy |
| `.exr` | `.jpg`, `.png`, `.tiff` | High dynamic range images |
| `.tga` | `.jpg`, `.png` | Targa image format |

**Total:** 23 formats, 37 conversion paths

### 🎧 3. Media (Audio + Video)

**Purpose:** Music, voice recordings, video clips, animations, and multimedia content.  
**Libraries:** `ffmpeg-python`, `moviepy`, `pydub`

**Supported Formats (20):**  
**Audio (10):** `mp3`, `wav`, `ogg`, `flac`, `aac`, `m4a`, `opus`, `wma`, `aiff`, `wv`  
**Video (9):** `mp4`, `avi`, `mov`, `mkv`, `webm`, `flv`, `wmv`, `m2ts`, `ts`

**Detailed Conversion Support:**

#### Audio Conversions

| From Format | Convert To | Notes |
|-------------|------------|-------|
| `.mp3` | `.wav`, `.ogg`, `.flac`, `.aac`, `.m4a` | Universal audio format |
| `.wav` | `.mp3`, `.ogg`, `.flac`, `.aac` | Uncompressed high fidelity |
| `.flac` | `.mp3`, `.wav`, `.ogg` | Lossless compression |
| `.ogg` | `.mp3`, `.wav` | Open-source Vorbis format |
| `.aac` / `.m4a` | `.mp3`, `.wav` | Advanced Audio Coding |
| `.opus` | `.mp3`, `.wav`, `.ogg` | Modern low-latency codec |
| `.wma` | `.mp3`, `.wav` | Windows Media Audio |
| `.aiff` | `.wav`, `.mp3` | Apple audio format |
| `.wv` | `.wav`, `.flac` | WavPack lossless |

#### Video Conversions

| From Format | Convert To | Notes |
|-------------|------------|-------|
| `.mp4` | `.avi`, `.mov`, `.mkv`, `.webm`, `.gif` | Universal video format |
| `.mp4` | `.mp3`, `.wav` | Audio extraction from video |
| `.webm` | `.mp4`, `.mov`, `.avi` | Web-optimized format |
| `.mov` | `.mp4`, `.webm` | Apple QuickTime format |
| `.mkv` | `.mp4`, `.webm` | High-quality Matroska container |
| `.avi` | `.mp4`, `.webm`, `.mp3` | Legacy video format |
| `.flv` | `.mp4`, `.webm` | Flash Video conversion |
| `.wmv` | `.mp4`, `.webm` | Windows Media Video |
| `.m2ts` / `.ts` | `.mp4`, `.mkv` | Transport stream formats |
| `.gif` (animated) | `.mp4` | Animation to video conversion |

**Total:** 19 formats, 51 conversion paths

### 🗜️ 4. Archives

**Purpose:** Compressed multi-file packages for storage and distribution.  
**Libraries:** `shutil`, `py7zr`, `patool`, `tarfile`, `gzip`, `bz2`, `lzma`

**Supported Formats (10):**  
`zip`, `tar`, `tar.gz`, `tar.bz2`, `tar.xz`, `gz`, `bz2`, `xz`, `7z`, `rar`

**Detailed Conversion Support:**

| From Format | Convert To | Notes |
|-------------|------------|-------|
| `.zip` | `.tar`, `.gz`, `.tar.gz`, `.7z` | Universal archive format |
| `.tar` | `.zip`, `.gz`, `.7z` | Unix tape archive |
| `.tar.gz` | `.zip`, `.7z` | Gzip-compressed tar |
| `.tar.bz2` | `.zip`, `.tar.gz` | Bzip2-compressed tar |
| `.tar.xz` | `.zip`, `.tar.gz` | XZ-compressed tar |
| `.gz` | `.zip`, `.tar` | Single-file gzip compression |
| `.bz2` | `.zip`, `.tar` | Single-file bzip2 compression |
| `.xz` | `.zip`, `.tar` | Single-file XZ compression |
| `.7z` | `.zip`, `.tar` | High-compression 7-Zip format |
| `.rar` | `.zip`, `.tar` | WinRAR extraction via patool |

**Total:** 10 formats, 23 conversion paths 

### 📊 5. Data

**Purpose:** Structured, machine-readable data for analytics, databases, and software integration.  
**Libraries:** `pandas`, `pyyaml`, `json`, `xmltodict`, `openpyxl`, `pyarrow`

**Supported Formats (10):**  
`csv`, `json`, `yaml`, `yml`, `xlsx`, `parquet`, `xml`, `ndjson`, `tsv`, `feather`

**Detailed Conversion Support:**

| From Format | Convert To | Notes |
|-------------|------------|-------|
| `.csv` | `.json`, `.xlsx`, `.yaml`, `.parquet`, `.tsv` | Comma-separated values |
| `.json` | `.csv`, `.yaml`, `.ndjson` | JavaScript Object Notation |
| `.yaml` / `.yml` | `.json` | Human-readable config format |
| `.xlsx` | `.csv`, `.json`, `.parquet` | Excel spreadsheet via openpyxl |
| `.parquet` | `.csv`, `.feather`, `.json` | Columnar storage via pyarrow |
| `.xml` | `.json`, `.csv` | Extensible Markup Language |
| `.ndjson` | `.json`, `.csv` | Newline-delimited JSON |
| `.tsv` | `.csv`, `.json` | Tab-separated values |
| `.feather` | `.csv`, `.parquet` | Fast binary columnar format |

**Total:** 10 formats, 24 conversion paths 

### 🧩 Summary

| Category | Formats |
|----------|---------|
| 📄 Documents | 11 |
| 🖼️ Images | 23 | 
| 🎧 Media | 19 | 
| 🗜️ Archives | 10 | 
| 📊 Data | 10 | 

**Total unique formats:** 73  
**Total conversion paths:** 163 
**Powered by:** 100% free Python libraries

## 🛠️ Teck Stack
- **Frontend**: React + TailwindCSS
- **Backend**: Python (FASTAPI)
- **Convertion Tool** (open-source, no paid APIs)

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=react,tailwindcss,js,fastapi,python"/>
  </a>
</p>

## 🚀 Setup and Installation

### Prerequisites
- Option A: Docker + Docker Compose
- Option B (manual): Node.js (v18 or higher) + Python (3.10+)

### Docker
```bash
docker compose up --build
```

##### Ports
```
App (frontend): http://localhost:3000
Backend: http://localhost:8001
Backend docs (from frontend proxy): http://localhost:3000/docs
```

### Manual Setup
#### 1. Clone Repo
```bash
git clone https://github.com/ThangHoang54/FlexiFile.git
cd FlexiFile
```
#### 2. Backend Setup (FastAPI)
```bash
cd backend
python -m venv venv # Create and activate a virtual environment
source venv/bin/activate  # (Window: .\venv\Scripts\Activate.ps1)
pip install -r .\requirements.txt # Install Python dependencies
playwright install

python main.py # Run the backend server
#or
uvicorn main:app --host 0.0.0.0 --port 8001 --reload

deactivate # deactivate venv
```
##### Dependencies (requirement.txt)
```txt
# --- Core backend ---
fastapi               # High-performance web framework
uvicorn               # ASGI server for running FastAPI
gunicorn              # Production WSGI/ASGI process manager
pydantic              # Data validation and type management
pydantic_settings      # Manage environment settings with Pydantic

# --- File upload & response handling ---
python-multipart       # Handle multipart file uploads in FastAPI
aiofiles               # Asynchronous file I/O support

# --- Document conversions ---
pypandoc               # Convert documents via Pandoc (docx, pdf, md, txt)
python-docx            # Read/write DOCX files
docx2pdf               # Convert DOCX → PDF
pdf2docx               # Convert PDF → DOCX
pypdf                  # Manipulate and extract data from PDFs
PyMuPDF                # Lightweight PDF and image rendering
fpdf                   # Simple PDF generation
reportlab              # Advanced PDF creation and layout
playwright             # Headless browser automation (used for HTML→PDF)
markdown-it-py         # Markdown parser
linkify-it-py          # Detect and link URLs in text
beautifulsoup4         # Parse and clean up HTML content

# --- Image conversions ---
pillow                 # Core image processing library
wand                   # ImageMagick bindings for complex image ops
OpenEXR                # Read/write EXR image format
Imath                  # Math library for OpenEXR
numpy                  # Array and image data handling
pillow-heif            # HEIF/HEIC image support
psd-tools              # Read Photoshop (PSD) files
rawpy                  # Decode RAW camera files

# --- Media conversions ---
ffmpeg-python          # FFmpeg wrapper for audio/video conversion

# --- Archive conversions ---
py7zr                  # Handle 7z archives
rarfile                # Handle RAR archives

# --- Data conversions ---
pandas                 # Data analysis and table manipulation
pyarrow                # Columnar data and parquet format
fastparquet            # Parquet file support
openpyxl               # Excel (XLSX) read/write
lxml                   # Fast XML and HTML parsing
pyyaml                 # YAML file parsing

# --- Utility / internal ---
python-dotenv          # Load environment variables from .env files

```

#### 3. Frontend Setup (React + Tailwind)
```bash
cd frontend/flexifile
npm install
npm run dev
```

### 📧 EmailJS Setup (Required for Subscription Feature)

To enable email functionality (e.g., sending a welcome email after subscription), you must set up your own EmailJS credentials.

**Step 1** — Create a .env file
Create a file named `.env` in the root directory (inside the `frontend/flexifile/` folder, outside the `src` folder), then add the following:
```.env
VITE_EMAIL_JS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
```
**Step 2** — Connect Keys in `frontend/flexifile/src/hooks/emailJS.js`
Make sure these environment variables are correctly referenced in the file on line 4 :

```javascript
emailjs.init(import.meta.env.VITE_EMAIL_JS_PUBLIC_KEY);
```
and line 15:
```javascript
await emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, emailParams);
```

> **Importance Notes (Vite + React)**
>> In **Vite + React**, environment variables must:
> - Begin with `VITE_`
> - Be accessed using the **exact same names** inside `import.meta.env`
> - Restart the dev server after modifying `.env` so changes take effect.

### Local link
```bash
Frontend: http://localhost:5173
Backend: http://localhost:8001
```

## 🔄 Quick Start Guide (Usage)
🎯 **Quick Start Guide**
1. **Open** the FlexiFile web app in your browser.  
2. **Select** the target format you want to convert to.  
3. **Upload** your file — simply drag and drop, or click to select from your device.  
4. **Start** the conversion and wait a few moments while FlexiFile processes your file.  
5. **Download** the converted file instantly once it’s ready. 

## 📂 Pages Overview (Routes)

The application is organized into a cohesive, easy-to-navigate site structure:

| Page Path | Purpose |
| :--- | :--- |
| **`/`** | **Homepage**: Introduces FlexiFile with a clean hero section, key highlights, and call-to-action to start file conversions. |
| **`/convert`** | **File Conversion Page**: Core functionality where users can upload and convert files between multiple formats. |
| **`/discover`** | **Discover Page**: Showcases document format comparisons, guides, and insights about different file types and conversion workflows. |
| **`/help`** | **Help & Support Page**: Provides FAQs, troubleshooting tips, and guidance on how to use FlexiFile effectively. |
| **`\*`** | **404 Not Found Page**: A custom, friendly error page with themed illustration and navigation back to the main site. |

## 🌐 Deployed Web URL

FlexiFile URL: [FlexiFile](https://flexifile-uh6s.onrender.com/)

## 📹 Video Demonstration

**Demo video link** (<= 2 minutes): [FlexiFile-Demo](https://youtube/we)


## 👨‍💻 Author
**Hoang Minh Thang**
- 💼 LinkedIn: [@MinhThangHoang](www.linkedin.com/in/thanghoangm54)
- 🐙 GitHub: [@ThangHoang](https://github.com/ThangHoang54)

## 📄 License
Distributed under the MIT License. See LICENSE for more information.

## 🙌 Acknowledgements
This project relies on the work of several exellent open-sourse tool
- **FastAPI**, **React & TailwindCSS**
- The Python community for its amazing ecosystem
___
