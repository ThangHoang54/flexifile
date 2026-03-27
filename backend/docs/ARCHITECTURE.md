# 🏗️ Backend Architecture

<p>
  <img src="https://img.shields.io/badge/Framework-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white"/>
  <img src="https://img.shields.io/badge/Language-Python%203.10+-3776ab?style=flat-square&logo=python&logoColor=white"/>
  <img src="https://img.shields.io/badge/Pattern-Layered%20Architecture-6366f1?style=flat-square"/>
  <img src="https://img.shields.io/badge/Server-Uvicorn%20%2F%20Gunicorn-4caf50?style=flat-square"/>
  <img src="https://img.shields.io/badge/Storage-Local%20%2B%20TTL%20Cleanup-f59e0b?style=flat-square"/>
</p>

> **Scope:** This document covers the `backend/` folder only.
> For project-wide context see the root [`README.md`](../README.md).

---

## 📑 Table of Contents

1. [Overview](#-overview)
2. [Folder Structure](#-folder-structure)
3. [Layer Breakdown](#-layer-breakdown)
4. [Request Lifecycle](#-request-lifecycle)
5. [Converter Design](#-converter-design)
6. [Storage & Cleanup](#️-storage--cleanup)
7. [API Reference](#-api-reference)
8. [Configuration](#️-configuration)
9. [Migration Map](#️-migration-map-old--new)
10. [Adding a New Converter](#-adding-a-new-converter)

---

## 🧭 Overview

The backend follows a **layered architecture** with strict one-way dependency flow.
Each layer has a single responsibility and never imports from the layer above it.

```
┌──────────────────────────────────────────────────────────────┐
│                        HTTP Client                           │
└─────────────────────────────┬────────────────────────────────┘
                              │  multipart/form-data upload
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                  🌐  API Layer                               │
│   app/api/routes/          app/api/dependencies/             │
│                                                              │
│   • Validates request (size, format pair)                    │
│   • Delegates to service layer                               │
│   • Returns Pydantic-serialised JSON response                │
└─────────────────────────────┬────────────────────────────────┘
                              │  calls convert(), save_upload()
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                  ⚙️  Service Layer                           │
│   app/services/converters/    app/services/storage/          │
│                                                              │
│   • Pure business logic — zero HTTP concerns                 │
│   • Wraps all third-party conversion libraries               │
│   • Manages file I/O and background cleanup                  │
└─────────────────────────────┬────────────────────────────────┘
                              │  reads settings, raises exceptions
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                  🔧  Core Layer                              │
│   app/core/                                                  │
│                                                              │
│   • Config (env vars)  • Exceptions  • Logging               │
│   • Lifespan hooks     • Stats counters                      │
└──────────────────────────────────────────────────────────────┘
```

**Key principles enforced in this structure:**

- Route handlers **never** call conversion libraries directly — only service classes.
- Services **never** import from `app.api` — dependencies flow downward only.
- All env config is read from `app.core.config.settings`, never from `os.environ`.
- Each domain owns its route file, converter class, and format map independently — adding a new category touches at most 2 files.

---

## 📁 Folder Structure

```
backend/
│
├── main.py                          # App factory, router wiring, middleware
├── gunicorn_conf.py                 # Production Gunicorn/Uvicorn config
├── pyproject.toml                   # Project metadata and tool config
├── requirements.txt                 # Python dependencies
├── Dockerfile                       # Container image definition
├── .env                             # Local secrets (not committed)
├── .env.example                     # Template — copy to .env to get started
├── apt.txt                          # System-level apt packages (e.g. ffmpeg)
├── .python-version                  # Pinned Python version (pyenv)
├── .render-buildpacks               # Render.com build configuration
│
├── app/                             # ┐
│   │                                # │  Application source code
│   ├── api/                         # ├─ HTTP Layer ──────────────────────────
│   │   ├── routes/
│   │   │   ├── health.py            # │  GET  /api/v1/health
│   │   │   │                        # │  GET  /api/v1/stats
│   │   │   ├── document.py          # │  POST /api/v1/convert/document
│   │   │   │                        # │  GET  /api/v1/formats/document
│   │   │   ├── image.py             # │  POST /api/v1/convert/image
│   │   │   │                        # │  GET  /api/v1/formats/image
│   │   │   ├── media.py             # │  POST /api/v1/convert/media
│   │   │   │                        # │  GET  /api/v1/formats/media
│   │   │   ├── archive.py           # │  POST /api/v1/convert/archive
│   │   │   │                        # │  GET  /api/v1/formats/archive
│   │   │   └── data.py              # │  POST /api/v1/convert/data
│   │   │                            # │  GET  /api/v1/formats/data
│   │   └── dependencies/
│   │       └── common.py            # │  Shared Depends() — size guard etc.
│   │                                # │
│   ├── core/                        # ├─ Core Layer ──────────────────────────
│   │   ├── config.py                # │  Pydantic Settings (all env vars)
│   │   ├── exceptions.py            # │  Typed domain exceptions (no HTTP)
│   │   ├── lifespan.py              # │  Startup / shutdown hooks
│   │   ├── logging.py               # │  Structured stdout logging
│   │   └── stats.py                 # │  Thread-safe conversion counters
│   │                                # │
│   ├── services/                    # ├─ Service Layer ───────────────────────
│   │   ├── converters/
│   │   │   ├── base.py              # │  Abstract BaseConverter interface
│   │   │   ├── document.py          # │  pypandoc · pdf2docx · python-docx …
│   │   │   ├── image.py             # │  Pillow · cairosvg · rawpy …
│   │   │   ├── media.py             # │  ffmpeg-python · pydub · moviepy
│   │   │   ├── archive.py           # │  py7zr · patool · tarfile · shutil
│   │   │   └── data.py              # │  pandas · pyarrow · openpyxl · pyyaml
│   │   └── storage/
│   │       ├── file_store.py        # │  save_upload() · get_output_path()
│   │       └── cleanup.py           # │  Background TTL-based file deletion
│   │                                # │
│   ├── schemas/                     # ├─ Schemas ─────────────────────────────
│   │   └── conversion.py            # │  Pydantic request / response models
│   │                                # │
│   └── utils/                       # └─ Utilities ───────────────────────────
│       └── file_utils.py            #    Shared file helpers (MIME, ext, size)
│
├── tests/
│   ├── unit/
│   │   └── test_converters.py       # Converter logic tested in isolation
│   └── integration/
│       └── test_api.py              # Full HTTP round-trip tests (TestClient)
│
└── storage/                         # Runtime only — gitignored
    ├── uploads/{job_id}/            # Raw uploaded file
    └── outputs/{job_id}/            # Converted output file
```

---

## 🔍 Layer Breakdown

### 1️⃣ Entry Point — `main.py`

Creates the `FastAPI` instance, attaches `CORSMiddleware`, wires the `lifespan` context, and registers all domain routers under `/api/v1`.

Nothing domain-specific lives here. Adding a new domain is a single `app.include_router(...)` line.

---

### 2️⃣ API Layer — `app/api/`

**`routes/`** — one file per domain, each owning:

| Responsibility | Detail |
|---|---|
| `SUPPORTED` dict | Authoritative `{ source: [targets] }` map for the domain |
| `GET /formats/{category}` | Introspectable format + path list |
| `POST /convert/{category}` | Upload → validate → delegate → respond |

**`dependencies/common.py`** — reusable `Depends()` functions:

| Dependency | Purpose |
|---|---|
| `verify_content_length` | Early-reject oversized requests via `Content-Length` header before reading bytes |

> Route handlers **never** import Pillow, ffmpeg, pandas, or any conversion library. They only call `await converter.convert(input_path, output_path)`.

---

### 3️⃣ Core Layer — `app/core/`

Shared infrastructure. No business logic, no HTTP concerns.

| File | Replaces (old structure) | Responsibility |
|---|---|---|
| `config.py` | `core/config.py` + `support/common_def.py` | Single source of truth for all env-driven settings via `pydantic-settings` |
| `exceptions.py` | *(scattered bare raises)* | Typed domain exceptions — HTTP status codes live only in route handlers |
| `lifespan.py` | *(inline init in old `main.py`)* | Creates storage dirs on startup, launches background cleanup task |
| `logging.py` | *(absent)* | Structured stdout logging; silences noisy third-party libs |
| `stats.py` | `core/stats.py` | Thread-safe in-memory conversion counters; unchanged logic, new location |

---

### 4️⃣ Service Layer — Converters — `app/services/converters/`

Each converter inherits `BaseConverter` and wraps the relevant Python libraries.
The API layer is fully decoupled — it never handles library-specific exceptions.

```
BaseConverter  (base.py)
      │
      ├── DocumentConverter  (document.py)
      │       pypandoc · pdf2docx · python-docx · pdfminer.six
      │       reportlab · PyMuPDF · ebooklib · odfpy · python-pptx
      │
      ├── ImageConverter     (image.py)
      │       Pillow · pillow-heif · cairosvg · rawpy · psd-tools · imageio
      │
      ├── MediaConverter     (media.py)
      │       ffmpeg-python · pydub · moviepy
      │
      ├── ArchiveConverter   (archive.py)
      │       py7zr · patool · tarfile · shutil · gzip · bz2 · lzma
      │
      └── DataConverter      (data.py)
              pandas · pyarrow · openpyxl · pyyaml · xmltodict · fastparquet
```

**Replaces:** `routers/*_converter.py` (routing logic) + `services/*_utils.py` (library calls) which were previously mixed together in the same files.

---

### 5️⃣ Service Layer — Storage — `app/services/storage/`

| File | Responsibility |
|---|---|
| `file_store.py` | `save_upload()` — writes raw bytes to `storage/uploads/{job_id}/filename.ext`<br>`get_output_path()` — resolves `storage/outputs/{job_id}/output.{ext}` |
| `cleanup.py` | `asyncio` background task: scans storage dirs every 60 s, deletes job folders older than `FILE_TTL_MINUTES` |

**Replaces:** ad-hoc `os.path` / `shutil` snippets previously scattered inside route handlers.

---

### 6️⃣ Schemas — `app/schemas/conversion.py`

All Pydantic I/O models in one place:

| Model | Used in |
|---|---|
| `ConversionResponse` | All `POST /convert/*` responses |
| `SupportedFormatsResponse` | All `GET /formats/*` responses |
| `StatsResponse` | `GET /stats` response |
| `ConversionStatus` | Enum: `pending · processing · completed · failed` |
| `ConversionCategory` | Enum: `document · image · media · archive · data` |

---

### 7️⃣ Utils — `app/utils/file_utils.py`

Stateless helpers shared across converters and storage:

- `get_extension(filename)` — safe suffix extraction, handles compound extensions (`tar.gz`)
- `get_mime_type(path)` — MIME type detection via `mimetypes`
- `human_readable_size(bytes)` — formats sizes for logs and error messages

**Replaces:** duplicated helper snippets previously copy-pasted across `services/*_utils.py`.

---

### 8️⃣ Tests — `tests/`

```
tests/
├── unit/
│   └── test_converters.py      # Calls converter.convert() directly with fixture files
└── integration/
    └── test_api.py             # Full HTTP round-trips via FastAPI TestClient
```

```bash
# Run all tests
pytest tests/ -v

# Unit tests only
pytest tests/unit/ -v

# Integration tests only
pytest tests/integration/ -v

# With coverage report
pytest tests/ --cov=app --cov-report=term-missing
```

---

## 🔄 Request Lifecycle

A complete `POST /api/v1/convert/image` round-trip:

```
Client
  │
  │  POST /api/v1/convert/image
  │  Content-Type: multipart/form-data
  │  Body: file=photo.jpg  target_format=webp
  │
  ▼
CORSMiddleware
  │  Validates Origin header against ALLOWED_ORIGINS
  ▼
verify_content_length  [Depends]
  │  Rejects early if Content-Length > MAX_FILE_SIZE_MB
  ▼
app/api/routes/image.py  ::  convert_image()
  │  1. Reads bytes, re-checks actual size
  │  2. Strips extension from filename → source_format = "jpg"
  │  3. Looks up target_format "webp" in SUPPORTED["jpg"]
  │  4. Raises HTTP 422 if pair is unsupported
  │  5. Generates job_id = uuid4()
  ▼
app/services/storage/file_store.py  ::  save_upload()
  │  Writes bytes → storage/uploads/{job_id}/photo.jpg
  ▼
app/services/converters/image.py  ::  ImageConverter.convert()
  │  Calls Pillow (or cairosvg / rawpy / psd-tools depending on ext)
  │  Writes → storage/outputs/{job_id}/output.webp
  │  Raises ConversionError on any library failure
  ▼
app/core/stats.py  ::  record_conversion("image")
  ▼
ConversionResponse {
  job_id:        "3f2a…",
  status:        "completed",
  download_url:  "/api/v1/download/3f2a…"
}
  ▼
Client  →  GET /api/v1/download/{job_id}
           FileResponse: output.webp
```

---

## 🔧 Converter Design

Every converter implements the same two-method `BaseConverter` interface:

```python
# app/services/converters/base.py

class BaseConverter(ABC):

    @abstractmethod
    async def convert(self, input_path: Path, output_path: Path) -> None:
        """
        Convert input_path → output_path.
        Must raise ConversionError on failure — never let library
        exceptions propagate to the API layer.
        """
        ...

    @property
    @abstractmethod
    def supported_targets(self) -> dict[str, list[str]]:
        """Returns { "source_ext": ["target_ext", ...] }"""
        ...
```

Concrete implementation pattern — all library exceptions are caught and re-raised as `ConversionError`:

```python
# app/services/converters/image.py

class ImageConverter(BaseConverter):

    async def convert(self, input_path: Path, output_path: Path) -> None:
        src = input_path.suffix.lstrip(".").lower()
        try:
            if src == "svg":
                cairosvg.svg2png(url=str(input_path), write_to=str(output_path))
            elif src in ("heic", "avif"):
                with pillow_heif.open_heif(input_path) as heif:
                    Image.frombytes(heif.mode, heif.size, heif.data).save(output_path)
            else:
                Image.open(input_path).save(output_path)
        except Exception as exc:
            raise ConversionError(f"Image conversion failed: {exc}") from exc

    @property
    def supported_targets(self) -> dict[str, list[str]]:
        return {
            "jpg": ["png", "webp", "bmp", "tiff", "gif"],
            "png": ["jpg", "webp", "bmp", "tiff"],
            # … etc
        }
```

---

## 🗄️ Storage & Cleanup

```
storage/
├── uploads/
│   └── {job_id}/
│       └── original_filename.ext     ← raw file as uploaded
└── outputs/
    └── {job_id}/
        └── output.{target_ext}       ← converted result
```

- Each job gets its own UUID4 directory — no filename collisions.
- `cleanup.py` runs as an `asyncio` background task, ticking every **60 seconds**.
- Job directories older than `FILE_TTL_MINUTES` (**default: 30 min**) are deleted from both `uploads/` and `outputs/`.
- The `storage/` tree is excluded from version control via `.gitignore`.

---

## 📡 API Reference

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/v1/health` | Liveness probe |
| `GET` | `/api/v1/stats` | Conversion counts by category |
| `GET` | `/api/v1/formats/document` | Supported document formats + paths |
| `GET` | `/api/v1/formats/image` | Supported image formats + paths |
| `GET` | `/api/v1/formats/media` | Supported media formats + paths |
| `GET` | `/api/v1/formats/archive` | Supported archive formats + paths |
| `GET` | `/api/v1/formats/data` | Supported data formats + paths |
| `POST` | `/api/v1/convert/document` | Convert a document file |
| `POST` | `/api/v1/convert/image` | Convert an image file |
| `POST` | `/api/v1/convert/media` | Convert an audio or video file |
| `POST` | `/api/v1/convert/archive` | Convert an archive file |
| `POST` | `/api/v1/convert/data` | Convert a structured data file |
| `GET` | `/api/v1/download/{job_id}` | Download a converted file |

Full interactive docs available at `/docs` (Swagger UI) and `/redoc` when the server is running.

---

## ⚙️ Configuration

All settings live in `app/core/config.py`, loaded via `pydantic-settings`.
Override any value by setting the corresponding environment variable or adding it to `.env`.

| Variable | Default | Description |
|---|---|---|
| `APP_NAME` | `FlexiFile API` | Application display name |
| `APP_VERSION` | `1.0.0` | Semantic version string |
| `DEBUG` | `false` | Enables debug logging + Uvicorn `--reload` |
| `HOST` | `0.0.0.0` | Server bind address |
| `PORT` | `8001` | Server bind port |
| `ALLOWED_ORIGINS` | `[localhost:3000, localhost:5173, flexifile.vercel.app]` | CORS origin whitelist |
| `UPLOAD_DIR` | `storage/uploads` | Where raw uploads are stored |
| `OUTPUT_DIR` | `storage/outputs` | Where converted outputs are stored |
| `MAX_FILE_SIZE_MB` | `100` | Per-file upload size cap |
| `FILE_TTL_MINUTES` | `30` | How long files are kept before deletion |
| `CONVERSION_TIMEOUT_SECONDS` | `120` | Max runtime for a single conversion job |

---

## 🗺️ Migration Map (Old → New)

This table maps every file from the **original flat structure** (visible in the repo) to its location in the new architecture.

| Old path | New path | What changed |
|---|---|---|
| `core/__init__.py` | `app/core/__init__.py` | Moved into `app/` package |
| `core/config.py` | `app/core/config.py` | Absorbs `support/common_def.py` constants; uses `pydantic-settings` |
| `core/stats.py` | `app/core/stats.py` | Unchanged logic, relocated |
| `support/__init__.py` | *(removed)* | Package dissolved |
| `support/common_def.py` | `app/core/config.py` | Constants promoted to typed `Settings` fields |
| `routers/__init__.py` | *(removed)* | Router registration moved to `main.py` |
| `routers/document_converter.py` | `app/api/routes/document.py` | Routing only — library calls removed |
| `routers/image_converter.py` | `app/api/routes/image.py` | Routing only — library calls removed |
| `routers/media_converter.py` | `app/api/routes/media.py` | Routing only — library calls removed |
| `routers/archive_converter.py` | `app/api/routes/archive.py` | Routing only — library calls removed |
| `routers/data_converter.py` | `app/api/routes/data.py` | Routing only — library calls removed |
| `services/__init__.py` | `app/services/__init__.py` | Moved into `app/` package |
| `services/document_utils.py` | `app/services/converters/document.py` | Pure conversion logic, inherits `BaseConverter` |
| `services/img_utils.py` | `app/services/converters/image.py` | Pure conversion logic, inherits `BaseConverter` |
| `services/media_utils.py` | `app/services/converters/media.py` | Pure conversion logic, inherits `BaseConverter` |
| `services/archive_utils.py` | `app/services/converters/archive.py` | Pure conversion logic, inherits `BaseConverter` |
| `services/data_utils.py` | `app/services/converters/data.py` | Pure conversion logic, inherits `BaseConverter` |
| `main.py` | `main.py` | Rewired to domain routers; lifespan extracted |
| *(absent)* | `app/services/converters/base.py` | **New** — abstract `BaseConverter` interface |
| *(absent)* | `app/services/storage/file_store.py` | **New** — centralised file I/O |
| *(absent)* | `app/services/storage/cleanup.py` | **New** — background TTL cleanup task |
| *(absent)* | `app/schemas/conversion.py` | **New** — Pydantic I/O contracts |
| *(absent)* | `app/core/exceptions.py` | **New** — typed domain exceptions |
| *(absent)* | `app/core/lifespan.py` | **New** — startup/shutdown hooks |
| *(absent)* | `app/core/logging.py` | **New** — structured logging config |
| *(absent)* | `app/utils/file_utils.py` | **New** — shared file helpers |
| *(absent)* | `app/api/dependencies/common.py` | **New** — shared FastAPI `Depends()` |
| *(absent)* | `tests/unit/test_converters.py` | **New** — unit tests |
| *(absent)* | `tests/integration/test_api.py` | **New** — integration tests |

---

## ➕ Adding a New Converter

To add support for a new file category (e.g. **3D models**) — only 3 steps, no changes to core, schemas, or storage:

**Step 1 — Create the converter service**

```python
# app/services/converters/model3d.py

from app.services.converters.base import BaseConverter
from app.core.exceptions import ConversionError
from pathlib import Path

class Model3DConverter(BaseConverter):

    async def convert(self, input_path: Path, output_path: Path) -> None:
        try:
            # ... call your library here ...
            pass
        except Exception as exc:
            raise ConversionError(f"3D conversion failed: {exc}") from exc

    @property
    def supported_targets(self) -> dict[str, list[str]]:
        return {
            "obj": ["stl", "glb"],
            "stl": ["obj"],
        }
```

**Step 2 — Create the route file**

```python
# app/api/routes/model3d.py
# Copy the pattern from any existing route file.
# Update: SUPPORTED dict, endpoint path (/convert/model3d), converter instance.
```

**Step 3 — Register in `main.py`**

```python
from app.api.routes import model3d
app.include_router(model3d.router, prefix=PREFIX, tags=["3D Model"])
```

---
# 🏗️ Backend Architecture

<p>
  <img src="https://img.shields.io/badge/Framework-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white"/>
  <img src="https://img.shields.io/badge/Language-Python%203.10+-3776ab?style=flat-square&logo=python&logoColor=white"/>
  <img src="https://img.shields.io/badge/Pattern-Layered%20Architecture-6366f1?style=flat-square"/>
  <img src="https://img.shields.io/badge/Server-Uvicorn%20%2F%20Gunicorn-4caf50?style=flat-square"/>
  <img src="https://img.shields.io/badge/Storage-Local%20%2B%20TTL%20Cleanup-f59e0b?style=flat-square"/>
</p>

> **Scope:** This document covers the `backend/` folder only.
> For project-wide context see the root [`README.md`](../README.md).

---

## 📑 Table of Contents

1. [Overview](#-overview)
2. [Folder Structure](#-folder-structure)
3. [Layer Breakdown](#-layer-breakdown)
4. [Request Lifecycle](#-request-lifecycle)
5. [Converter Design](#-converter-design)
6. [Storage & Cleanup](#️-storage--cleanup)
7. [API Reference](#-api-reference)
8. [Configuration](#️-configuration)
9. [Migration Map](#️-migration-map-old--new)
10. [Adding a New Converter](#-adding-a-new-converter)

---

## 🧭 Overview

The backend follows a **layered architecture** with strict one-way dependency flow.
Each layer has a single responsibility and never imports from the layer above it.

```
┌──────────────────────────────────────────────────────────────┐
│                        HTTP Client                           │
└─────────────────────────────┬────────────────────────────────┘
                              │  multipart/form-data upload
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                  🌐  API Layer                               │
│   app/api/routes/          app/api/dependencies/             │
│                                                              │
│   • Validates request (size, format pair)                    │
│   • Delegates to service layer                               │
│   • Returns Pydantic-serialised JSON response                │
└─────────────────────────────┬────────────────────────────────┘
                              │  calls convert(), save_upload()
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                  ⚙️  Service Layer                           │
│   app/services/converters/    app/services/storage/          │
│                                                              │
│   • Pure business logic — zero HTTP concerns                 │
│   • Wraps all third-party conversion libraries               │
│   • Manages file I/O and background cleanup                  │
└─────────────────────────────┬────────────────────────────────┘
                              │  reads settings, raises exceptions
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                  🔧  Core Layer                              │
│   app/core/                                                  │
│                                                              │
│   • Config (env vars)  • Exceptions  • Logging               │
│   • Lifespan hooks     • Stats counters                      │
└──────────────────────────────────────────────────────────────┘
```

**Key principles enforced in this structure:**

- Route handlers **never** call conversion libraries directly — only service classes.
- Services **never** import from `app.api` — dependencies flow downward only.
- All env config is read from `app.core.config.settings`, never from `os.environ`.
- Each domain owns its route file, converter class, and format map independently — adding a new category touches at most 2 files.

---

## 📁 Folder Structure

```
backend/
│
├── main.py                          # App factory, router wiring, middleware
├── gunicorn_conf.py                 # Production Gunicorn/Uvicorn config
├── pyproject.toml                   # Project metadata and tool config
├── requirements.txt                 # Python dependencies
├── Dockerfile                       # Container image definition
├── .env                             # Local secrets (not committed)
├── .env.example                     # Template — copy to .env to get started
├── apt.txt                          # System-level apt packages (e.g. ffmpeg)
├── .python-version                  # Pinned Python version (pyenv)
├── .render-buildpacks               # Render.com build configuration
│
├── app/                             # ┐
│   │                                # │  Application source code
│   ├── api/                         # ├─ HTTP Layer ──────────────────────────
│   │   ├── routes/
│   │   │   ├── health.py            # │  GET  /api/v1/health
│   │   │   │                        # │  GET  /api/v1/stats
│   │   │   ├── document.py          # │  POST /api/v1/convert/document
│   │   │   │                        # │  GET  /api/v1/formats/document
│   │   │   ├── image.py             # │  POST /api/v1/convert/image
│   │   │   │                        # │  GET  /api/v1/formats/image
│   │   │   ├── media.py             # │  POST /api/v1/convert/media
│   │   │   │                        # │  GET  /api/v1/formats/media
│   │   │   ├── archive.py           # │  POST /api/v1/convert/archive
│   │   │   │                        # │  GET  /api/v1/formats/archive
│   │   │   └── data.py              # │  POST /api/v1/convert/data
│   │   │                            # │  GET  /api/v1/formats/data
│   │   └── dependencies/
│   │       └── common.py            # │  Shared Depends() — size guard etc.
│   │                                # │
│   ├── core/                        # ├─ Core Layer ──────────────────────────
│   │   ├── config.py                # │  Pydantic Settings (all env vars)
│   │   ├── exceptions.py            # │  Typed domain exceptions (no HTTP)
│   │   ├── lifespan.py              # │  Startup / shutdown hooks
│   │   ├── logging.py               # │  Structured stdout logging
│   │   └── stats.py                 # │  Thread-safe conversion counters
│   │                                # │
│   ├── services/                    # ├─ Service Layer ───────────────────────
│   │   ├── converters/
│   │   │   ├── base.py              # │  Abstract BaseConverter interface
│   │   │   ├── document.py          # │  pypandoc · pdf2docx · python-docx …
│   │   │   ├── image.py             # │  Pillow · cairosvg · rawpy …
│   │   │   ├── media.py             # │  ffmpeg-python · pydub · moviepy
│   │   │   ├── archive.py           # │  py7zr · patool · tarfile · shutil
│   │   │   └── data.py              # │  pandas · pyarrow · openpyxl · pyyaml
│   │   └── storage/
│   │       ├── file_store.py        # │  save_upload() · get_output_path()
│   │       └── cleanup.py           # │  Background TTL-based file deletion
│   │                                # │
│   ├── schemas/                     # ├─ Schemas ─────────────────────────────
│   │   └── conversion.py            # │  Pydantic request / response models
│   │                                # │
│   └── utils/                       # └─ Utilities ───────────────────────────
│       └── file_utils.py            #    Shared file helpers (MIME, ext, size)
│
├── tests/
│   ├── unit/
│   │   └── test_converters.py       # Converter logic tested in isolation
│   └── integration/
│       └── test_api.py              # Full HTTP round-trip tests (TestClient)
│
└── storage/                         # Runtime only — gitignored
    ├── uploads/{job_id}/            # Raw uploaded file
    └── outputs/{job_id}/            # Converted output file
```

---

## 🔍 Layer Breakdown

### 1️⃣ Entry Point — `main.py`

Creates the `FastAPI` instance, attaches `CORSMiddleware`, wires the `lifespan` context, and registers all domain routers under `/api/v1`.

Nothing domain-specific lives here. Adding a new domain is a single `app.include_router(...)` line.

---

### 2️⃣ API Layer — `app/api/`

**`routes/`** — one file per domain, each owning:

| Responsibility | Detail |
|---|---|
| `SUPPORTED` dict | Authoritative `{ source: [targets] }` map for the domain |
| `GET /formats/{category}` | Introspectable format + path list |
| `POST /convert/{category}` | Upload → validate → delegate → respond |

**`dependencies/common.py`** — reusable `Depends()` functions:

| Dependency | Purpose |
|---|---|
| `verify_content_length` | Early-reject oversized requests via `Content-Length` header before reading bytes |

> Route handlers **never** import Pillow, ffmpeg, pandas, or any conversion library. They only call `await converter.convert(input_path, output_path)`.

---

### 3️⃣ Core Layer — `app/core/`

Shared infrastructure. No business logic, no HTTP concerns.

| File | Replaces (old structure) | Responsibility |
|---|---|---|
| `config.py` | `core/config.py` + `support/common_def.py` | Single source of truth for all env-driven settings via `pydantic-settings` |
| `exceptions.py` | *(scattered bare raises)* | Typed domain exceptions — HTTP status codes live only in route handlers |
| `lifespan.py` | *(inline init in old `main.py`)* | Creates storage dirs on startup, launches background cleanup task |
| `logging.py` | *(absent)* | Structured stdout logging; silences noisy third-party libs |
| `stats.py` | `core/stats.py` | Thread-safe in-memory conversion counters; unchanged logic, new location |

---

### 4️⃣ Service Layer — Converters — `app/services/converters/`

Each converter inherits `BaseConverter` and wraps the relevant Python libraries.
The API layer is fully decoupled — it never handles library-specific exceptions.

```
BaseConverter  (base.py)
      │
      ├── DocumentConverter  (document.py)
      │       pypandoc · pdf2docx · python-docx · pdfminer.six
      │       reportlab · PyMuPDF · ebooklib · odfpy · python-pptx
      │
      ├── ImageConverter     (image.py)
      │       Pillow · pillow-heif · cairosvg · rawpy · psd-tools · imageio
      │
      ├── MediaConverter     (media.py)
      │       ffmpeg-python · pydub · moviepy
      │
      ├── ArchiveConverter   (archive.py)
      │       py7zr · patool · tarfile · shutil · gzip · bz2 · lzma
      │
      └── DataConverter      (data.py)
              pandas · pyarrow · openpyxl · pyyaml · xmltodict · fastparquet
```

**Replaces:** `routers/*_converter.py` (routing logic) + `services/*_utils.py` (library calls) which were previously mixed together in the same files.

---

### 5️⃣ Service Layer — Storage — `app/services/storage/`

| File | Responsibility |
|---|---|
| `file_store.py` | `save_upload()` — writes raw bytes to `storage/uploads/{job_id}/filename.ext`<br>`get_output_path()` — resolves `storage/outputs/{job_id}/output.{ext}` |
| `cleanup.py` | `asyncio` background task: scans storage dirs every 60 s, deletes job folders older than `FILE_TTL_MINUTES` |

**Replaces:** ad-hoc `os.path` / `shutil` snippets previously scattered inside route handlers.

---

### 6️⃣ Schemas — `app/schemas/conversion.py`

All Pydantic I/O models in one place:

| Model | Used in |
|---|---|
| `ConversionResponse` | All `POST /convert/*` responses |
| `SupportedFormatsResponse` | All `GET /formats/*` responses |
| `StatsResponse` | `GET /stats` response |
| `ConversionStatus` | Enum: `pending · processing · completed · failed` |
| `ConversionCategory` | Enum: `document · image · media · archive · data` |

---

### 7️⃣ Utils — `app/utils/file_utils.py`

Stateless helpers shared across converters and storage:

- `get_extension(filename)` — safe suffix extraction, handles compound extensions (`tar.gz`)
- `get_mime_type(path)` — MIME type detection via `mimetypes`
- `human_readable_size(bytes)` — formats sizes for logs and error messages

**Replaces:** duplicated helper snippets previously copy-pasted across `services/*_utils.py`.

---

### 8️⃣ Tests — `tests/`

```
tests/
├── unit/
│   └── test_converters.py      # Calls converter.convert() directly with fixture files
└── integration/
    └── test_api.py             # Full HTTP round-trips via FastAPI TestClient
```

```bash
# Run all tests
pytest tests/ -v

# Unit tests only
pytest tests/unit/ -v

# Integration tests only
pytest tests/integration/ -v

# With coverage report
pytest tests/ --cov=app --cov-report=term-missing
```

---

## 🔄 Request Lifecycle

A complete `POST /api/v1/convert/image` round-trip:

```
Client
  │
  │  POST /api/v1/convert/image
  │  Content-Type: multipart/form-data
  │  Body: file=photo.jpg  target_format=webp
  │
  ▼
CORSMiddleware
  │  Validates Origin header against ALLOWED_ORIGINS
  ▼
verify_content_length  [Depends]
  │  Rejects early if Content-Length > MAX_FILE_SIZE_MB
  ▼
app/api/routes/image.py  ::  convert_image()
  │  1. Reads bytes, re-checks actual size
  │  2. Strips extension from filename → source_format = "jpg"
  │  3. Looks up target_format "webp" in SUPPORTED["jpg"]
  │  4. Raises HTTP 422 if pair is unsupported
  │  5. Generates job_id = uuid4()
  ▼
app/services/storage/file_store.py  ::  save_upload()
  │  Writes bytes → storage/uploads/{job_id}/photo.jpg
  ▼
app/services/converters/image.py  ::  ImageConverter.convert()
  │  Calls Pillow (or cairosvg / rawpy / psd-tools depending on ext)
  │  Writes → storage/outputs/{job_id}/output.webp
  │  Raises ConversionError on any library failure
  ▼
app/core/stats.py  ::  record_conversion("image")
  ▼
ConversionResponse {
  job_id:        "3f2a…",
  status:        "completed",
  download_url:  "/api/v1/download/3f2a…"
}
  ▼
Client  →  GET /api/v1/download/{job_id}
           FileResponse: output.webp
```

---

## 🔧 Converter Design

Every converter implements the same two-method `BaseConverter` interface:

```python
# app/services/converters/base.py

class BaseConverter(ABC):

    @abstractmethod
    async def convert(self, input_path: Path, output_path: Path) -> None:
        """
        Convert input_path → output_path.
        Must raise ConversionError on failure — never let library
        exceptions propagate to the API layer.
        """
        ...

    @property
    @abstractmethod
    def supported_targets(self) -> dict[str, list[str]]:
        """Returns { "source_ext": ["target_ext", ...] }"""
        ...
```

Concrete implementation pattern — all library exceptions are caught and re-raised as `ConversionError`:

```python
# app/services/converters/image.py

class ImageConverter(BaseConverter):

    async def convert(self, input_path: Path, output_path: Path) -> None:
        src = input_path.suffix.lstrip(".").lower()
        try:
            if src == "svg":
                cairosvg.svg2png(url=str(input_path), write_to=str(output_path))
            elif src in ("heic", "avif"):
                with pillow_heif.open_heif(input_path) as heif:
                    Image.frombytes(heif.mode, heif.size, heif.data).save(output_path)
            else:
                Image.open(input_path).save(output_path)
        except Exception as exc:
            raise ConversionError(f"Image conversion failed: {exc}") from exc

    @property
    def supported_targets(self) -> dict[str, list[str]]:
        return {
            "jpg": ["png", "webp", "bmp", "tiff", "gif"],
            "png": ["jpg", "webp", "bmp", "tiff"],
            # … etc
        }
```

---

## 🗄️ Storage & Cleanup

```
storage/
├── uploads/
│   └── {job_id}/
│       └── original_filename.ext     ← raw file as uploaded
└── outputs/
    └── {job_id}/
        └── output.{target_ext}       ← converted result
```

- Each job gets its own UUID4 directory — no filename collisions.
- `cleanup.py` runs as an `asyncio` background task, ticking every **60 seconds**.
- Job directories older than `FILE_TTL_MINUTES` (**default: 30 min**) are deleted from both `uploads/` and `outputs/`.
- The `storage/` tree is excluded from version control via `.gitignore`.

---

## 📡 API Reference

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/v1/health` | Liveness probe |
| `GET` | `/api/v1/stats` | Conversion counts by category |
| `GET` | `/api/v1/formats/document` | Supported document formats + paths |
| `GET` | `/api/v1/formats/image` | Supported image formats + paths |
| `GET` | `/api/v1/formats/media` | Supported media formats + paths |
| `GET` | `/api/v1/formats/archive` | Supported archive formats + paths |
| `GET` | `/api/v1/formats/data` | Supported data formats + paths |
| `POST` | `/api/v1/convert/document` | Convert a document file |
| `POST` | `/api/v1/convert/image` | Convert an image file |
| `POST` | `/api/v1/convert/media` | Convert an audio or video file |
| `POST` | `/api/v1/convert/archive` | Convert an archive file |
| `POST` | `/api/v1/convert/data` | Convert a structured data file |
| `GET` | `/api/v1/download/{job_id}` | Download a converted file |

Full interactive docs available at `/docs` (Swagger UI) and `/redoc` when the server is running.

---

## ⚙️ Configuration

All settings live in `app/core/config.py`, loaded via `pydantic-settings`.
Override any value by setting the corresponding environment variable or adding it to `.env`.

| Variable | Default | Description |
|---|---|---|
| `APP_NAME` | `FlexiFile API` | Application display name |
| `APP_VERSION` | `1.0.0` | Semantic version string |
| `DEBUG` | `false` | Enables debug logging + Uvicorn `--reload` |
| `HOST` | `0.0.0.0` | Server bind address |
| `PORT` | `8001` | Server bind port |
| `ALLOWED_ORIGINS` | `[localhost:3000, localhost:5173, flexifile.vercel.app]` | CORS origin whitelist |
| `UPLOAD_DIR` | `storage/uploads` | Where raw uploads are stored |
| `OUTPUT_DIR` | `storage/outputs` | Where converted outputs are stored |
| `MAX_FILE_SIZE_MB` | `100` | Per-file upload size cap |
| `FILE_TTL_MINUTES` | `30` | How long files are kept before deletion |
| `CONVERSION_TIMEOUT_SECONDS` | `120` | Max runtime for a single conversion job |

---

## 🗺️ Migration Map (Old → New)

This table maps every file from the **original flat structure** (visible in the repo) to its location in the new architecture.

| Old path | New path | What changed |
|---|---|---|
| `core/__init__.py` | `app/core/__init__.py` | Moved into `app/` package |
| `core/config.py` | `app/core/config.py` | Absorbs `support/common_def.py` constants; uses `pydantic-settings` |
| `core/stats.py` | `app/core/stats.py` | Unchanged logic, relocated |
| `support/__init__.py` | *(removed)* | Package dissolved |
| `support/common_def.py` | `app/core/config.py` | Constants promoted to typed `Settings` fields |
| `routers/__init__.py` | *(removed)* | Router registration moved to `main.py` |
| `routers/document_converter.py` | `app/api/routes/document.py` | Routing only — library calls removed |
| `routers/image_converter.py` | `app/api/routes/image.py` | Routing only — library calls removed |
| `routers/media_converter.py` | `app/api/routes/media.py` | Routing only — library calls removed |
| `routers/archive_converter.py` | `app/api/routes/archive.py` | Routing only — library calls removed |
| `routers/data_converter.py` | `app/api/routes/data.py` | Routing only — library calls removed |
| `services/__init__.py` | `app/services/__init__.py` | Moved into `app/` package |
| `services/document_utils.py` | `app/services/converters/document.py` | Pure conversion logic, inherits `BaseConverter` |
| `services/img_utils.py` | `app/services/converters/image.py` | Pure conversion logic, inherits `BaseConverter` |
| `services/media_utils.py` | `app/services/converters/media.py` | Pure conversion logic, inherits `BaseConverter` |
| `services/archive_utils.py` | `app/services/converters/archive.py` | Pure conversion logic, inherits `BaseConverter` |
| `services/data_utils.py` | `app/services/converters/data.py` | Pure conversion logic, inherits `BaseConverter` |
| `main.py` | `main.py` | Rewired to domain routers; lifespan extracted |
| *(absent)* | `app/services/converters/base.py` | **New** — abstract `BaseConverter` interface |
| *(absent)* | `app/services/storage/file_store.py` | **New** — centralised file I/O |
| *(absent)* | `app/services/storage/cleanup.py` | **New** — background TTL cleanup task |
| *(absent)* | `app/schemas/conversion.py` | **New** — Pydantic I/O contracts |
| *(absent)* | `app/core/exceptions.py` | **New** — typed domain exceptions |
| *(absent)* | `app/core/lifespan.py` | **New** — startup/shutdown hooks |
| *(absent)* | `app/core/logging.py` | **New** — structured logging config |
| *(absent)* | `app/utils/file_utils.py` | **New** — shared file helpers |
| *(absent)* | `app/api/dependencies/common.py` | **New** — shared FastAPI `Depends()` |
| *(absent)* | `tests/unit/test_converters.py` | **New** — unit tests |
| *(absent)* | `tests/integration/test_api.py` | **New** — integration tests |

---

## ➕ Adding a New Converter

To add support for a new file category (e.g. **3D models**) — only 3 steps, no changes to core, schemas, or storage:

**Step 1 — Create the converter service**

```python
# app/services/converters/model3d.py

from app.services.converters.base import BaseConverter
from app.core.exceptions import ConversionError
from pathlib import Path

class Model3DConverter(BaseConverter):

    async def convert(self, input_path: Path, output_path: Path) -> None:
        try:
            # ... call your library here ...
            pass
        except Exception as exc:
            raise ConversionError(f"3D conversion failed: {exc}") from exc

    @property
    def supported_targets(self) -> dict[str, list[str]]:
        return {
            "obj": ["stl", "glb"],
            "stl": ["obj"],
        }
```

**Step 2 — Create the route file**

```python
# app/api/routes/model3d.py
# Copy the pattern from any existing route file.
# Update: SUPPORTED dict, endpoint path (/convert/model3d), converter instance.
```

**Step 3 — Register in `main.py`**

```python
from app.api.routes import model3d
app.include_router(model3d.router, prefix=PREFIX, tags=["3D Model"])
```

---

<p align="center">
  <sub>← <a href="../../README.md">Back to README</a> &nbsp;·&nbsp; <a href="../../docs/SETUP.md">🛠️ Setup Guide</a> &nbsp;·&nbsp; <a href="../../docs/FORMATS.md">📋 Supported Formats</a></sub>
</p>