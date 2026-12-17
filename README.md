# Atalaya Scanner

A simple, read-only security scanner for apps built with AI coding tools.
Paste a URL and get a plain-language report of common security issues.

> Status: early prototype. Work in progress.

*Atalaya* means "watchtower" in Spanish.

## What it checks (first version)

- Exposed secret API keys in public JavaScript
- Database tables readable without logging in (Supabase)
- Missing common security headers

## Responsible use

Only scan applications you own or have explicit permission to test.
The scanner is passive and read-only. It does not try to exploit anything.

## Tech stack

- Backend: Python, FastAPI
- Frontend: React, Vite, TypeScript, Tailwind CSS

## Getting started

```bash
git clone <repo-url>
cd atalaya-scanner
cp .env.example .env          # fill in your own values, never commit .env

cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Run the tests from the `backend` folder:

```bash
pytest
```

## Project structure

- `backend/` API and scanners (Python, FastAPI)
- `frontend/` web interface
- `test-app/` demo app with deliberate flaws (FAKE keys only)
- `docs/` team agreements and weekly progress

## Authors

- Nataly (backend)
- Harsh (frontend)

## License

MIT. See the LICENSE file.
