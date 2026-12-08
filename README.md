# VisCommerce Website (Lighting Focus)

## Structure

- `client/` — React 19 + Vite 8 frontend (lighting marketing site)
- `server/` — Express backend (demo booking, mail, static build)
- `postgres/` — Postgres Dockerfile + local data volume
- `docker-compose.yml` — local Postgres + pgAdmin

## Development

```bash
# Frontend (HTTPS on port 5173 via vite.config; dev script uses 1234)
cd client
npm install
npm run dev

# Production build (outputs to server/build)
npm run build

# Backend
cd ../server
npm install
npm run dev          # uses .env.dev

# Local database (Postgres + pgAdmin)
docker compose up -d
```

## Current scope

- Routes:
  - `/` — Home page
  - `/spaces365-platform` — Spaces365 platform page
  - `/solutions-use-cases` — Solutions & Use Cases page
  - `/c-suite` — C-Suite page
  - `/hd-render` — HD Render page
  - `/pricing` — Pricing page
  - `/executive-brief` — Executive Brief page
  - `/demos` — Demos page
  - `/team` — Team page
  - `/book-demo` — Book a Demo page
- Nav has standard top-level links plus a dedicated mobile nav sidebar.
- Theme currently defaults to **light**; the theme toggle is disabled for now.
- Add new pages under `client/src/Pages/` and register them in `client/src/Pages/index.tsx`.

## Documentation

See [`docs/README.md`](docs/README.md) for the full project guide: architecture, API,
database, the AWS/CloudFront asset bucket conventions, and the design system
(color scheme, fonts, component and code conventions).
