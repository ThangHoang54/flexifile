# FlexiFile Frontend Page & Layout Guide

<p>
  <img src="https://img.shields.io/badge/Routing-React%20Router%20v6-ca4245?style=flat-square&logo=react-router&logoColor=white"/>
  <img src="https://img.shields.io/badge/Loading-React%20Suspense-61dafb?style=flat-square&logo=react&logoColor=black"/>
</p>

## 🗺️ Application Map

FlexiFile compiles four master application routes, optimized via lazy-loaded components wrapped in asynchronous boundaries:

```text
/                  -> HomePage (Marketing, Format quick-links)
/convert           -> ConvertPage (DropZone processing environment)
├── data/
│   └── options.js              # Pure static mapping criteria
├── utils/
│   ├── getFileExtension.js     # Isolated naming extraction helpers
│   ├── getOutputExtenstion.js  # Targeted format determination helpers
│   └── estimateConversionTime.js# Predictive processing analytics logic
├── api/
│   └── conversionClient.js     # Tier 3: Isolated Network Engine
├── hooks/
│   └── useConversionJob.js     # Tier 2: Stateful State-machine Orchestrator
└── components/
    ├── ConvertFile.jsx         # Tier 1: Clean View Presentation Layer
    └── ConvertPage.jsx         # Module Entry View Wrapper
/discover          -> DiscoverPage (SEO Content, Documentation articles)
  ├── /            -> General Article Overview
  ├── /documents   -> Document Formats Deep Dive
  ├── /images      -> Image Formats Deep Dive
  ├── /media       -> Media (Audio/Video) Formats Deep Dive
  ├── /archives    -> Archive Formats Deep Dive
  └── /data        -> Structure Data Formats Deep Dive
/help              -> HelpPage (FAQ, Contact & Support Form)
* -> NotFoundPage (404 Fallback error page)
```
## 💎 Specific Page Architectural Rules

1. `ConvertPage` Module
Must implement loading state flags natively (`IDLE`, `UPLOADING`, `CONVERTING`, `COMPLETED`, `FAILED`).

Must capture and cleanly format backend error responses matching the `API.md` contract (`error`, `message`, `cause`), displaying them in user-friendly toast layouts rather than raw error text blocks.

2. `DiscoverPage` Module
To keep asset bundles lean, layout graphics or descriptions for static formats should be written directly in their respective article files (`DocumentArticle.jsx`, `ImageArticle.jsx`, etc.) instead of mixing with global structural code.

3. `HelpPage` Module
The Presentation tier (forms) takes user input, but the delivery of emails (EmailJS handling) must be cleanly delegated to the Infrastructure Tier file inside that module (`features/help/api/emailClient.js`).