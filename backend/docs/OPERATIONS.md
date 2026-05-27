# ⚙️ Operations

<p>
  <img src="https://img.shields.io/badge/Storage-Uploads%20%2B%20Outputs-22c55e?style=flat-square"/>
  <img src="https://img.shields.io/badge/Cleanup-TTL%20Task-ef4444?style=flat-square"/>
</p>

---

## 🗄️ Storage Layout

```
storage/
├── uploads/{job_id}/original.ext
└── outputs/{job_id}/output.<target>
```

Uploads are saved first, then conversions write to outputs.

---

## 🧹 Cleanup

`app/services/storage/cleanup.py` runs in the lifespan task and removes
job folders older than `FILE_TTL_MINUTES`.

---

## ⚙️ Key Settings

| Variable | Default | Purpose |
|----------|---------|---------|
| `UPLOAD_DIR` | `storage/uploads` | Upload destination |
| `OUTPUT_DIR` | `storage/outputs` | Output destination |
| `MAX_FILE_SIZE_MB` | `100` | Upload limit |
| `FILE_TTL_MINUTES` | `30` | Retention window |
| `CONVERSION_TIMEOUT_SECONDS` | `120` | Per-job timeout |

All settings live in `app/core/config.py` and can be overridden via `.env`.

---

<p align="center">
  <sub>← <a href="../README.md">Back to Backend README</a></sub>
</p>
