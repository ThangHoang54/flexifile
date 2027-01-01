# Contributing to FlexiFile

Contributions are welcome, from bug fixes and format support to documentation updates and tests. Read this guide before opening a pull request so your changes land cleanly.

## Before you start

1. Check existing issues and pull requests to avoid duplicate work.
2. For large features, new format categories, or UI overhauls, open an issue first to agree on scope.
3. Read [docs/SETUP.md](docs/SETUP.md) to get the backend and frontend running locally.
4. For frontend work, follow [frontend/docs/UI_GUIDELINES.md](frontend/docs/UI_GUIDELINES.md) so colors, typography, and tactile components stay consistent.

## Development workflow

1. Fork the repository and create a branch from `main`:
   ```bash
   git checkout -b fix/pdf-timeout
   ```
   Use a short descriptive prefix such as `fix/`, `feat/`, `docs/`, or `refactor/`.
2. Keep pull requests focused on one logical change. Do not mix unrelated formatting edits into a feature or bug fix.
3. Never commit `.env` files, API keys, or real user sample files with private data.

## Local checks

Run these checks before opening a pull request:

### Frontend

```bash
cd frontend
npm run lint
npm run build
```

### Backend

```bash
cd backend
pytest
```

If you add a new conversion path or format:
- Add unit tests covering valid input and at least one failure case (corrupted file or unsupported target).
- Update [docs/FORMATS.md](docs/FORMATS.md) and the format counts in [README.md](README.md).
- Verify that temporary input and output files are written under the configured `storage/` paths so the 30-minute cleanup job removes them.

## Reporting bugs

Include the following in your issue:
- Source format, target format, and approximate file size.
- Whether the bug happens locally, on `https://flexifile.vercel.app`, or both.
- Exact error message or HTTP status code (from the browser console or backend logs).
- Steps to reproduce, ideally with a small public sample file.

## Pull request checklist

- [ ] Changes are scoped to one issue or feature.
- [ ] Frontend builds and passes `npm run lint` (if `frontend/` changed).
- [ ] Backend tests pass with `pytest` (if `backend/` changed).
- [ ] Docs and `.env.example` files are updated if behavior or configuration changed.
- [ ] No secrets or private credentials are included in the diff.

## Support the project

Not every contribution has to be code. You can also support FlexiFile by starring the repository, sharing it with others, or helping cover server costs on [Ko-fi](https://ko-fi.com/thanghoang54).

## Code of Conduct

All contributors are expected to follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
