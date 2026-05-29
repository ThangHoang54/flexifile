# FlexiFile Backend Architecture

<p>
  <img src="https://img.shields.io/badge/Framework-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white"/>
  <img src="https://img.shields.io/badge/Language-Python%203.10+-3776ab?style=flat-square&logo=python&logoColor=white"/>
  <img src="https://img.shields.io/badge/Pattern-N--Tier%20Monolith-6366f1?style=flat-square"/>
</p>

> **Scope:** This document covers the `backend/` folder only.

## 🧭 Overview

The backend is built as an **N-Tier Monolith**, ensuring a strict separation of concerns across layers. Dependencies flow strictly downwards; a lower tier cannot import from a higher tier.

```text
Tier 1: Presentation (API Routes, Request/Response Schemas, Middleware)
   ↓
Tier 2: Business Logic (Conversion Manager, Application State/Stats)
   ↓
Tier 3: Infrastructure & Data (File Storage, External CLI Tools, OS Libraries)
```

## 📁 Folder Layout (N-Tier)

```
backend/
├── main.py
├── app/
│   ├── presentation/        # Tier 1: Presentation
│   │   ├── api/             # FastAPI routers (document, image, etc.)
│   │   ├── dependencies/    # FastAPI request guards (auth, size limits)
│   │   └── schemas/         # Pydantic request/response models
│   │
│   ├── business/            # Tier 2: Business Logic
│   │   ├── managers/        # Job orchestration & business rules
│   │   └── stats.py         # Application metrics & counters
│   │
│   ├── infrastructure/      # Tier 3: Infrastructure & Data
│   │   ├── storage/         # File I/O, directory management, cleanup
│   │   ├── converters/      # 3rd-party integration & legacy bridges
│   │   └── legacy/          # Legacy conversion modules (convert_*_to_*)
│   │
│   └── core/                # Cross-Cutting Concerns
│       ├── config.py        # Environment variables & settings
│       ├── exceptions.py    # Global error definitions
│       ├── logging.py       # Logger configuration
│       └── lifespan.py      # App startup/shutdown events
├── docs/
│   └── ARCHITECTURE.md
└── tests/
    ├── unit/
    └── integration/
```

## 🔁 Request Flow (Convert)

1. **Presentation Tier**: (`app/presentation/api/*.py`) Receives the multipart form data, validates the payload using Pydantic schemas, and hands the data off to the Business Tier.

2. **Business Tier**: (`app/business/managers/conversion_manager.py`) Manages the conversion lifecycle. It requests the Infrastructure tier to save the file, triggers the conversion, enforces timeouts, and updates metrics.

3. **Infrastructure Tier**: - `storage/file_store.py` saves the upload to `storage/uploads/{job_id}`.
- - `converter_adapter.py` locates the correct legacy function, enforces strict timeouts, and executes the OS-level conversion tool.

4. **Response**: The Presentation Tier wraps the Business tier's result in a `GlobalSuccessResponse` and serves it to the client. If an error occurs anywhere, the Global Exception Handler in `main.py` intercepts it and formats a standard API error.

<p align="center">
  <sub>← <a href="../README.md">Back to Backend README</a></sub>
</p>`
