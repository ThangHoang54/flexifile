<p align="center">
  <img src="frontend/public/FlexiFile-Logo.png" alt="FlexiFile logo" width="120"/>
</p>

<h1 align="center">FlexiFile</h1>

<p align="center">
  Open-source file converter supporting 73 formats across 163 conversion paths. No login, no watermarks, no paid APIs.
</p>

<p align="center">
  <a href="https://flexifile.vercel.app">Live App</a> ·
  <a href="docs/FORMATS.md">Supported Formats</a> ·
  <a href="docs/SETUP.md">Setup Guide</a> ·
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="SECURITY.md">Security</a> ·
  <a href="CITATION.md">Citation</a>
</p>

<p align="center">
  <a href="https://ko-fi.com/thanghoang54">
    <img src="https://ko-fi.com/img/githubbutton_sm.svg" alt="Support FlexiFile on Ko-fi" />
  </a>
</p>

## Overview

FlexiFile converts documents, images, audio, video, archives, and structured data using open-source libraries. Lightweight image and data conversions run locally in the browser. Larger or server-side jobs run on a FastAPI backend and are deleted automatically after 30 minutes.

| Category  | Formats | Conversion Paths |
|-----------|:-------:|:----------------:|
| Documents | 11      | 28               |
| Images    | 23      | 37               |
| Media     | 19      | 51               |
| Archives  | 10      | 23               |
| Data      | 10      | 24               |
| **Total** | **73**  | **163**          |

## Key details

- **No account required:** Open the app, drop a file, and download the output.
- **Short retention:** Server-side uploads and converted files are purged after 30 minutes by default (`FILE_TTL_MINUTES=30`).
- **No ads or watermarks:** All 163 conversion paths are available without paywalls.
- **Optional assistant:** Includes Flexi, a format-help chat widget backed by Groq when `GROQ_ENABLED=true`.
- **Self-hostable:** Runs via Docker Compose or as standalone FastAPI and Vite processes.

## Tech stack

| Layer      | Technology |
|------------|------------|
| Frontend   | React 19, Vite 8, Tailwind CSS 4 |
| Backend    | Python 3.12, FastAPI, Redis worker queue |
| Conversion | Open-source Python libraries (see [docs/FORMATS.md](docs/FORMATS.md)) |
| AI chat    | Groq API (optional, disabled by default) |
| Deployment | Vercel (frontend), Render (backend), Docker Compose (local/self-hosted) |

## Quick start

### Docker

```bash
git clone https://github.com/ThangHoang54/FlexiFile.git
cd FlexiFile
docker compose up --build
```

| Service  | Local URL |
|----------|-----------|
| Web app  | `http://localhost:3000` |
| API      | `http://localhost:8001` |
| API docs | `http://localhost:8001/docs` |

For manual installation and environment variables, read [docs/SETUP.md](docs/SETUP.md) and [docs/CONFIGURATION.md](docs/CONFIGURATION.md).

## Project layout

```text
FlexiFile/
├── backend/              # FastAPI API, conversion engines, worker queue, tests
├── frontend/             # React + Tailwind CSS client
├── docs/                 # Setup, supported formats, configuration, and SEO notes
├── docker-compose.yml    # Local multi-container stack
├── render.yaml           # Render deployment manifest
└── LICENCE               # MIT license
```

## Documentation and community

- [docs/FORMATS.md](docs/FORMATS.md): Full matrix of 73 formats, 163 paths, and underlying libraries.
- [docs/SETUP.md](docs/SETUP.md): Docker and manual setup for Windows, macOS, and Linux.
- [docs/CONFIGURATION.md](docs/CONFIGURATION.md): Environment variables and runtime settings.
- [CONTRIBUTING.md](CONTRIBUTING.md): Branch workflow, local checks, and pull request guidelines.
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md): Expected behavior for contributors and maintainers.
- [SECURITY.md](SECURITY.md): File handling model and how to report vulnerabilities.
- [CITATION.md](CITATION.md): Citation formats (APA, BibTeX, IEEE, Chicago).

## Support & community

FlexiFile is free, open-source, and has no ads, watermarks, or paywalls. If it saves you time, you can help cover server hosting costs and ongoing development on [Ko-fi](https://ko-fi.com/thanghoang54) (or via the **Sponsor** button at the top of this repository).

### Stay connected

- **Follow updates on Ko-fi:** Get development updates, release notes, and behind-the-scenes posts at [ko-fi.com/thanghoang54](https://ko-fi.com/thanghoang54).
- **Suggest formats or report bugs:** Open an issue in [GitHub Issues](https://github.com/ThangHoang54/FlexiFile/issues).
- **Contribute:** See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup and pull request guidelines.

### Supporters

Thank you to everyone who supports FlexiFile on Ko-fi—your support keeps the live converter fast, private, and free for everyone. Supporters who opt in are acknowledged here.

## Author

Built by [Hoang Minh Thang](https://github.com/ThangHoang54) ([LinkedIn](https://www.linkedin.com/in/thanghoangm54) · [Ko-fi](https://ko-fi.com/thanghoang54)).

## License

MIT License. See [LICENCE](LICENCE).
