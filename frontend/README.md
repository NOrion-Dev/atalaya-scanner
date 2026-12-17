# Frontend

# Atalaya Scanner: Frontend

The web interface for Atalaya Scanner, a simple, read-only security scanner for apps built with AI coding tools. Paste a URL and get a plain-language report of common security issues.

> **Status:** early prototype. Work in progress.

## What it does

- Takes a website URL from the user
- Sends it to the backend (`POST /scan`)
- Shows the findings in a clear, readable report


## Tech stack

- [React](https://react.dev) + [Vite](https://vitejs.dev)
- TypeScript
- Tailwind CSS
- TanStack Query (API calls, loading and error states)

## Getting started

You need [Node.js](https://nodejs.org) 18 or newer. Make sure the backend is running first (see the main README in the project root).

```bash
cd frontend
cp .env.example .env     # set VITE_API_URL, never commit .env
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

### Environment variables

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL of the backend API | `http://localhost:8000` |

## API

The frontend uses one endpoint.

**`POST /scan`**

Request body:

```json
{ "url": "https://example.com" }
```

Response:

```json
{
  "url": "https://example.com",
  "status": "...",
  "findings": []
}
```

See `backend/app/main.py` for the full definition.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code for problems |

## Project structure

```
frontend/
├── src/
│   ├── components/   UI pieces (URL form, results list)
│   ├── api/          Calls to the backend
│   ├── pages/        Main screens
│   └── main.tsx      App entry point
├── public/           Static files
└── .env.example      Example environment variables
```

## Notes

- The backend must allow requests from the frontend's address (CORS), or scans will fail in the browser.
- Never put secret keys in the frontend. Anything in `VITE_` variables is visible to users.

## Author

Harsh (frontend)

## License

MIT. See the LICENSE file in the project root.