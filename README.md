<p align="center">
  <img src="frontend/public/FlexiFile-Logo.png" alt="FlexiFile Logo" width="200"/>
</p>

<h1 align="center">FlexiFile</h1>

<p align="center">
  <em>Free, open-source file conversion - no login, no watermarks.</em>
</p>

<p align="center">
  <a href="https://flexifile.vercel.app">
    <img src="https://img.shields.io/badge/Live%20App-flexifile.vercel.app-4f46e5?style=for-the-badge&logo=vercel&logoColor=white" alt="Live App"/>
  </a>
  <img src="https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge" alt="MIT License"/>
  <img src="https://img.shields.io/badge/Formats-73-f59e0b?style=for-the-badge" alt="73 Formats"/>
  <img src="https://img.shields.io/badge/Conversion%20Paths-163-3b82f6?style=for-the-badge" alt="163 Paths"/>
  <img src="https://img.shields.io/badge/Paid%20APIs-Zero-ef4444?style=for-the-badge" alt="Zero Paid APIs"/>
</p>

<p align="center">
  <a href="https://flexifile.vercel.app">🌐 Live App</a> ·
  <a href="docs/FORMATS.md">📋 Supported Formats</a> ·
  <a href="docs/SETUP.md">🛠️ Setup Guide</a> ·
  <a href="CITATION.md">📖 Cite This Project</a>
</p>


## 🧭 Overview

FlexiFile is a transparent, open-source alternative to paywalled file converters. It runs entirely on free Python libraries and handles **73 formats** across **163 conversion paths**, covering documents, images, audio, video, archives, and structured data.

| Category      | Formats | Conversion Paths |
|---------------|:-------:|:----------------:|
| 📄 Documents  | 11      | 28               |
| 🖼️ Images     | 23      | 37               |
| 🎬 Media      | 19      | 51               |
| 🗜️ Archives   | 10      | 23               |
| 📊 Data       | 10      | 24               |
| **Total**     | **73**  | **163**          |

## ✨ Features

| | |
|---|---|
| 🔓 **No login required** | Open the app and convert instantly |
| 🔒 **Privacy-first** | Files auto-deleted after 30 minutes |
| 🚫 **Ad-free & no paywalls** | Fully free with no hidden restrictions |
| 🌍 **73 formats supported** | Docs, images, audio, video, archives, data |
| 🤖 **AI Assistant** | Built-in chatbot powered by Groq to help you navigate conversions |
| 🐳 **Self-hostable** | Docker or manual setup in minutes |
| ⚡ **Fast conversions** | Powered by battle-tested open-source libraries |

## 🛠️ Tech Stack

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=react,tailwind,js,python,fastapi,docker"/>
  </a>
</p>

| Layer         | Technology                           |
|---------------|--------------------------------------|
| 🎨 Frontend   | React + Tailwind CSS                 |
| ⚙️ Backend    | Python + FastAPI                     |
| 🤖 AI Engine  | Groq API (llama3)                    |
| 🔄 Conversion | 100% free, open-source libraries     |
| 🚀 Deploy     | Vercel (frontend) · Render (backend) |

## 🚀 Quick Start

### 🐳 Docker (Recommended)

```bash
git clone https://github.com/ThangHoang54/flexifile.git
cd flexifile
docker compose up --build
```

| Service     | URL                         |
|-------------|---------------------------  |
| 🌐 App      | http://localhost:3000       |
| ⚙️ Backend  | http://localhost:8001       |
| 📖 API Docs | http://localhost:3000/docs  |

### 🔧 Manual Setup

See the full guide → [docs/SETUP.md](docs/SETUP.md)

## 🎯 How to Use

```
1. 🌐  Open   →  flexifile.vercel.app
2. 🎯  Pick   →  your target format
3. 📤  Upload →  drag & drop or click to browse
4. ⚙️  Wait   →  FlexiFile processes your file
5. 📥  Done   →  download the converted file instantly
```

## 📁 Project Structure

```
flexifile/
├── backend/              # FastAPI app & conversion logic
├── frontend/             # React + Tailwind CSS frontend
├── docs/
│   ├── FORMATS.md        # All supported formats & paths
│   └── SETUP.md          # Installation & configuration
├── docker-compose.yml    # Container orchestration
└── render.yaml           # Render deployment config
```

## 📚 Documentation

| Doc | Description |
|-----|-------------|
| [📋 `FORMATS.md`](docs/FORMATS.md) | All 73 formats, 163 conversion paths, and library references |
| [🛠️ `SETUP.md`](docs/SETUP.md) | Docker setup, manual install, and EmailJS configuration |
| [📖 `CITATION.md`](CITATION.md) | How to cite FlexiFile (APA, BibTeX, IEEE, Chicago) |

## 👨‍💻 Author

<p align="center">
  <a href="https://github.com/ThangHoang54">
    <img src="https://img.shields.io/badge/GitHub-ThangHoang54-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
  &nbsp;
  <a href="https://www.linkedin.com/in/thanghoangm54">
    <img src="https://img.shields.io/badge/LinkedIn-Hoang%20Minh%20Thang-0077b5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
</p>

## 📄 License

Distributed under the [MIT License](LICENCE). Free to use, modify, and distribute.

---

<p align="center">
  <sub>Built with ❤️ using 100% free, open-source tools · No paid APIs · No watermarks</sub>
</p>