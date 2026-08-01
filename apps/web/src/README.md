# `apps/web/src/`

**Purpose:** The frontend application source — React + Vite, implementing the Presentation Layer
and the browser-side halves of every other architectural layer.

**Contains (see each subdirectory's own README for detail):**
- `content/` — Canonical Editorial Layer.
- `knowledge/` — Semantic Knowledge Graph + Knowledge Services Layer.
- `resonance/` — Resonance Engine.
- `components/`, `pages/` — Presentation Layer.
- `contexts/` — cross-cutting client state.
- `lib/` — shared clients and utilities.
- `App.jsx` — route table and provider composition; `index.css` — global styles/design tokens.

**Responsibilities:** Compose all layers into a working, routable, styled single-page application.

**Depends on:** `apps/pocketbase` (via `lib/pocketbaseClient.js`), `apps/api` (via
`lib/apiServerClient.js`), no other workspace.

**Depended on by:** the built `dist/` output served to end users.

**Modification rules:**
- Respect the layer boundaries documented in `ARCHITECTURE_OVERVIEW.md` — don't let a page
  directly reimplement graph-derivation or persistence logic that belongs in `knowledge/` or
  PocketBase.
- Files containing JSX use the `.jsx` extension.
- `App.jsx`'s route table is the authoritative list of routes — every page must be reachable from
  it (see `pages/README.md`).
