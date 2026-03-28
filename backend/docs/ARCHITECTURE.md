# 🏗️ Backend Architecture

<p>
  <img src="https://img.shields.io/badge/Framework-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white"/>
  <img src="https://img.shields.io/badge/Language-Python%203.10+-3776ab?style=flat-square&logo=python&logoColor=white"/>
  <img src="https://img.shields.io/badge/Pattern-Layered-6366f1?style=flat-square"/>
</p>

> **Scope:** This document covers the `backend/` folder only.

---

## 🧭 Overview

The backend follows a **layered architecture** with one-way dependencies:

```
API (FastAPI routes)
   ↓
Services (conversion + storage)
   ↓
Core (config, logging, stats, exceptions)
```

Key rules:
- Routes never call conversion libraries directly.
- Converters never import from `app.api`.
- Settings are read from `app.core.config.settings`.

---

## 📁 Folder Layout (Actual)

```
backend/
├── main.py
├── app/
│   ├── api/
│   │   ├── routes/          # document/image/media/archive/data + health + download
│   │   └── dependencies/    # request guards (size, etc.)
│   ├── core/                # config, constants, logging, lifespan, stats
│   ├── schemas/             # Pydantic request/response models
│   ├── services/
│   │   ├── converters/      # converter wrappers (BaseConverter + LegacyModuleConverter)
│   │   ├── legacy/          # legacy conversion functions (convert_*_to_*)
│   │   └── storage/         # upload/output handling + cleanup
│   └── utils/               # shared helpers (MIME, extensions)
├── docs/
│   └── ARCHITECTURE.md
└── tests/
    ├── unit/
    └── integration/
```

---

## 🔁 Request Flow (Convert)

1. **Route** (`app/api/routes/*.py`) validates input and format pair.
2. **Storage** (`app/services/storage/file_store.py`) saves upload to `storage/uploads/{job_id}`.
3. **Converter** (`app/services/converters/*`) runs conversion with a timeout.
4. **Stats** (`app/core/stats.py`) increments counters.
5. **Download** (`app/api/routes/download.py`) serves `storage/outputs/{job_id}`.

---

## 🧩 Conversion Design (Legacy Bridge)

Conversion logic still lives in **legacy modules**:

```
app/services/legacy/document_utils.py
app/services/legacy/img_utils.py
app/services/legacy/media_utils.py
app/services/legacy/archive_utils.py
app/services/legacy/data_utils.py
```

`LegacyModuleConverter` introspects async functions named:

```
convert_<source>_to_<target>
```

It builds `supported_targets` automatically and routes requests to the right function.  
Domain wrappers (`DocumentConverter`, `ImageConverter`, …) simply attach the legacy module.

---

## 🗄️ Storage & Cleanup

- **Uploads:** `storage/uploads/{job_id}/original.ext`
- **Outputs:** `storage/outputs/{job_id}/output.<target>`
- Cleanup runs in `app/core/lifespan.py` via `app/services/storage/cleanup.py`.
- TTL is controlled by `FILE_TTL_MINUTES`.

---

## ⚙️ Configuration (Core)

All env settings are defined in `app/core/config.py` via `pydantic-settings`.  
Common ones:
`APP_NAME`, `APP_VERSION`, `DEBUG`, `HOST`, `PORT`, `ALLOWED_ORIGINS`,
`UPLOAD_DIR`, `OUTPUT_DIR`, `MAX_FILE_SIZE_MB`, `FILE_TTL_MINUTES`,
`CONVERSION_TIMEOUT_SECONDS`.

---

## 📡 API Surface

| Method | Path | Notes |
|--------|------|-------|
| `GET` | `/api/v1/health` | Liveness |
| `GET` | `/api/v1/stats` | In-memory counters |
| `GET` | `/api/v1/formats/{category}` | Supported formats |
| `POST` | `/api/v1/convert/{category}` | Conversion entrypoint |
| `GET` | `/api/v1/download/{job_id}` | Download output |

---

## ➕ Add a New Conversion

1. Add a function in the legacy module:
   `convert_<source>_to_<target>(...)`
2. No changes to `supported_targets` needed — it’s auto-built.
3. If it’s a new **category**, add a new route and converter wrapper.

---

<p align="center">
  <sub>← <a href="../README.md">Back to Backend README</a></sub>
</p>
