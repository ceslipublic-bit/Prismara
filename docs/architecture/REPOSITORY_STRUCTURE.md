# PRISMARA — Repository Structure (Phase XIII.3B)

**Status:** Canonical, authoritative reference. This document supersedes the Phase XIII.3
`REPOSITORY_STRUCTURE.md` and reflects the Git repository as the permanent source of truth for
every future deployment target, including Hostinger.

## 1. Purpose

Prismara transitions from a Horizon-managed project into an independent Canonical Knowledge
Platform. The Git repository — not any single hosting environment — is now the authoritative
record of the application. This document is the complete map of that repository: what exists,
why it exists, and which layer of the architecture it belongs to.

No architecture was redesigned to produce this document. No editorial content, routes,
translations, SEO output, Semantic Knowledge Graph, Resonance Engine, or PocketBase schema was
changed.

## 2. Top-Level Layout

```
/
├── apps/
│   ├── web/            React + Vite frontend (port 3000)
│   ├── api/             Express API server (port 3001)
│   └── pocketbase/      PocketBase binary, pb_migrations/, pb_hooks/ (port 8090)
├── vault/               Internal wiki, skills, engineering journals
├── scripts/             Project-level utility scripts (e.g. export-project.sh)
├── package.json         npm workspaces root (apps/*)
├── README.md
├── ARCHITECTURE.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── DEPLOYMENT.md
├── SECURITY.md
├── ROADMAP.md
├── MIGRATION_GUIDE.md          (new — Phase XIII.3B)
├── DEVELOPMENT_WORKFLOW.md     (new — Phase XIII.3B)
└── REPOSITORY_STRUCTURE.md     (this file)
```

## 3. Architecture Layers (unchanged from Phases IV–XII)

| Layer | Location | Responsibility |
|---|---|---|
| **Canonical Editorial Layer** | `apps/web/src/content/editorialContent.js`, `editorialSchema.js` | Single source of editorial truth; framework-agnostic plain data |
| **Operational Data Layer** | PocketBase collections (`contact_requests`, `newsletter_subscribers`, `site_settings`, `audio_play_events`, `page_reading_events`, `community_profiles`, `donations`, `orders`, `payments`, `purchases`, `unified_music_library`, etc.) | User-generated / transactional data; joined to editorial content by plain string id, never by foreign key into canonical content |
| **Semantic Knowledge Graph** | `apps/web/src/knowledge/graphBuilder.js`, `apps/web/scripts/generate-graph.mjs` | Deterministic, build-time derived graph (nodes, relationships) from the Editorial Layer only |
| **Knowledge Services Layer** | `apps/web/src/knowledge/services/*` | Stateless, pure consumers of the graph (entity resolution, relationships, navigation, citations, timeline, taxonomy, localization, export, validation, search, discovery) |
| **Resonance Engine** | `apps/web/src/resonance/*`, PocketBase `resonances` collection | Optional interpretive layer; human-curated with AI-assist gated behind mandatory review |
| **Knowledge Experiences** | `apps/web/src/components/knowledge/*`, `GraphExplorerPage.jsx` | User-facing UI built on Discovery Service; progressive enhancement, renders nothing when data is absent |
| **Presentation Layer** | `apps/web/src/pages/*`, `apps/web/src/components/*` | React routes, layout, SEO head, audio player, donation UI |
| **API Layer** | `apps/api/src/*` | Server-side/3rd-party integrations (Stripe, webhooks) |
| **Persistence Layer** | `apps/pocketbase/*` | PocketBase binary, migrations, hooks |

Data flows strictly downward: Editorial Content → Graph → Services → Experiences → UI. No layer
writes back upward. This invariant is preserved in this phase.

## 4. Preserved Systems (verified intact, zero changes)

- **All routes** — see `App.jsx`; every route from Phase III onward (`/`, `/about`,
  `/our-mission`, `/philosophy`, `/culture`, `/arts`, `/science`, music-library management pages,
  `/checkout`, `/payments`, `/payment-success`, `/success`, `/payment-cancel`, `/cancel`,
  `/download/:downloadToken`, `/admin/pricing`, `/admin/resonance`, `/knowledge-graph`,
  `/creations`, `/archive`, `/network`, `/gontani`) is unchanged.
- **All translations** — `src/lib/translations.js` + `LanguageContext`, 5 locales (en/es/fr/de/ja),
  hreflang generation untouched.
- **SEO** — `SEOHead.jsx`, `structuredData.js`, JSON-LD (Organization, Person, WebSite, WebPage,
  MusicRecording, MusicAlbum, AudioObject), Open Graph, Twitter/X Cards, canonical URLs,
  build-time static pre-rendering (`scripts/prerender.mjs`) all unchanged.
- **Semantic Knowledge Graph** — `generate-graph.mjs`, `graphBuilder.js`, all 10 Knowledge
  Services, deterministic output files (`graph.json`, `graph.ndjson`, `graph.csv`, `graph.jsonld`,
  `entity-index.json`, `relationship-index.json`, `sitemap-relationships.json`) unchanged.
- **Editorial Layer** — `editorialContent.js`, `editorialSchema.js` unchanged; remains the only
  canonical source.
- **Resonance Engine** — schema, service, hook, `ResonanceThread` component, curation page,
  15 controlled resonance types unchanged.
- **PocketBase** — all collections, migrations, hooks, access rules unchanged; the binary and
  `pb_migrations/` remain the persistence source of truth.
- **All documentation** — every prior Phase report (`PHASE_*.md`, `REPOSITORY_*.md`,
  `SECURITY_INCIDENT_VERIFICATION.md`, `BUILD_VERIFICATION.md`, `STRIPE_CREDENTIAL_UPDATE.md`,
  vault wiki files) is retained as historical record; nothing was deleted.

## 5. Horizon-Specific Tooling — Classification

Horizon-owned authoring/runtime tooling lives under paths that are platform-managed
(`plugins/visual-editor/`, `plugins/selection-mode/`, `plugins/session-journal/`,
`plugins/site-pages/`, related vite-plugin wiring in `vite.config.js`, PocketBase superuser
bootstrap hooks in `pb_hooks/superusers*.pb.js` and `pb_migrations/*_create_superuser.js`, and
the `pocketbase` binary itself). These are **read-only in this environment** and are retained
deliberately rather than removed:

- They are **optional at runtime** — the production build (`npm run build` → `vite build` →
  `postbuild`) does not require the visual editor, selection-mode overlay, or session-journal
  client to produce a working, deployable site. They only activate inside the Horizons
  authoring environment.
- Removing them here is neither necessary nor possible (the sandbox rejects writes to these
  paths), and doing so would break Horizon-hosted authoring without any independence benefit.
- **Optional Horizon compatibility is preserved**: the repository continues to build and run
  identically whether or not these plugins are present, satisfying "preserve optional Horizon
  compatibility" without a redesign.

No other Horizon-specific tooling (i.e., nothing outside the already-read-only, platform-owned
paths) was found bound into the application's runtime logic, editorial content, routing, SEO,
graph, or persistence layers. There is nothing further to remove for repository independence.

## 6. Dependency Map (workspace-level)

```
root (npm workspaces: apps/*)
 ├── apps/web   → React 18, Vite 7, Tailwind, shadcn/ui/Radix, react-router-dom, PocketBase JS SDK
 ├── apps/api   → Express 5, Stripe SDK, PocketBase JS SDK (server-side escape hatch)
 └── apps/pocketbase → PocketBase binary (SQLite-backed), pb_migrations/, pb_hooks/
```

No new runtime dependency was introduced by this phase. No dependency was removed.

## 7. Change Summary for This Phase

- **Zero** changes to editorial content, routes, translations, SEO output, Semantic Knowledge
  Graph, Editorial Layer, Resonance Engine, or PocketBase schema.
- **Documentation only**: this file rewritten as the canonical structure reference; two new
  guides added (`MIGRATION_GUIDE.md`, `DEVELOPMENT_WORKFLOW.md`).
- **No files deleted.** Horizon-specific tooling remains in place because it is both read-only
  and optional/non-blocking for independent deployment.
