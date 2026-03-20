# 🛠️ Setup Guide

<p>
  <img src="https://img.shields.io/badge/Node.js-≥18-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js ≥18"/>
  <img src="https://img.shields.io/badge/Python-≥3.10-3776ab?style=flat-square&logo=python&logoColor=white" alt="Python ≥3.10"/>
  <img src="https://img.shields.io/badge/Docker-supported-2496ed?style=flat-square&logo=docker&logoColor=white" alt="Docker"/>
</p>

---

## 📋 Prerequisites

| Option | Requirements |
|--------|-------------|
| 🐳 **Docker** | Docker + Docker Compose |
| 🔧 **Manual** | Node.js ≥ 18 · Python ≥ 3.10 |

---

## 🐳 Option A — Docker (Recommended)

```bash
git clone https://github.com/ThangHoang54/FlexiFile.git
cd FlexiFile
docker compose up --build
```

| Service     | URL                        |
|-------------|----------------------------|
| 🌐 App      | http://localhost:3000      |
| ⚙️ Backend  | http://localhost:8001      |
| 📖 API Docs | http://localhost:3000/docs |

---

## 🔧 Option B — Manual Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/ThangHoang54/FlexiFile.git
cd FlexiFile
```

### 2️⃣ Backend (FastAPI)

```bash
cd backend
python -m venv venv
source venv/bin/activate          # Windows: .\venv\Scripts\Activate.ps1
pip install -r requirements.txt
playwright install
uvicorn main:app --host 0.0.0.0 --port 8001 --reload
```

### 3️⃣ Frontend (React + Tailwind)

```bash
cd frontend/flexifile
npm install
npm run dev
```

| Service    | URL                   |
|------------|-----------------------|
| 🌐 App     | http://localhost:5173 |
| ⚙️ Backend | http://localhost:8001 |

---

## 📧 EmailJS Configuration

The newsletter subscription feature requires your own [EmailJS](https://www.emailjs.com/) credentials.

### Step 1 — Create `frontend/flexifile/.env`

```env
VITE_EMAIL_JS_PUBLIC_KEY=your_public_key
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
```

### Step 2 — Verify `src/hooks/emailJS.js`

```js
// Line 4 — init
emailjs.init(import.meta.env.VITE_EMAIL_JS_PUBLIC_KEY);

// Line 15 — send
await emailjs.send(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  emailParams
);
```

> ⚠️ **Vite env rules:** Variables must start with `VITE_` and be accessed via `import.meta.env`. Restart the dev server after editing `.env`.

---

## 📦 Key Backend Dependencies

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=python,fastapi" alt="Python, FastAPI"/>
  </a>
</p>

| Package         | Purpose                                    |
|-----------------|--------------------------------------------|
| `fastapi`       | 🌐 Web framework                           |
| `uvicorn`       | ⚡ ASGI server                             |
| `pypandoc`      | 📄 Document conversion via Pandoc          |
| `python-docx`   | 📝 DOCX read/write                         |
| `pdf2docx`      | 🔁 PDF → DOCX                              |
| `PyMuPDF`       | 🔍 PDF rendering & extraction              |
| `pillow`        | 🖼️ Core image processing                  |
| `pillow-heif`   | 📱 HEIC/HEIF image support                 |
| `rawpy`         | 📷 RAW camera file decoding                |
| `ffmpeg-python` | 🎬 Audio/video conversion                  |
| `py7zr`         | 🗜️ 7z archive support                     |
| `pandas`        | 📊 Data table manipulation                 |
| `pyarrow`       | 🏹 Parquet & columnar formats              |
| `playwright`    | 🌐 Headless browser (HTML → PDF)           |

---

<p align="center">
  <sub>← <a href="../README.md">Back to README</a> · <a href="FORMATS.md">📋 View Supported Formats</a></sub>
</p>