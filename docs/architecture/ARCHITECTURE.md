# Prismara Quest — Layered Architecture

**Status:** Documentation only. No files have been moved to produce this document; it describes the current architecture in layers and the target diagram for future evolution.

## 1. Layers

### 1.1 Presentation Layer
- `apps/web/src/components/Layout.jsx`, navigation, `AtmosphericBackground.jsx`, `Card.jsx`, shadcn/ui primitives (`src/components/ui/*`).
- Responsible for visual chrome shared across routes: header/nav, footer, background treatments, design tokens (`index.css`, `tailwind.config.js`).

### 1.2 Editorial Layer
- Pages: `HomePage`, `AboutPage`, `OurMissionPage`, `PhilosophyPage`, `CulturePage`, `ArtsPage`, `SciencePage`, plus placeholder routes `CreationsPage`/`ArchivePage`/`NetworkPage`/`gontani`.
- Content source: mostly static JSX + `translations.js` strings; `articles` PocketBase collection backs any admin-authored long-form content.
- This is Prismara's philosophical core (per `vault/wiki/PRISMARA_AI_SEO_BLUEPRINT.md`) and the primary target for future pre-rendering/AI-readability work.

### 1.3 Interactive Layer
- Music Library browsing (`MusicLibraryPage`, related components), Audio Player (`PlayerRoot.jsx`, `AudioPlayerContext.jsx`), Donation System (`DonationContext.jsx`, checkout/payment pages), Cart (`useCart.jsx`).
- All state here is client-only and session/runtime-driven; cannot be pre-rendered without losing correctness (see `PRISMARA_RENDERING_MAP.md` §"Dynamic" routes).

### 1.4 Data Layer
- `apps/web/src/lib/pocketbase.js`, `hooks/usePocketBase.js`, `AuthContext.jsx` — the frontend's data-access boundary.
- All persistence, auth, and file storage flow through PocketBase; no direct DB access from the browser outside this boundary.

### 1.5 PocketBase Layer
- `apps/pocketbase/pb_migrations/*` (schema, versioned, applied on deploy) and `pb_hooks/*.pb.js` (server-side event logic, mailer).
- Collections: `unified_music_library`, `albums` (referenced), `articles`, `donations`, `orders`, `payments`, `payment_events`, `payment_methods`, `purchases`, `download_events`, `live_sessions`, plus audit/backup/protection collections (`music_audit_trail`, `protected_records`, `protected_files`, `backup_manifest`).

### 1.6 Static Assets
- `apps/web/public/*` — favicon, manifest, robots.txt, sitemap.xml, fonts (via Google Fonts import), exported archives.
- PocketBase-hosted files (audio, artwork, avatars) served from PocketBase's file storage, referenced by URL from records.

### 1.7 SEO Layer
- `apps/web/src/lib/structuredData.js` (JSON-LD builders), `components/SEOHead.jsx` (per-page meta/JSON-LD), `Layout.jsx` (site-wide JSON-LD), `public/robots.txt`, `public/sitemap.xml`.
- Single source of truth for canonical URLs, hreflang, Open Graph, Twitter Cards.

### 1.8 AI-readable Content
- Currently: the JSON-LD graph (Organization/Person/WebSite/WebPage/MusicRecording/MusicAlbum/AudioObject) plus the build-time pre-rendered HTML snapshots (`scripts/prerender.mjs`) for editorial routes.
- This layer is the intersection of the Editorial Layer and the SEO Layer, specifically scoped to what a non-JS-executing crawler or LLM-based agent can read without running the SPA.

## 2. Layer interaction diagram

```
                        ┌─────────────────────────────┐
                        │      Presentation Layer      │
                        │  Layout, Nav, Design Tokens   │
                        └───────────────┬──────────────┘
                                        │
        ┌───────────────────────────────┼───────────────────────────────┐
        │                               │                               │
┌───────▼────────┐             ┌────────▼────────┐             ┌────────▼────────┐
│ Editorial Layer │             │ Interactive Layer│             │  AI-readable /   │
│ Home/Philosophy/│             │ Music Library,   │             │  SEO Layer       │
│ Culture/Arts/   │             │ Audio Player,    │             │ structuredData.js│
│ Science/About   │             │ Donations, Cart  │             │ SEOHead, sitemap │
└───────┬────────┘             └────────┬────────┘             └────────┬────────┘
        │                               │                               │
        └───────────────┬───────────────┴───────────────┬───────────────┘
                        │                               │
                ┌────────▼────────┐             ┌────────▼────────┐
                │   Data Layer     │             │  Static Assets   │
                │ pocketbaseClient │             │ public/, PB files│
                └────────┬────────┘             └─────────────────┘
                        │
                ┌────────▼────────┐
                │ PocketBase Layer │
                │ collections,     │
                │ migrations, hooks│
                └─────────────────┘
```

## 3. System / pipeline architecture

```
┌────────────────────────────────────────────────────────────────────────┐
│                              Browser (client)                          │
│  React Router ──► Layout ──► Route component ──► SEOHead (per page)    │
│       │                                              │                 │
│       │                                              ▼                 │
│       │                                  react-helmet-async → <head>   │
│       │                                  (title, meta, canonical,      │
│       │                                   hreflang, OG, Twitter, JSON-LD)│
│       ▼                                                                │
│  AudioPlayerContext / PlayerRoot (mounted outside <Routes>, persists)  │
│       │                                                                │
│       ▼                                                                │
│  pocketbaseClient.js ──HTTP──► PocketBase (/hcgi/platform)             │
│  apiServerClient.js  ──HTTP──► Express API (/hcgi/api)                 │
└────────────────────────────────────────────────────────────────────────┘

Build-time pipeline:
  vite build ──► dist/apps/web ──► postbuild: scripts/prerender.mjs
     │                                   │
     │                                   ▼
     │                     serves dist/ locally, Puppeteer visits
     │                     editorial routes, waits for render-ready,
     │                     writes dist/<route>/index.html snapshots
     ▼
  Deployment pipeline (see DEPLOYMENT.md):
     dist/apps/web (static) ──► Hostinger Apache public_html
     apps/api + apps/pocketbase ──► Node-capable host, reverse-proxied
```

## 4. Routing summary

Authoritative route table: `apps/web/src/App.jsx`. Rendering-mode classification for every route (current vs. target): `vault/wiki/PRISMARA_RENDERING_MAP.md`. This document does not duplicate that table to avoid drift — treat the rendering map as the single source of truth per the "single source for routes" guardrail already established in `PRISMARA_AI_SEO_BLUEPRINT.md` §5.

## 5. Translations

- Source of truth: `apps/web/src/lib/translations.js` + `LanguageContext.jsx`.
- `SUPPORTED_LOCALES` in `structuredData.js` drives hreflang generation and `WebSite.inLanguage` — kept in sync manually with `translations.js`'s language table (see maintenance note in `PRISMARA_AI_SEO_BLUEPRINT.md` §5).

## 6. No files were moved

This document is a classification of existing files into logical layers for planning and onboarding purposes. Physical file locations under `apps/web/src`, `apps/api/src`, and `apps/pocketbase` remain unchanged.
