# The Crusades (1095–1291): Interactive Mobile Journey

Mobile-first classroom app. Students scan a QR code and explore six Crusade sites on a dark Leaflet map. **FastAPI** is the source of truth for locations, routes, territories, and quiz grading.

## Architecture

```
crusades-app/
  backend/                 FastAPI API (data + quiz)
    app/
      main.py              App factory, CORS, optional SPA mount
      api/routes/          health, journey, quiz
      schemas/             Pydantic models (camelCase JSON)
      services/journey.py  Business logic
      data/dataset.py      Six locations, routes, territories
  src/                     Vite + React + TypeScript UI
    api/client.ts          /api/v1 client
    components/            Map, bottom sheet, timeline
    hooks/useJourney.ts    Loads journey payload
```

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/v1/health` | Liveness |
| GET | `/api/v1/journey` | Map config, public locations, routes, territories |
| GET | `/api/v1/locations` | Location list (quiz answers omitted) |
| POST | `/api/v1/quiz/{id}/answer` | Grade a quiz choice |

Vite proxies `/api` to `http://127.0.0.1:8000` during development.

## Run locally

**1. API**

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**2. Frontend** (new terminal)

```bash
npm install
npm run dev
```

Open the printed Vite URL on a phone (same Wi-Fi) or scan a QR of that URL.

## Production (one process)

```bash
npm run build
cd backend && source .venv/bin/activate
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

If `dist/` exists, FastAPI also serves the built UI.
