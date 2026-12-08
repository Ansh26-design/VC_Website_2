# VisCommerce Website — Project Documentation

Living documentation for the lighting-focused VisCommerce website. Keep this file
up to date as the project evolves (new pages, new asset folders, new conventions).

- Last updated: 2026-06-12
- Scope today:
  - Core pages implemented:
    - **Home (`/`)** — Landing page showcasing VisCommerce's lighting solutions, interactive sliders, features, and video presentations.
    - **Spaces365 platform page (`/spaces365-platform`)** — Detailed platform feature set presentation.
    - **Solutions-Use Cases page (`/solutions-use-cases`)** — Comprehensive layout mapping lighting commerce cases across Commercial, Residential, Hotels, Hospitals, Warehouses, Streets, Stage, and Exterior & Landscape sectors. Includes a collapsible desktop sidebar.
    - **C-Suite page (`/c-suite`)** — Executive-focused features and ROI highlights with smooth crossfade transitions.
    - **HD Render page (`/hd-render`)** — High-definition rendering showcases with custom video modals and image grid layouts.
    - **Pricing page (`/pricing`)** — Subscription details, commercials add-ons cards, and pricing layout.
    - **Executive Brief page (`/executive-brief`)** — Academic/technical documentation viewer.
    - **Demos page (`/demos`)** — Web-based 3D visualization showcase.
    - **Team page (`/team`)** — Company team profiles and vision.
    - **Book a Demo page (`/book-demo`)** — Scheduler for technical deep-dives with internal email booking pipeline.

---

## 1. Overview

A clean monorepo rebuild of the VisCommerce marketing site, narrowed to target the
**lighting industry** only. Frontend is a React + Vite SPA; the backend is an Express
server that serves the built SPA and handles a few form/email endpoints, backed by
PostgreSQL.

```
VC_Website/
├── client/            # React 19 + Vite 8 frontend (the website)
├── server/            # Express backend (serves build/, demo + mail APIs)
├── postgres/          # Postgres Dockerfile + local data volume
├── docker-compose.yml # Local Postgres + pgAdmin
└── docs/              # ← you are here
```

The frontend is built into `server/build/` and served statically by Express, so a
single Node process serves both the SPA and the API in production.

---

## 2. Tech stack

### Frontend (`client/`)
| Concern | Choice |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite 8 (`@vitejs/plugin-react`, `@vitejs/plugin-basic-ssl`) |
| Language | TypeScript 5.9 |
| Routing | react-router-dom 7 |
| State | Redux Toolkit 2 + react-redux 9 |
| Animation | framer-motion 12 |
| Icons | lucide-react |
| Responsive | react-responsive (`useMediaQuery`) |
| Toasts | react-toastify |
| Class utils | clsx |
| Lint/format | ESLint 10 (flat config) + Prettier |

> Dependencies are intentionally minimal — only what the live pages actually use. When
> adding a library, prefer the latest stable and remove it if a feature is dropped.

### Backend (`server/`)
Express 4 + TypeScript, `@aws-sdk/client-sesv2` (Amazon SES), `pg` (PostgreSQL), `puppeteer`,
`agora-access-token`. A few additional dependencies (`@supabase/supabase-js`,
`mysql2`, `cheerio`, `minisearch`) are carried over from the previous project and are
not all actively used by the two live endpoints. Scripts use `env-cmd` with
`.env.dev` / `.env.prod` and `concurrently` + `nodemon` for the watch dev loop.

---

## 3. Local development

```bash
# Frontend dev server (HTTPS, port 5173 via vite.config; dev script also passes 1234)
cd client
npm install
npm run dev

# Production build → outputs to ../server/build
npm run build

# Lint
npm run lint

# Backend (watches + runs dist/index.js)
cd ../server
npm install
npm run dev          # uses .env.dev

# Local database (Postgres + pgAdmin)
docker compose up -d
```

Backend listens on `PORT` (default **3030**). pgAdmin runs on **5050**, Postgres on **5432**.

---

## 4. Backend & API

Entry: `server/src/index.ts` (server setup, CORS, static serving, Agora token).
Application routes: `server/src/routes.ts`.

Mounted in `routes.ts`:

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api` | Health/sanity check |
| POST | `/api/book-demo` | Inserts a demo booking into Postgres + sends confirmation email |
| POST | `/api/collabmail` | Sends a collaboration email |
| GET | `*` | Serves `build/index.html` (SPA fallback) |

Defined directly in `index.ts`:

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/access_token` | Generates an Agora RTC token (legacy; carried over, with `no-cache` headers) |
| GET | `/spaces365/*` | Serves a separate static app from `public/spaces365/` (legacy) |
| GET | `/collaboration/*` | Serves a separate static app from `public/collaboration/` (legacy) |

`index.ts` also serves `public/` and `build/` statically. The built SPA is served from
`build/`.

> Note: `index.ts` still contains a hardcoded Agora `APPID`/`APP_CERTIFICATE`. These
> should be migrated to environment variables.

Mailer behavior lives in `server/src/mailer.ts`. SMTP credentials, sender address, and
recipient lists should be configured through environment variables rather than committed
in source. See [Environment variables](#environment-variables).

---

## Environment variables

Backend configuration should come from env files (`server/.env.dev`, `server/.env.prod`)
or deployment secrets. Do not commit real passwords, app passwords, or private recipient
lists in source files.

Recommended mailer variables:

```bash
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_SECURE=false
MAIL_USER=viscommercesite@gmail.com
MAIL_PASS=<gmail-app-password>
MAIL_FROM=VisCommerce <info@viscommerce.com>
MAIL_TO_INTERNAL=viscommerceform@gmail.com,rk@viscommerce.com
MAIL_TO_DEMO=viscommercemeeting@gmail.com
MAIL_TO_COLLAB=info@viscommerce.com
```

Recommended database variables for a future cleanup:

```bash
PGHOST=localhost
PGPORT=5432
PGDATABASE=viscommerce
PGUSER=postgres
PGPASSWORD=<postgres-password>
```

Current backend files still contain some legacy hardcoded values because the backend was
initially copied as-is from Ver10. New backend changes should prefer the variables above
and progressively migrate hardcoded values out of `mailer.ts` and `databasepg.ts`.

---

## 5. Database

Local Postgres via `docker-compose.yml`:

- Database: `viscommerce`
- User / password: `postgres` / `viscommerce2025`
- Port: `5432`
- Connection config: `server/src/databasepg.ts`

The demo form writes to table **`book_a_demo_table`** (see `server/src/services.ts`)
with columns:

```
first_name, last_name, email_id, phone_no, date, time,
website_url, message_data, time_zone, addedon
```

> The local Postgres data volume (`postgres/postgres_data`) is git-ignored.

---

## 6. AWS asset bucket (CloudFront)

All images, videos, and logos are **hosted remotely on the VisCommerce S3 bucket
fronted by CloudFront** — they are NOT bundled in the repo. The frontend references
them by absolute URL. Page-level asset URLs are centralized in
`client/src/Common/constants.ts` (`ASSETS_URL`, currently the Team and Spaces365
pages). Shared component assets live in small co-located modules instead:

- `Components/Nav/assets/index.ts` — logos + theme-toggle icons
- `Components/Footer/Assets/index.ts` — footer logo + social icons
- `Components/Whatsapp/assets/index.ts` — WhatsApp icon

### Base
```
https://d3t7cnf9sa42u5.cloudfront.net/
```

### Path conventions
There are two prefixes currently in use:

| Prefix | Used for |
| --- | --- |
| `websiteAssets/…` | Legacy/shared assets carried over (e.g. `LightingPageImages/`, `TeamAssets/`, `NavAssets/`, `FooterAssets/`) |
| `VC_Website_lighting/websiteAssets/…` | **New** assets created for this lighting rebuild (e.g. `TeamPageAssets/`, `Spaces365-PlarformPageAssets/`) |

> Convention going forward: place **new** assets under
> `VC_Website_lighting/websiteAssets/<PageOrFeature>/…` to keep the rebuild's assets
> separate from the legacy bucket contents.

### Folder map (in use today)
```
websiteAssets/
  NavAssets/            # logos (LogoDark, LogoWhite), theme toggle icons
  FooterAssets/         # footer logo, social icons (youtube, linkedin)
  LightingPageImages/   # legacy product stills, toc_icon
  TeamAssets/           # founder photo, 3dcommerce badge
  favicon.webp          # site favicon (referenced in index.html)
VC_Website_lighting/websiteAssets/
  TeamPageAssets/sec_2/                 # sec_2img_1 (trust) … sec_2img_7 (team cards) + icon-1…6
  Spaces365-PlarformPageAssets/
    sec_1/                              # Introduction slide media (sec_1img_1…6)
    sec_2/                              # Onboarding step images (sec_2img_1…7)
    sec_2/reference_icon/               # References section icons (icon-1…8)
  SolutionsPageAssets/                  # Header, footer, and Img_1...10 for Solutions-Use Cases
  CSuitePageAssets/                     # img_1...7 for C-suite features
  LandingPageAssets/                    # hero.webp, khronosorg.png for Homepage landing page
```

> The Spaces365 bucket prefix is `Spaces365-PlarformPageAssets` (note the existing
> spelling); keep it consistent when adding new assets there.

### Rules
1. **Never hardcode CloudFront URLs inline in JSX.** For page assets, add a key to
   `ASSETS_URL` in `constants.ts` and reference `ASSETS_URL.MY_KEY`; for shared component
   assets, use the co-located `assets/index.ts` module (Nav, Footer, Whatsapp).
2. Use **`.webp`** for images where possible; `.mp4` for video; `.svg` for icons.
3. Keep `constants.ts` trimmed to keys that are actually used.

---

## 7. Frontend architecture

```
client/src/
├── main.tsx                       # React root + Redux Provider
├── App.tsx                        # Router, Nav/MobileNav, Footer, ToastContainer, theme effects
├── index.css                      # Global reset + Poppins import
├── Common/constants.ts            # ASSETS_URL (Team + Spaces365 CloudFront URLs)
├── Redux/
│   ├── Store.ts                   # configureStore
│   └── GlobalState/               # themeSlice, isMobile, isTablet
├── Components/
│   ├── Nav/                       # Nav (desktop, dropdowns), MobileNav, NavMenuMobile,
│   │                              #   ThemeToggle, MobileThemeToggle, navData.ts, assets/
│   ├── Footer/                    # Footer + Assets/
│   ├── UI/                        # Button, Container (shared primitives)
│   └── Whatsapp/                  # floating WhatsApp button + assets/
    └── Pages/
        ├── index.tsx                  # Route table
        ├── ScrollToTop.tsx
        ├── BookDemo/                  # Book a Demo page
        ├── CSuite/                    # C-Suite page
        ├── Company/Team/              # Team page
        ├── Demos/                     # Demos page (Visualization3D)
        ├── HDRender/                  # HD Render page
        ├── Home/                      # Home landing page
        ├── Pricing/                   # Pricing page
        ├── SolutionsUseCases/         # Solutions & Use Cases page
        ├── Spaces365/                 # Spaces365 platform page
        └── Whitepaper/                # Executive Brief page
```

### Routing
Routes are declared in `client/src/Pages/index.tsx`:
```
/                        → Home
/team                    → Company/Team
/spaces365-platform      → Spaces365
/book-demo               → BookDemo
/hd-render               → HDRender
/solutions-use-cases     → SolutionsUseCases
/c-suite                 → CSuite
/pricing                 → PricePage
/executive-brief         → WhitepaperPage
/demos                   → Demos
```

Navigation links/dropdowns are configured in `Components/Nav/navData.ts` (a flat list of
items, each either a direct `link` or a `dropdown` with `children`). The desktop `Nav`
renders dropdowns; below 900px `App.tsx` swaps in `MobileNav` + `NavMenuMobile` (slide-in
sidebar).

### State (Redux)
Only three slices, all in `Redux/GlobalState/`:
- `themeSlice` — `{ dark: boolean }` (+ `themeToggle`, `themePayloadToggle`)
- `mobileSlice` — `{ isMobile: boolean }`
- `tabletSlice` — `{ isTablet: boolean }`

Read state with a typed selector: `useSelector((s: RootState) => s.themeSlice.dark)`.

### Theming
The site currently **defaults to light mode** and the theme toggle is effectively
disabled (the `prefers-color-scheme` initialization in `App.tsx` is commented out).
`App.tsx` still keeps the `<body>` background in sync with the `dark` flag. Components read the `dark` flag and switch styles via CSS variables scoped to a root class (e.g. `.team--dark` / `.team--light`, `.spaces365--dark` / `.spaces365--light`, `.solutions-use-cases--dark` / `.solutions-use-cases--light`, etc.). When re-enabling the toggle, restore the commented-out
effect in `App.tsx`.

---

## 8. Design conventions

### Color palette
| Token | Value | Usage |
| --- | --- | --- |
| Primary / accent | `#FF3D2E` | CTAs, nav buttons/hover, eyebrows, icons, highlights |
| CTA gradient | `#FF3D2E → #C62828` | Closing CTA bands |
| Dark background | `#090B0D` | Page bg (dark) |
| Dark surface/card | `#141414` / `#181818` | Cards (dark) |
| Light background | `#FFFFFF` | Page bg (light) |
| Light surface alt | `#F6F6F6` | Alternating sections (light) |
| Text (dark mode) | `#FFFFFF` | Primary text on dark |
| Text (light mode) | `#090B0D` | Primary text on light |
| Muted text (dark) | `#A0AEC0` | Secondary text on dark |
| Muted text (light) | `#4A5568` | Secondary text on light |

> Use `#FF3D2E` as the single brand accent red across pages and shared components.
> Define page-level colors as CSS variables on the page root (see `Team.css`,
> `Spaces365.css`) and switch them with a `--dark` / `--light` modifier class rather
> than sprinkling hex values through the JSX.

### Typography
- Font family: **Poppins** (Google Fonts), imported in `index.css` and preconnected
  in `index.html`. Applied globally via the `*` reset.
- Headings: weight 600–800; hero uses `clamp()` for fluid sizing.
- Body: weight 400; muted color for secondary copy; line-height ~1.6–1.7.

### Layout & components
- Wrap section content in the shared `Components/UI/Container` for consistent max-width
  and horizontal padding.
- Use `Components/UI/Button` with `varient="primary" | "secondary" | "transparent"`.
- Cards: rounded corners (12–20px), 1px theme border, subtle shadow, hover lift
  (`translateY(-6px)`).
- Section vertical rhythm: ~64–88px padding; responsive grids collapse to 1 column
  at ≤768px.
- Animations: `framer-motion` fade/slide-in on view (`whileInView`, `once: true`).

### Responsiveness
Breakpoints used: mobile ≤768px, tablet ≤900–1024px. `App.tsx` swaps `Nav` for
`MobileNav` using `react-responsive`.

---

## 9. Adding a new page (recipe)

1. Create `client/src/Pages/<Area>/<PageName>/index.tsx` (+ a `.css` file with a
   root class and `--dark`/`--light` variables).
2. Add any remote images as keys in `Common/constants.ts` (`ASSETS_URL`), uploaded
   under `VC_Website_lighting/websiteAssets/<Page>/…` on the bucket.
3. Register the route in `client/src/Pages/index.tsx`.
4. Add nav/footer links if the page should be discoverable (`Components/Nav/navData.ts`,
   `Components/Footer/Footer.tsx`).
5. Run `npm run lint` and `npm run build` to verify.

---

## 10. Coding conventions

- TypeScript everywhere; type Redux selectors with `RootState`.
- No hardcoded asset URLs in components — go through `ASSETS_URL`.
- Prefer CSS files with theme variables over inline hex values.
- Keep dependencies and `constants.ts` keys trimmed to what is actually used.
- Prettier: 2-space indent, single quotes, 100 char width, one attribute per line.
- Run `npm run lint` (ESLint flat config) before committing; it must pass clean.
