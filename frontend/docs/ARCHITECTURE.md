# FlexiFile Frontend Architecture Guide

<p>
  <img src="https://img.shields.io/badge/Framework-React%2018+-61dafb?style=flat-square&logo=react&logoColor=black"/>
  <img src="https://img.shields.io/badge/Styling-Tailwind%20CSS-38bdf8?style=flat-square&logo=tailwind-css&logoColor=white"/>
  <img src="https://img.shields.io/badge/Pattern-N--Tier%20Modular%20Monolith-6366f1?style=flat-square"/>
</p>

> **Scope:** This document covers the `frontend/` directory.

## 🧭 Overview

The frontend is structured as an **N-Tier Modular Monolith**. Instead of bundling code by technical type (e.g., placing all hooks together or all components together), code is divided into self-contained **Feature Modules**. Within each module, logic is strictly separated into three downward-flowing layers:

```text
Tier 1: Presentation Layer (UI Components, Layouts, Tailwind Themes)
   ↓
Tier 2: Business / State Layer (React Context, Custom State Hooks, UI Handlers)
   ↓
Tier 3: Infrastructure / Data Layer (Axios Clients, HTTP Interceptors, Native Web APIs)
```

**Strict Architectural Rules**
1. Module Isolation: A module (e.g., `features/convert/`) can never import directly from the private internals of another module. It can only import via a module's public entry point (`index.js`).

2. Downward Dependency Flow: Higher layers can import from lower layers, but lower layers (like an API client) can never import UI components or global state.

3. Cross-Cutting Concerns: Shared assets, generic context wrappers (like theme toggles), and global layout layouts sit in the `shared/` core block.

## 📁 Folder Layout (Modular Monolith)

```text
src/
├── main.jsx                 # Application entrypoint
├── App.jsx                  # Root router and suspense layout
│
├── core/                    # Shared Cross-Cutting Concerns
│   ├── config/              # Environment variables (VITE_API_URL)
│   ├── routes/              # Centralized configuration mapping
│   └── styles/              # Global Tailwind base styles
│
├── shared/                  # Common code used by multiple modules
│   ├── components/          # Reusable UI components (Buttons, Loaders, Footers)
│   ├── hooks/               # Generic utilities (useScrollToTop)
│   └── utils/               # Formatting files (bytes to human-readable string)
│
└── features/                # Domain-Specific Feature Modules
    ├── home/                # Landing page hero sections and marketing
    ├── help/                # Contact forms, EmailJS integration, FAQ lists
    ├── discover/            # SEO articles about formats (Document, Image)
    │   └── index.js         # Public interface for discover pages
    │
    └── convert/             # The Conversion Engine (The complex core)
        ├── components/      # Tier 1: UI (DropZone, FormatSelector, Progress)
        ├── hooks/           # Tier 2: State (useConversionJob, useFileValidation)
        ├── api/             # Tier 3: Infra (axiosInstance, conversionService)
        └── index.js         # Public contract exposed to App.jsx
```

## 🔁 Data Flow Lifecycle

When a user drops a file to convert it, the flow traverses the tiers sequentially:

1. **Presentation Tier**: The user drops a file into `DropZone.jsx`. The UI registers the event and fires a state function exposed by the hook layer.

2. **Business Tier**: `useConversionJob.js` catches the file, triggers localized validation rules (file size caps matching backend boundaries), maps state variables (`isUploading = true`), and passes a clean binary file to the API service.

3. **Infrastructure Tier**: `conversionService.js` constructs an HTTP `multipart/form-data` payload, transmits it via Axios to the backend, handles download streams, and passes a success object back to the business layer.

4. **State Resolution**: The business tier sets `isUploading = false`, updates stats metrics, and forces the Presentation tier to render the completed download layout.


## Module Public Interface Contract (`index.js`)
To enforce modular safety, every feature folder contains an explicit `index.js` file acting as a boundary gateway. Private components are kept hidden inside the module.

For example, `src/features/convert/index.js` only exposes what `App.jsx` needs:

```js
// Expose only the top-level orchestrator view
export { default as ConvertPage } from './components/ConvertPage';

// Expose hooks only if they must be accessed globally
export { useGlobalStats } from './hooks/useGlobalStats';
```