# Prismara Quest

Prismara Quest is a bilingual-ready, multilingual editorial and music platform exploring the philosophy of human–AI collaboration. It combines long-form editorial content (Philosophy, Culture, Arts, Science), a curated Music Library with an always-available Audio Player, and a Donation System, on top of a React + Vite frontend backed by PocketBase.

This document is part of **Phase III — Migration to an Independent Production Platform**. It is documentation only: no application code has been changed to produce it.

## Architecture at a glance

- **Frontend:** React 18 + Vite 7 (SPA, route-based code-splitting via `React.lazy`), Tailwind CSS, shadcn/ui + Radix primitives
- **Backend/data:** PocketBase (SQLite-backed), consumed directly from the browser via `pocketbaseClient.js`
- **API:** Express.js (Node ESM) for server-side/3rd-party integrations
- **Build:** Vite build + a `postbuild` static pre-rendering pass (`scripts/prerender.mjs`) for editorial routes
- **Monorepo layout:** npm workspaces — `apps/web`, `apps/api`, `apps/pocketbase`

See `ARCHITECTURE.md` for the full layered breakdown and diagrams, and `PHASE_III_MIGRATION_REPORT.md` for the current migration status (Verified / Implemented / Needs Verification / Roadmap / Risks).

> **New here? Start with [`FOUNDATION.md`](FOUNDATION.md)** — the concise (15–20 minute)
> architectural reference and primary entry point into Prismara's philosophy, architecture,
> governance, and vision. It is the frozen Version 1 Foundation (Phase XIX, tag `v1.0-foundation`)
> and links out to every deeper document.

## Monorepo layout

```
apps/
  web/          React + Vite frontend (port 3000)
  api/          Express API server (port 3001)
  pocketbase/   PocketBase binary, pb_migrations/, pb_hooks/ (port 8090)
vault/          Internal wiki, skills, and engineering journals
scripts/        Project-level utility scripts (e.g. export-project.sh)
```

## Prerequisites

- Node.js **22.x** (see `.nvmrc`)
- npm **10.x**
- A PocketBase binary compatible with the schema in `apps/pocketbase/pb_migrations/` (bundled at `apps/pocketbase/pocketbase`)

## Getting started (clean environment)

```bash
# 1. Install dependencies (root + all workspaces)
npm install

# 2. Configure environment variables
cp .env.local.example .env.local
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
# then fill in real values (PocketBase URL, Stripe/PayPal keys, etc.)

# 3. Run all services in development mode
npm run dev
```

`npm run dev` runs, concurrently:
- `apps/web` — Vite dev server on port 3000
- `apps/api` — Express API on port 3001
- `apps/pocketbase` — PocketBase on port 8090

## Building for production

```bash
npm run build
```

This runs `vite build` for `apps/web` (output to `dist/apps/web`) followed automatically by the `postbuild` pre-rendering pass (`scripts/prerender.mjs`), which serves the built SPA locally and snapshots editorial routes (Home, Philosophy, About, Our Mission, Culture, Arts, Science, and hidden-but-indexable Creations/Archive/Network/Gontani) into static HTML with full SEO metadata and JSON-LD.

To preview the production build locally:

```bash
npm run start   # apps/api + apps/pocketbase
# in apps/web:
npm run --prefix apps/web start   # vite preview, port 3000
```

## Routes

See `ARCHITECTURE.md §Routing` and `vault/wiki/PRISMARA_RENDERING_MAP.md` for the full, authoritative route table and each route's current/target rendering mode.

## Key preserved systems

- **Audio Player** — globally mounted (`PlayerRoot.jsx`) outside the router tree; persists across navigation.
- **Music Library** — PocketBase `unified_music_library` collection; full catalog, no pagination/truncation.
- **Donation System** — PocketBase `donations` collection; crypto and manual payment methods.
- **SEO & structured data** — centralized in `src/lib/structuredData.js`, rendered via `SEOHead.jsx` and `Layout.jsx` (Organization, Person, WebSite, WebPage, MusicRecording, MusicAlbum, AudioObject JSON-LD).
- **Translations** — `src/lib/translations.js` + `LanguageContext`, with hreflang tags generated per `SUPPORTED_LOCALES`.

## Documentation index

| Document | Purpose |
|---|---|
| `README.md` | This file — project overview and quick start |
| `CONTRIBUTING.md` | How to contribute, coding conventions, PR process |
| `CHANGELOG.md` | Version history (Keep a Changelog format) |
| `DEPLOYMENT.md` | Hostinger Business Hosting deployment architecture |
| `ARCHITECTURE.md` | Layered architecture + system diagrams |
| `PHASE_III_MIGRATION_REPORT.md` | Verified / Implemented / Needs Verification / Roadmap / Risks |
| `ROADMAP.md` | AI-first publishing migration roadmap (documentation only, not implemented) |
| `SECURITY.md` | Security policy and vulnerability reporting |
| `LICENSE` | Project license |
| `CODEOWNERS` | Code ownership map |
| `vault/wiki/*.md` | Deep-dive engineering references (SEO blueprint, rendering map, pre-render feasibility) |

## License

See `LICENSE`.
