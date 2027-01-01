# FlexiFile Repository & Infrastructure Audit Report (FF-001)

> **Issue:** #17 (`FF-001 - Audit existing repository and infrastructure`)  
> **Baseline branch:** `dev`  
> **Scope:** Read-only architectural and infrastructure baseline audit. No application behavior is modified by this report.

---

## 1. Application Entry Points

### Backend (`backend/`)
- **ASGI Application Entry Point:** `backend/main.py`
  - Calls `configure_logging()` (`backend/app/core/logging.py`), creates `FastAPI(title=settings.APP_NAME, version=settings.APP_VERSION, lifespan=lifespan)`.
  - Attaches `CORSMiddleware` using `settings.ALLOWED_ORIGINS`.
  - Registers a global `@app.exception_handler(BaseAppException)` mapping `UNSUPPORTED_FORMAT` (422), `PAYLOAD_TOO_LARGE` (413), `CONVERSION_FAILED` (500), and `STORAGE_ERROR` (500) to `{error, message, cause?, valid_example?}`.
  - Mounts 10 routers under `API_PREFIX = "/api"` (`backend/app/core/constants.py`): `health`, `stats`, `document`, `image`, `media`, `archive`, `data`, `download`, `subscribe`, and `chat` (at `/api/chat`).
  - Exposes `GET /` returning `GlobalSuccessResponse`.
  - Local dev runner via `uvicorn.run("main:app", host=settings.HOST, port=settings.PORT, reload=settings.DEBUG)`.
- **Production Server Config:** `backend/gunicorn_conf.py`
  - Runs `gunicorn -c gunicorn_conf.py main:app` using `uvicorn.workers.UvicornWorker`.
  - Defaults: `PORT=8001`, `WEB_CONCURRENCY=1`, `GUNICORN_TIMEOUT=600`, `GUNICORN_GRACEFUL_TIMEOUT=60`, `GUNICORN_MAX_REQUESTS=50`, `GUNICORN_MAX_REQUESTS_JITTER=10`.
- **Lifecycle Hooks:** `backend/app/core/lifespan.py`
  - Creates `UPLOAD_DIR` and `OUTPUT_DIR` on startup and launches an in-process `asyncio.create_task(cleanup_expired_files())`.

### Frontend (`frontend/`)
- **HTML Entry:** `frontend/index.html`
- **JS Entry Point:** `frontend/src/main.jsx`
  - Mounts `<App />` wrapped in `StrictMode`, `BrowserRouter`, and `AppProvider` (`frontend/src/core/context/AppContext.jsx`).
- **Root Router & Layout:** `frontend/src/App.jsx`
  - Routes: `/`, `/convert`, `/discover` (nested: `documents`, `images`, `media`, `archives`, `data`), `/help`, `/privacy`, `/terms`, `/security`, and `*` (`NotFoundPage`).
  - Lazy-loads `ChatWidget` and feature pages; mounts `Navigation`, `UniversalDropOverlay`, `SupportToast`, `SupportModal`, `@vercel/analytics`, and `Footer`.
- **Build Tooling:** `frontend/vite.config.js` (Vite 8, React 19, Tailwind CSS v4, dev server on `0.0.0.0:3000`, `dist/` output).

---

## 2. API Routes & Conversion Modules

### Backend API Routes (`backend/app/presentation/api/routes/`)
| Route File | Endpoints (mounted under `/api`) | Notes |
|------------|----------------------------------|-------|
| `health.py` | `GET /api/health` | Returns raw `{"status": "ok"}` |
| `stats.py` | `GET /api/stats` | Returns raw `StatsResponse` (not wrapped in `GlobalSuccessResponse`) |
| `document.py` | `GET /api/formats/document`, `POST /api/convert/document` | Imports `DocumentConverter` directly |
| `image.py` | `GET /api/formats/image`, `POST /api/convert/image` | Imports `ImageConverter` directly |
| `media.py` | `GET /api/formats/media`, `POST /api/convert/media` | Imports `MediaConverter` directly |
| `archive.py` | `GET /api/formats/archive`, `POST /api/convert/archive` | Imports `ArchiveConverter` directly |
| `data.py` | `GET /api/formats/data`, `POST /api/convert/data` | Imports `DataConverter` directly |
| `download.py` | `GET /api/download/{job_id}` | Reads `Path(settings.OUTPUT_DIR) / job_id` directly and schedules delayed purge |
| `subscribe.py` | `POST /api/subscribe` | Calls EmailJS REST API directly via `httpx.AsyncClient` |
| `chat.py` | `POST /api/chat` | Streams SSE (`text/event-stream`) from Groq via `chat_manager.py` |

### Conversion Modules & Supported Formats
- **Architecture:** `ConversionManager` (`backend/app/business/managers/conversion_manager.py`) -> `ConverterAdapter` (`backend/app/infrastructure/converters/converter_adapter.py`) -> `LegacyModuleConverter` (`backend/app/infrastructure/converters/legacy.py`) -> legacy coroutine functions `convert_<src>_to_<dst>(input_path, output_path)`.
- **Categories & Legacy Implementations:**
  1. `document` — `backend/app/infrastructure/converters/document.py` -> `backend/app/infrastructure/legacy/document_utils.py` (Pandoc, LibreOffice, Calibre, Playwright, PyMuPDF, python-docx, pdf2docx, ReportLab, fpdf2)
  2. `image` — `backend/app/infrastructure/converters/image.py` -> `backend/app/infrastructure/legacy/img_utils.py` (Pillow, Wand/ImageMagick, OpenEXR, pillow-heif, psd-tools, rawpy, Inkscape)
  3. `media` — `backend/app/infrastructure/converters/media.py` -> `backend/app/infrastructure/legacy/media_utils.py` (FFmpeg via `ffmpeg-python`)
  4. `archive` — `backend/app/infrastructure/converters/archive.py` -> `backend/app/infrastructure/legacy/archive_utils.py` (`zipfile`, `tarfile`, `py7zr`, `rarfile`, `p7zip`, `unrar-free`)
  5. `data` — `backend/app/infrastructure/converters/data.py` -> `backend/app/infrastructure/legacy/data_utils.py` (Pandas, PyArrow, fastparquet, openpyxl, lxml, PyYAML)
- **Hybrid Client-Side Conversion:** `frontend/src/features/convert/utils/localConverter.js` handles lightweight local browser conversions where supported, falling back to backend API calls via `frontend/src/features/convert/api/conversionClient.js`.
- **Format Catalog:** `docs/FORMATS.md` documents 73 formats across 163 conversion paths.

---

## 3. Docker, Compose & Deployment Configuration Audit

| File | Current Configuration | Findings / Issues |
|------|-----------------------|-------------------|
| `docker-compose.yml` | Backend context `./backend`; Frontend context `./frontend/flexifile`; `VITE_BACKEND_BASEURL: ""` | **Broken build context:** `./frontend/flexifile` does not exist; actual path is `./frontend`. No Redis or worker services yet. No persistent/shared volume configured. |
| `render.yaml` | Backend `rootDir: backend`, `gunicorn main:app ... --workers 4`; Frontend `rootDir: frontend/flexifile` | **Broken rootDir:** `frontend/flexifile` does not exist (actual: `frontend`). Also bypasses `gunicorn_conf.py` and hardcodes `--workers 4` on `plan: free` (high OOM risk for FFmpeg/Playwright). |
| `backend/Dockerfile` | `FROM python:3.13-slim-bookworm`, installs apt tools + `requirements.txt` + Playwright Chromium, runs `gunicorn -c gunicorn_conf.py main:app` | Python version mismatch: Dockerfile uses `3.13`, `backend/.python-version` specifies `3.12`, `backend/pyproject.toml` declares `>=3.12` with `dependencies = []` (dependencies only live in `requirements.txt`). |
| `frontend/Dockerfile` | Multi-stage `node:24-alpine` -> `nginx:1.27-alpine` | Declares legacy/sensitive build `ARG`/`ENV`s (`VITE_API_SECRET_CLOUDINARY`, `VITE_API_KEY_CLOUDINARY`, `VITE_EMAILJS_*`) that should not exist in frontend builds. |
| `frontend/nginx.conf` | Serves `/usr/share/nginx/html` with SPA fallback; all `location` proxy blocks are commented out | When `docker-compose.yml` sets `VITE_BACKEND_BASEURL=""`, same-origin `/api/*` requests hit Nginx SPA fallback instead of proxying to `backend:8001`. |
| `frontend/vercel.json` | SPA rewrite `/(.*) -> /index.html` | Valid for static SPA hosting on Vercel. |
| `.github/workflows/deploy.yml` | Runs on PR merge to `main`, detects `frontend/` vs `backend/` changes, triggers Vercel/Render webhooks | No automated CI test/lint workflow on pull requests yet (planned in `FF-043`). |

---

## 4. Environment Variables Classification

### Backend Runtime Variables (`backend/app/core/config.py`, `backend/gunicorn_conf.py`, `backend/.env.example`)
| Variable | Current Status in Code | Recommended Classification | Notes |
|----------|------------------------|----------------------------|-------|
| `APP_NAME`, `APP_VERSION`, `DEBUG`, `HOST`, `PORT` | Optional (defaults) | Optional (runtime) | `DEBUG` defaults `False`, `PORT` defaults `8001` |
| `ALLOWED_ORIGINS` | Optional (default list) | Required in production | Comma-separated CORS origins |
| `UPLOAD_DIR`, `OUTPUT_DIR` | Optional (`storage/uploads`, `storage/outputs`) | Optional (runtime) | Will be unified under `STORAGE_ROOT` / `STORAGE_BACKEND` |
| `MAX_FILE_SIZE_MB`, `FILE_TTL_MINUTES`, `CONVERSION_TIMEOUT_SECONDS` | Optional (100, 30, 120) | Optional (runtime) | Shared by API and future workers |
| `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY` | **Required (crashes startup if missing)** | **Optional integration** | Should only be required when EmailJS integration is enabled |
| `GROQ_API_KEY` | **Required (crashes startup + import-time client init)** | **Optional integration** | `groq_adapter.py` instantiates `AsyncGroq` at module import time |
| `WEB_CONCURRENCY`, `GUNICORN_TIMEOUT`, `GUNICORN_GRACEFUL_TIMEOUT`, `GUNICORN_MAX_REQUESTS`, `GUNICORN_MAX_REQUESTS_JITTER` | Optional (`os.getenv` in `gunicorn_conf.py`) | Optional (runtime) | Not yet documented in `backend/.env.example` |
| Root `.env.example` | **Missing** | Required (planned in `FF-003`) | Only `backend/.env.example` and `frontend/.env.example` exist |

### Frontend Build-Time Variables (`frontend/.env.example`, `frontend/Dockerfile`, `frontend/src/`)
| Variable | Used In Source? | Classification | Findings |
|----------|-----------------|----------------|----------|
| `VITE_BACKEND_BASEURL` | Yes (`api.js`) | Optional (build-time, public) | Primary backend API base URL |
| `VITE_BACKEND_DEPLOY_BASEURL` | Yes (`api.js`, `useConversionJob.js`) | Optional (build-time, public) | Fallback deployed API URL |
| `VITE_BACKEND_LOCAL_BASEURL` | Yes (`api.js`, `useConversionJob.js`) | Optional (build-time, public) | Fallback local dev API URL |
| `VITE_CLOUDINARY_BASE` | Yes (`discover/data/*Article.js`) | Optional (build-time, public) | Public CDN base URL |
| `VITE_KOFI_URL`, `VITE_MOMO_QR_URL`, `VITE_VIETQR_*` | Yes (`support.js`) | Optional (build-time, public) | Support modal public URLs / bank info |
| `VITE_API_KEY_CLOUDINARY`, `VITE_API_SECRET_CLOUDINARY` | **No** | **REMOVE (Security Risk)** | Declared in `frontend/Dockerfile` and `docs/SETUP.md`; secrets must never be exposed in `VITE_*` bundles |
| `VITE_EMAIL_JS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` | **No** | **REMOVE (Legacy)** | EmailJS was already moved to backend `/api/subscribe`, but ARGs remain in `frontend/Dockerfile` |

---

## 5. Storage, Cleanup & Background Processing Review

1. **Upload & Output Storage (`backend/app/infrastructure/storage/file_store.py`):**
   - Saves uploads to `{UPLOAD_DIR}/{job_id}/{upload_file.filename}`. Using raw user-provided filenames directly in filesystem paths introduces path-traversal risk and couples storage layout to user input.
   - Output paths are generated by `get_output_path()` as `{OUTPUT_DIR}/{job_id}/{original_filename}_flexifile_converted_{suffix}`.
   - No provider-independent `StorageService` abstraction exists; `ConverterAdapter`, `ConversionManager`, and `download.py` depend directly on local `Path` objects.
2. **File Cleanup (`backend/app/infrastructure/storage/cleanup.py` & `backend/app/presentation/api/routes/download.py`):**
   - `cleanup_expired_files()` runs inside the FastAPI event loop (`lifespan.py`) every 60 seconds, deleting job directories older than `FILE_TTL_MINUTES`.
   - `download.py` schedules a FastAPI `BackgroundTasks` retry loop (`_purge_job_data_delayed`, 5 retries × 2s) to delete both `output_dir` and `upload_dir` right after download.
   - In multi-worker Gunicorn or separate worker deployments, in-process background tasks and local container directories will not coordinate cleanly without a shared volume and dedicated cleanup/worker architecture.
3. **Synchronous Conversion Execution (`backend/app/business/managers/conversion_manager.py`):**
   - `POST /api/convert/{category}` currently executes the entire conversion inline before returning the HTTP response (`status: "completed"`). Long-running conversions (FFmpeg, LibreOffice, Playwright) tie up API worker slots and risk HTTP/proxy timeouts.
4. **In-Memory Metrics (`backend/app/business/stats.py`):**
   - Conversion counts are stored in process-local Python globals protected by `asyncio.Lock`. Counts reset on restart and are not shared across multiple Gunicorn workers.

---

## 6. Documentation vs Implementation Inconsistencies

| Area | Documentation | Actual Implementation | Affected Files |
|------|---------------|-----------------------|----------------|
| API base prefix | `backend/docs/API.md` specifies `/api/v1` | `API_PREFIX = "/api"` | `backend/docs/API.md`, `backend/app/core/constants.py` |
| `download_url` format | `API.md` shows `/api/v1/download/{job_id}` | `ConversionManager` returns `/download/{job_id}` (missing `/api`) | `backend/app/business/managers/conversion_manager.py`, `backend/docs/API.md` |
| Health & Stats shapes | `API.md` claims `GlobalSuccessResponse` | `health.py` returns `{"status": "ok"}`; `stats.py` returns raw `StatsResponse` | `backend/app/presentation/api/routes/health.py`, `stats.py`, `backend/docs/API.md` |
| Check-audio endpoint | `conversionClient.js` calls `POST /convert/check-audio` | Endpoint does not exist in backend routes | `frontend/src/features/convert/api/conversionClient.js`, `backend/app/presentation/api/routes/media.py` |
| Output filename format | `backend/docs/OPERATIONS.md` states `output.<ext>` | `file_store.py` writes `{stem}_flexifile_converted_.{ext}` | `backend/docs/OPERATIONS.md`, `backend/app/infrastructure/storage/file_store.py` |
| `.env` loading path | `OPERATIONS.md` says "root `.env` file" | `config.py` loads `.env` relative to `backend/` CWD | `backend/docs/OPERATIONS.md`, `backend/app/core/config.py` |
| Frontend `.env` guide | `docs/SETUP.md` says "Create a `.env` file inside `backend/`" under Frontend Setup, includes `VITE_API_SECRET_CLOUDINARY`, references `CLIENT_URL` | Frontend reads `frontend/.env`; backend uses `ALLOWED_ORIGINS` (not `CLIENT_URL`) | `docs/SETUP.md`, `backend/app/core/config.py` |
| N-Tier layer boundaries | `backend/docs/ARCHITECTURE.md` says Presentation only calls Business | All 5 category routes directly import `app.infrastructure.converters.*`; `download.py` accesses filesystem directly | `backend/app/presentation/api/routes/{document,image,media,archive,data,download}.py` |
| Root `.gitignore` | Has section headers for Python/venv/OS with no patterns underneath | Actual Python patterns only exist in `backend/.gitignore` | `.gitignore`, `backend/.gitignore` |

---

## 7. Recommended Changes (Mapped to Roadmap)

1. **`FF-002` (Module Boundaries):** Refactor backend incrementally into clean top-level modules (`api`, `core`, `services`, `storage`, `queue`, `schemas`, `converters`, `worker`), removing direct route-to-converter and route-to-filesystem coupling.
2. **`FF-003` (Environment Configuration):** Add root `.env.example`, separate API vs worker runtime settings from frontend build-time vars, make EmailJS/Groq optional with startup validation, and strip private/legacy `VITE_*` ARGs from `frontend/Dockerfile` and `docs/SETUP.md`.
3. **`FF-004` (API & Job Contracts):** Standardize shared Pydantic contracts (`JobId`, `JobStatus`, `ConversionRequest`, `JobCreateResponse`, `JobMetadata`, `WorkerTaskPayload`, `ConversionResult`, `ErrorResponse`) across API and worker with automated validation tests.
4. **`FF-005` (StorageService Abstraction):** Replace direct `file_store.py` / `Path` usage with a provider-independent `StorageService` interface and `LocalFilesystemStorageService` using generated opaque storage identifiers.
5. **Subsequent Issues (`FF-006`+ / `FF-034`–`FF-035`):** Fix `docker-compose.yml` (`./frontend`), `render.yaml` (`frontend`), and `frontend/nginx.conf` proxy blocks when introducing Redis, worker containers, and production Docker Compose.
