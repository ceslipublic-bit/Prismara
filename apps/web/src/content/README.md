# `apps/web/src/content/`

**Purpose:** The Canonical Editorial Layer — Prismara's single, immutable source of editorial
truth (philosophy, culture, arts, science, mission content).

**Contains:**
- `editorialContent.js` — all canonical editorial text, keyed by page/section slug.
- `editorialSchema.js` — the shape/validation contract editorial content must satisfy.

**Responsibilities:**
- Hold plain, framework-agnostic data — no React, no PocketBase, no build-tool coupling.
- Serve as the sole input to the Semantic Knowledge Graph (`../knowledge/graphBuilder.js`) and to
  build-time pre-rendering (`../../scripts/prerender.mjs`).

**Depends on:** nothing outside itself — this is the root of the data-flow graph
(`ARCHITECTURE_OVERVIEW.md`).

**Depended on by:** `src/knowledge/*`, `src/pages/*` (via Knowledge Services), the pre-render and
graph-generation build scripts.

**Modification rules:**
- Changes here are editorial acts, governed by `vault/wiki/EDITORIAL_PRINCIPLES.md` — not
  ordinary code changes.
- Never remove an existing key/slug without editorial review; downstream pages, translations, and
  graph nodes reference these by slug.
- Keep data plain and serializable — no functions, no React elements, no class instances.
