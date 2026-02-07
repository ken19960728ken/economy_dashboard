# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Economy Dashboard — a full-stack dashboard displaying macro economic indicators and financial market data from the FRED API.

## Tech Stack

- **Backend**: Python FastAPI + fredapi + cachetools (in-memory TTL caching)
- **Frontend**: React (Vite) + Recharts + Tailwind CSS + Axios
- **Data Source**: FRED API (key stored in `backend/.env`)

## Commands

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload          # runs on port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev                         # runs on port 5173, proxies /api to :8000
npm run build                       # production build
```

## Architecture

```
economy_dashboard/
├── backend/
│   ├── main.py              # FastAPI app, CORS, router registration
│   ├── config.py            # FRED series IDs, cache TTLs, env config
│   ├── fred_client.py       # FRED API wrapper with TTL caching
│   ├── models/schemas.py    # Pydantic response models
│   └── routers/
│       ├── macro.py         # /api/macro/ endpoints
│       └── markets.py       # /api/markets/ endpoints
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── api/             # Axios client + fetch functions
│       ├── hooks/           # useDateRange, useIndicator
│       ├── components/      # Layout, Dashboard, charts, cards
│       └── sections/        # MacroSection, MarketsSection
```

## API Endpoints

- `GET /api/health` — health check
- `GET /api/macro/?start=&end=` — all macro indicators
- `GET /api/macro/{key}` — single macro indicator
- `GET /api/markets/?start=&end=` — all market indicators
- `GET /api/markets/{key}` — single market indicator

## Configuration

FRED API key must be set in `backend/.env`:
```
FRED_API_KEY=your_key_here
```
