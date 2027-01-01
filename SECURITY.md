# Security Policy

## Supported versions

Security fixes are applied to the `main` branch and deployed to `https://flexifile.vercel.app`. Older commits and self-hosted forks are not patched separately.

## How FlexiFile handles uploaded files

- **Local-first where possible:** Lightweight image and structured-data conversions run in the browser and never leave the user's device.
- **Short server retention:** Files uploaded to the FastAPI backend are stored on temporary local disk and removed automatically after 30 minutes (`FILE_TTL_MINUTES=30`).
- **No permanent file database:** FlexiFile does not archive, index, or back up uploaded user files.
- **Encrypted transport:** Traffic to the hosted app and API uses HTTPS (TLS 1.3).
- **Size and runtime caps:** Uploads are bounded by `MAX_FILE_SIZE_MB` (default `100` MB) and conversions time out after `CONVERSION_TIMEOUT_SECONDS` (default `120` seconds).

## Reporting a vulnerability

Do not open a public GitHub issue for security vulnerabilities.

Instead, report the issue privately using one of these methods:
1. Open a private vulnerability report via GitHub Security Advisories: `https://github.com/ThangHoang54/FlexiFile/security/advisories/new`.
2. If Security Advisories are unavailable, contact the maintainer directly through the profile links on [github.com/ThangHoang54](https://github.com/ThangHoang54).

Include in your report:
- Affected component (frontend, FastAPI endpoint, specific conversion library, or Docker setup).
- Steps to reproduce or a minimal proof of concept.
- Potential impact (for example, arbitrary file read, command injection, SSRF, or denial of service).
- Any suggested mitigation, if you have one.

## Response timeline

- **Acknowledgement:** Within 3 business days.
- **Assessment and fix:** Critical issues (remote code execution, path traversal, auth/CORS bypass) are prioritized first. We will coordinate a disclosure date once a fix is merged and deployed.

## Self-hosting security notes

If you run FlexiFile yourself:
- Set `ALLOWED_ORIGINS` explicitly to your own frontend origin rather than `*`.
- Keep `DEBUG=false` in production.
- Never place private keys (`EMAILJS_PRIVATE_KEY`, `GROQ_API_KEY`) in `frontend/.env` or any `VITE_*` variable, as Vite embeds `VITE_*` values into the public client bundle.
- Keep system binaries (`ffmpeg`, `pandoc`, `libreoffice`, `unrar`/`7z`) and Python packages updated to patch upstream parser vulnerabilities.
