# UrbanAxis

Frontend: **React + Vite** at the repo root (`npm run dev` → Vite, port from root `.env` `VITE_*`).

Backend: **Express + MySQL** in **`backend/`** (`npm run dev:api` from root, or `cd backend && npm run dev`).

## Frontend env (root `.env`)

Only `VITE_*` variables here — they are exposed to the browser.

```env
VITE_FRONTEND_HOST=127.0.0.1
VITE_PORT=5177
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Copy from `.env.example` and adjust. **Do not** put `JWT_SECRET`, `MYSQL_*`, or backend-only keys in this file.

## Backend env (`backend/.env`)

Server secrets and database — **not** visible to Vite.

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`: set `MYSQL_*`, `JWT_SECRET`, and optionally `SEED_ADMIN_*`. Ensure MySQL has database `urbanx` (or whatever you set for `MYSQL_DATABASE`):

```sql
CREATE DATABASE IF NOT EXISTS urbanx CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## Run both

**Terminal 1 — API (port 8000):**

```bash
npm run dev:api
```

**Terminal 2 — Vite UI (port 5177):**

```bash
npm run dev
```

`FRONTEND_ORIGIN` in `backend/.env` must include your Vite origin (e.g. `http://127.0.0.1:5177,http://localhost:5177`) so CORS allows the browser.

## API quick reference

| Method | Path | Description |
|--------|------|--------------|
| GET | `/` | JSON hello (used by frontend `pingApi`) |
| GET | `/api/health` | Health + uptime |
| POST | `/api/auth/login` | Body: `{ "username", "password" }` → `{ token, user }` |
| GET | `/api/auth/me` | Header: `Authorization: Bearer <token>` |

Default seeded admin (after first successful DB connect): `admin` / `admin123` unless you change `SEED_ADMIN_*` in `backend/.env`.

Frontend helper: `src/lib/api.js` — `getApiBaseUrl()`, `apiFetch('/api/auth/login', { method: 'POST', body: JSON.stringify({...}) })`.

## Node

Use **Node 20+** for Vite 8 and this API (see `backend/package.json` `engines`).
