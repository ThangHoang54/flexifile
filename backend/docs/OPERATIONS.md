# ⚙️ Operations

<p>
  <img src="https://img.shields.io/badge/Storage-Uploads%20%2B%20Outputs-22c55e?style=flat-square"/>
  <img src="https://img.shields.io/badge/Cleanup-TTL%20Task-ef4444?style=flat-square"/>
</p>

## 🗄️ Storage Layout

All temporary files are sandboxed by their unique `job_id`:

```text
storage/
├── uploads/
│   └── {job_id}/
│       └── original_filename.ext
└── outputs/
    └── {job_id}/
        └── output.<target_extension>
```
Uploads are saved directly to disk by `app/infrastructure/storage/file_store.py` before conversions are executed.

## 🧹 Background Cleanup

FlexiFile is privacy-first. `app/infrastructure/storage/cleanup.py` runs an asynchronous background loop initialized by the FastAPI `lifespan` event.

Every 60 seconds, it sweeps the `storage/` directory and permanently deletes any job_id folders older than `FILE_TTL_MINUTES`.

## ⚙️ Key Settings

| Variable | Default | Purpose |
|----------|---------|---------|
| `UPLOAD_DIR` | `storage/uploads` | Path for raw user upload |
| `OUTPUT_DIR` | `storage/outputs` | Path for converted files |
| `MAX_FILE_SIZE_MB` | `100` | Upload limit |
| `FILE_TTL_MINUTES` | `30` | Auto-deletion relention window |
| `CONVERSION_TIMEOUT_SECONDS` | `120` | Max time allowed for a single FFmpeg/Pandoc process |
| `WEB_CONCURRENCY` | `1` |	Configures Gunicorn worker count |

All settings live in `app/core/config.py` using pydantic-settings and can be overridden via a root `.env` file.

<p align="center">
  <sub>← <a href="../README.md">Back to Backend README</a></sub>
</p>
