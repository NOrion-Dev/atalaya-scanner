# Scan API v0.1 • proposed for frontend review

## Try the report locally

Run these commands from the repository root in two separate terminals.
The mock reads only the example files. It never contacts the submitted site.
Use example.com for all five scenarios. Reports always show this fixed example URL.

**Terminal 1** (Python 3.10+, Bash)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn mock_api:app --host 127.0.0.1 --port 8001
```

**Terminal 2** (Bash)

```bash
cd frontend
npm ci
VITE_API_URL=http://127.0.0.1:8001/success npm run dev -- --strictPort
```

Open http://localhost:5173 and enter `https://example.com` in the local demo.
Confirm the form checkbox for this simulation. No live checks run.
To switch scenarios, stop Vite and rerun its last command replacing
`success` with another path below. The client appends `/scan` automatically.
Restart with plain `npm run dev` to restore your normal environment.

| Path | HTTP | Expected UI | JSON |
| --- | --- | --- | --- |
| success | 200 | Two cards grouped by severity | [Report](examples/scan-success.json) |
| clean | 200 | Completed with zero findings | [Empty report](examples/scan-clean.json) |
| invalid-url | 422 | Validation message even with a valid demo URL | [Validation](examples/scan-invalid-url.json) |
| error | 500 | Service error and retry | [Error](examples/scan-error.json) |
| timeout | 504 | HTTP timeout message | [Gateway timeout](examples/scan-timeout.json) |

A 504 is an immediate HTTP response. The separate browser timeout occurs when
the client aborts after 60 seconds without a response. To inspect loading,
enable network throttling in browser developer tools.

## Request and response

`GET /health` returns HTTP 200 with `{"status":"ok"}` on the main API.
`POST /scan` accepts JSON with one required HTTP(S) URL. Only submit apps
you own or have explicit permission to test. Keep credentials out of URLs.

```json
{"url":"https://example.com"}
```

The main API still returns HTTP 200 with a placeholder. Display “Checks are
not available yet” and never interpret this state as a clean report.

```json
{"url":"https://example.com/","status":"not_implemented","findings":[]}
```

- `url` is a normalized URL string. A trailing slash may be added.
- `status` is `not_implemented` or `completed`. Only the mock returns completed reports today.
- `findings` is always an array. Derive the count from its length.
- Each finding requires nonempty strings for `id`, `title`, `description` and `recommendation`.
  Its required `severity` is one of `critical`, `high`, `medium`, `low`, `info`.
- HTTP 422 uses FastAPI's validation array. Read `detail[0].msg`.
  Mock 500 and 504 use a string in `detail`. Keep errors separate from reports.

## Integration checklist

Compare with [the TypeScript client](../frontend/src/api/scan.ts).
Verify the cards, empty state, retry and mobile layout. Please flag missing
fields in the PR before we finalize v0.1. Main API browser access still needs
a local proxy or CORS configuration during integration. Only the mock currently
allows requests from Vite on port 5173.

Run `python -m pytest -q` from backend with the virtual environment active.
For interactive schema docs, open http://127.0.0.1:8001/docs for the mock
or run `python -m uvicorn app.main:app` and open http://127.0.0.1:8000/docs
for the main API.
