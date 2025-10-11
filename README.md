#  <img src="/frontend/flexifile/public/FlexiFile-Logo.png" width="46px"/> FlexiFile

**FlexiFile** was built to address the frustration many users face with online file converters — hidden limits, paywalls, watermarks, and unclear data practices that turn a simple conversion into a barrier. With **students, professionals, and small businesses** needing quick, reliable, and secure file conversion daily, there’s a clear opportunity for a **transparent alternative**. 

FlexiFile fills this gap by offering a **free, web app** (React + Tailwind frontend, FastAPI backend) that converts **documents, images, audio, and video** without paid APIs, hidden restrictions, or watermarks. This approach makes file conversion **accessible, trustworthy, and extensible**, while also creating space for **community-driven growth and innovation**.

___

## ✨ Features - What user can do ?

- 📂 **Convert Files Instantly** — Upload and convert between DOCX, PDF, TXT, and Markdown formats.  
- 🖼️ **Transform Images Easily** — Change image types like JPG, PNG, WebP, and GIF with just one click.  
- 🎧 **Convert Media Files** — Turn MP4 into MP3 or switch between AVI and MP4 seamlessly.  
- 🧭 **Discover Useful Articles** — Explore long-form content that explains supported formats, best practices, and conversion tips.  
- 📬 **Subscribe for Updates** — Receive a warm welcome email and stay informed with FlexiFile’s latest features.  
- ❓ **Find Quick Answers** — Browse the FAQ page to solve common questions and learn how to make the most of FlexiFile.  
- 🔒 **Enjoy Secure & Temporary Storage** — Your uploaded files are automatically deleted after 30 minutes to ensure privacy.  
- ⚡ **Experience a Fast & Ad-Free Platform** — No login, no distractions — just smooth, efficient file conversion.

___

## 🛠️ Teck Stack
- **Frontend**: React + TailwindCSS
- **Backend**: Python (FASTAPI)
- **Convertion Tool** (open-source, no paid APIs):
  - [LibreOffice]() -> Document conversion
  - [Pandoc]() -> Text/Markdown/RIF conversion
  - [ImageMagic]() / [Pillow]() -> Image conversions
  - [FFmeg]() -> Audio/Video conversions
  - Python built-in `zipfile`,`tarfile`, `gzip` -> Archives

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=react,tailwindcss,js,fastapi,python"/>
  </a>
</p>

___

## 🚀 Geting Started

### 1. Clone Repo
```bash
git clone https://github.com/ThangHoang54/FlexiFile.git
cd filemorph
```

### 2. Backend Setup (FastAPI)
```bash
cd backend
python -m venv vern
source venv/bin/activate  # (Window: venv\Scripts\activate)
pip install -r requirement.txt
python main.py
uvicorn main:app --reload --port 8001 # (start FastAPI on port 8000)

```
##### Dependencies (requirement.txt)
```txt
fastapi
uvicorn
pydantic
ffmpeg-python        # correct for Python wrapper of ffmpeg
python-multipart     # correct
pylibreoffice        # instead of "libreoffice"
wand                 # instead of "imagemagic" (Python bindings for ImageMagick)
pypandoc             # instead of "pandox" (Python bindings for Pandoc)
pillow               
```
(Make sure you also install `ffmeg`, `libreoffice`, `imagemagic`, `pandox` on your system)

### 3. Frontend Setup (React + Tailwind)
```bash
cd frontend
npm install
npm run dev
```
___

> **Tip:**  
> In **Vite + React**, environment variables must:
> - Begin with `VITE_`
> - Be accessed using the **exact same names** inside `import.meta.env`

## Deployed Web URL

___

## Demo Video

**Demo video link** (<= 2 minutes): [FlexiFile-Demo](https://youtube/we)

___

## 🔄 How to Use FlexiFile

1. **Open** the FlexiFile web app in your browser.  
2. **Select** the target format you want to convert to.  
3. **Upload** your file — simply drag and drop, or click to select from your device.  
4. **Start** the conversion and wait a few moments while FlexiFile processes your file.  
5. **Download** the converted file instantly once it’s ready. 
___

## 🙌 Acknowledgements
This project relies on the work of several exellent open-sourse tool
- **FastAPI**, **React & TailwindCSS**
- **FFmeg**, **LibreOffice**, **Pandoc**, **ImageMagick/Pillow**
- The Python community for its amazing ecosystem
___