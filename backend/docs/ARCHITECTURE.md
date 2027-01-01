# FlexiFile Backend Architecture

<p>
  <img src="https://img.shields.io/badge/Framework-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white"/>
  <img src="https://img.shields.io/badge/Language-Python%203.12+-3776ab?style=flat-square&logo=python&logoColor=white"/>
  <img src="https://img.shields.io/badge/Pattern-Modular%20Layered%20Architecture-6366f1?style=flat-square"/>
</p>

> **Scope:** This document covers the `backend/` folder only.

## Overview

The backend is organized into clear, decoupled top-level modules under `backend/app/` so that FastAPI handles HTTP requests and job coordination while independent workers execute resource-intensive conversions:

```text
app/api        -> HTTP routes and FastAPI request dependencies
app/services   -> Application-level business logic and orchestration
app/schemas    -> Shared request, response, and job contracts
app/queue      -> Asynchronous job submission and retrieval interface
app/storage    -> File storage abstraction and cleanup scheduling
app/converters -> Conversion handlers and format registry
app/worker     -> Background conversion execution (FastAPI-independent)
app/core       -> Configuration, exceptions, constants, logging, lifespan
```

## Module Dependency Rules

Dependencies flow strictly downward with zero circular imports:

- `api` may import `services`, `schemas`, `core` (never `converters`, `worker`, or raw filesystem storage).
- `services` may import `schemas`, `storage`, `queue`, `converters`, `core`.
- `worker` may import `schemas`, `storage`, `queue`, `converters`, `core` (never `api` or FastAPI).
- `queue` may import `schemas`, `worker`, `core`.
- `storage` and `converters` may import `core` and low-level `infrastructure` adapters.
- `schemas` and `core` have no dependencies on upper layers.

## Folder Layout

```text
backend/
├── main.py
├── app/
│   ├── api/                 # HTTP routes & FastAPI dependencies
│   ├── services/            # Business logic (conversion, chat, stats, subscribe)
│   ├── schemas/             # Shared Pydantic contracts
│   ├── storage/             # StorageInterface & adapters
│   ├── queue/               # JobQueue interface & adapters
│   ├── converters/          # ConverterAdapter & category converters
│   ├── worker/              # ConversionWorker execution runner
│   ├── core/                # Config, exceptions, logging, lifespan
│   └── infrastructure/      # Legacy conversion engines & compatibility helpers
├── docs/
│   └── ARCHITECTURE.md
└── tests/
    └── unit/
```

## Request Flow (Convert)

1. **`app/api/routes/*`**: Validates multipart input and `Content-Length`, then delegates to `ConversionService`.
2. **`app/services/conversion_service.py`**: Persists the upload through `StorageInterface` and submits the job through `JobQueue`.
3. **`app/queue/*` & `app/worker/runner.py`**: Dispatches execution to `ConversionWorker`, which invokes `ConverterAdapter` and writes outputs via `StorageInterface`.
4. **Download (`app/api/routes/download.py`)**: Resolves output artifacts via `ConversionService` / `StorageInterface` and schedules post-download cleanup.

<p align="center">
  <sub>← <a href="../README.md">Back to Backend README</a></sub>
</p>
