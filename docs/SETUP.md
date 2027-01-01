# Setup Guide

This guide covers running FlexiFile locally with Docker Compose or as separate backend and frontend processes.

## Prerequisites

- **Docker setup:** Docker and Docker Compose.
- **Manual setup:**
  - Python 3.12+ (matches `backend/.python-version`)
  - Node.js 24+ (matches `frontend/package.json`)
  - Redis (optional for standalone API testing; required for background worker queue mode)
  - System tools for media/document conversions: `ffmpeg` and `pandoc` on your `PATH`

## Option A: Docker (recommended)

```bash
git clone https://github.com/ThangHoang54/FlexiFile.git
cd FlexiFile
docker compose up --build
```

Default local URLs:
- Web app: `http://localhost:3000`
- Backend API: `http://localhost:8001`
- OpenAPI docs: `http://localhost:8001/docs`

## Option B: Manual setup

### 1. Clone the repository

```bash
git clone https://github.com/ThangHoang54/FlexiFile.git
cd FlexiFile
```

### 2. Backend (FastAPI)

Create a virtual environment and install dependencies:

**Windows (PowerShell):**
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
playwright install
```

**macOS / Linux:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
playwright install
```

Copy `backend/.env.example` to `backend/.env` and adjust values as needed. Minimal local configuration:

```env
APP_ENV=development
HOST=0.0.0.0
PORT=8001
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173

STORAGE_BACKEND=local
STORAGE_ROOT=storage
MAX_FILE_SIZE_MB=100
FILE_TTL_MINUTES=30
CONVERSION_TIMEOUT_SECONDS=120

REDIS_URL=redis://localhost:6379/0

# Optional integrations (disabled by default)
EMAILJS_ENABLED=false
GROQ_ENABLED=false
```

Start the API server:

```bash
python main.py
```

The API listens on `http://localhost:8001` and serves interactive docs at `http://localhost:8001/docs`.

### 3. Frontend (React + Vite)

Open a second terminal:

```bash
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env` with public build-time values only:

```env
VITE_BACKEND_BASEURL=
VITE_BACKEND_LOCAL_BASEURL=http://localhost:8001/api
VITE_CLOUDINARY_BASE=
```

Never put private secrets in `VITE_*` variables. Vite inlines them into the public JavaScript bundle.

Start the dev server:

```bash
npm run dev
```

Make sure the frontend origin (`http://localhost:3000` or `http://localhost:5173`) is listed in `ALLOWED_ORIGINS` in `backend/.env` to avoid CORS errors.

## Verifying the setup

1. Open `http://localhost:8001/docs` to confirm the backend responds.
2. Open the frontend URL printed by Vite and run a sample conversion (for example, PNG to WebP or CSV to JSON).
3. Run `npm run lint` and `npm run build` inside `frontend/`, or `pytest` inside `backend/`, to verify your environment.

For full environment variable reference, see [CONFIGURATION.md](CONFIGURATION.md).

---

[Back to README](../README.md) · [Supported Formats](FORMATS.md)
