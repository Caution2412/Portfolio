# Deployment Guide — Anjali Singh Portfolio

This is a standard, framework-portable codebase. No Emergent-specific build tooling is required.
Everything is plain React (JSX), Tailwind CSS, FastAPI (Python) and MongoDB — open it in VS Code and edit anything.

## Stack
- `frontend/` — React 19 (CRA + craco), Tailwind CSS, framer-motion, lenis, axios, shadcn/ui components
- `backend/` — FastAPI, Motor (async MongoDB), bcrypt + PyJWT auth, httpx
- `backend/uploads/` — all image assets used by the site (portrait, GA4 charts, anonymised review screenshots)
- `backend/seed_data.py` — all initial content; seeded into MongoDB only when collections are empty
- `backend/server.py` — entire API: auth, CMS CRUD, uploads, contact + email

## Environment variables

Backend (`backend/.env` — see `backend/.env.example`):
- `MONGO_URL` — MongoDB connection string
- `DB_NAME` — database name
- `FRONTEND_URL` — public origin of the frontend (used for CORS)
- `JWT_SECRET` — any long random string (generate a new one for production)
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — seeded/updated on every backend start (change then restart)
- `EMERGENT_EMAIL_KEY`, `EMAIL_FROM_NAME`, `EMAIL_REPLY_TO`, `OWNER_EMAIL` — contact-form email (see Email section below)

Frontend (`frontend/.env` — see `frontend/.env.example`):
- `REACT_APP_BACKEND_URL` — public origin where the backend is reachable, e.g. `https://yourdomain.com`.
  The frontend calls `${REACT_APP_BACKEND_URL}/api/...`. If you serve frontend and backend from the
  same origin behind a reverse proxy (the Docker setup below does this), set it to your domain or
  leave it empty so calls become relative `/api/...`.

## Option A — Docker (everything, one command)

Requires Docker + Docker Compose. The compose file starts MongoDB, the backend, and an nginx
container that serves the built frontend and proxies `/api` to the backend.

```bash
cp backend/.env.example backend/.env    # then edit values
cp frontend/.env.example frontend/.env  # set REACT_APP_BACKEND_URL to your domain (or leave empty)
docker compose up --build -d
```

The site is then on `http://localhost` (or your server). Log in at `/admin/login` with the
`ADMIN_EMAIL` / `ADMIN_PASSWORD` from `backend/.env`.

For HTTPS put the nginx service behind your usual reverse proxy (Caddy, Traefik, nginx, Cloudflare).

## Option B — Manual / any VPS

```bash
# MongoDB: install locally or use a hosted cluster (MongoDB Atlas, etc.)

# Backend
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn server:app --host 0.0.0.0 --port 8001

# Frontend (build once, serve statically)
cd frontend
yarn install
yarn build          # outputs frontend/build
# serve frontend/build with nginx; proxy /api/* to http://localhost:8001
```

`frontend/nginx.conf` in this repo is a ready-made vhost: SPA fallback + `/api` proxy + `/api/uploads` statics.

## Email notifications (contact form)

The contact form saves every message to MongoDB (visible in admin → Messages) and sends an email
notification via `send_email()` in `backend/server.py`. Out of the box it uses Emergent's managed
email endpoint. To be fully self-hosted, point that one function at your own provider instead:

- Resend: `POST https://api.resend.com/emails` with header `Authorization: Bearer YOUR_KEY`
  and body `{from, to, subject, html, reply_to}`
- Or any SMTP/transactional provider — only `send_email()` needs changing; nothing else touches it.

## What is NOT tied to any platform
- All UI is plain JSX + Tailwind classes in `frontend/src/` — every word, color, spacing value,
  animation and breakpoint is directly editable. Nothing is stored in a proprietary format.
- All content (case studies, testimonials, reels, career, about cards, settings) lives in MongoDB
  and is editable via the built-in admin panel at `/admin`, or directly in the database, or by
  editing `backend/seed_data.py` before first seed.
- Fonts load from Google Fonts CDN (public, no key). Images are local files in `backend/uploads/`.

## Security checklist before going live
1. Rotate `JWT_SECRET` and `ADMIN_PASSWORD` in `backend/.env`.
2. Set `FRONTEND_URL` to your real domain.
3. Replace the Emergent email key with your own provider key (above).
4. Never commit `.env` files to a public repository.
