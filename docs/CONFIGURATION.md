# FlexiFile Environment Configuration & Secret Management

This document defines how configuration is separated across development and production environments, between frontend build-time and backend/worker runtime, and how production secrets are injected safely.

---

## 1. Configuration Separation

| Scope | Where Loaded | Example File | Rules |
|-------|--------------|--------------|-------|
| **Frontend (Build-Time)** | Vite (`import.meta.env.VITE_*`) at `npm run build` | `frontend/.env.example` | **Public values only.** Every `VITE_*` variable is compiled into the browser JS bundle. Never place private keys, tokens, or API secrets here. |
| **Backend API (Runtime)** | `APISettings` (`backend/app/core/config.py`) | `.env.example`, `backend/.env.example` | Loaded from environment variables (and `.env` locally). Holds CORS, storage, queue, and optional integration credentials. |
| **Worker (Runtime)** | `WorkerSettings` (`backend/app/core/config.py`) | `.env.example`, `backend/.env.example` | Shares `RuntimeSettings` with the API (`STORAGE_*`, `REDIS_URL`, `QUEUE_NAME`, limits) plus worker concurrency/retry controls. |

---

## 2. Development vs Production Modes

Controlled via `APP_ENV` (`development` | `staging` | `production`):

- **Development (`APP_ENV=development`):**
  - Optional integrations (`EMAILJS_ENABLED=false`, `GROQ_ENABLED=false`) can remain disabled without blocking startup.
  - Local `.env` files are loaded automatically from repo root `.env` or `backend/.env` (both are gitignored).
- **Production (`APP_ENV=production`):**
  - `DEBUG` must be `false`.
  - `ALLOWED_ORIGINS` must be explicitly configured (non-empty).
  - `WorkerSettings` requires `REDIS_URL` to be set.
  - If `EMAILJS_ENABLED=true`, all 4 `EMAILJS_*` variables are validated on startup.
  - If `GROQ_ENABLED=true`, `GROQ_API_KEY` is validated on startup.
  - Missing or invalid required variables raise `ConfigurationError` immediately at startup with a clear list of missing keys.

---

## 3. Production Secret Injection

Never commit `.env` files or bake secrets into Docker images (`ARG` / `ENV` in Dockerfiles).

- **Docker / Docker Compose (Self-Hosted):**
  - Inject runtime secrets via host environment variables, an untracked `env_file:` mounted at runtime, or Docker Secrets (`/run/secrets/*`).
  - Only pass public `VITE_*` build arguments to `frontend/Dockerfile`.
- **Render (Backend):**
  - Configure runtime variables (`APP_ENV=production`, `ALLOWED_ORIGINS`, `REDIS_URL`, `GROQ_API_KEY`, `EMAILJS_*`) in the Render Dashboard → Environment Groups / Service Environment.
- **Vercel (Frontend):**
  - Configure only public `VITE_*` variables (`VITE_BACKEND_BASEURL`, `VITE_CLOUDINARY_BASE`, `VITE_KOFI_URL`, `VITE_MOMO_QR_URL`) in Vercel Project Settings → Environment Variables.
- **GitHub Actions (CI/CD):**
  - Store deploy hooks (`VERCEL_DEPLOY_HOOK_URL`, `RENDER_DEPLOY_HOOK_URL`) in GitHub Repository Settings → Secrets and variables → Actions.
