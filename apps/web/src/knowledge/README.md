# `apps/web/src/knowledge/`

**Purpose:** The Semantic Knowledge Graph and Knowledge Services Layer — deterministic,
build-derived structure and reusable logic over the canonical editorial content.

**Contains:**
- `graphBuilder.js` — builds the graph (nodes + typed relationships) from
  `../content/editorialContent.js`.
- `services/*` — 10 stateless, pure services (entity resolution, relationships, navigation,
  citations, timeline, taxonomy, localization, export, validation, search) that consume the graph.

**Responsibilities:**
- Derive structure deterministically — same editorial input always yields the same graph output.
- Expose only stateless, side-effect-free functions from `services/*`.

**Depends on:** `../content/editorialContent.js` only (never PocketBase, never live user data).

**Depended on by:** `src/components/knowledge/*`, `GraphExplorerPage.jsx`,
`scripts/generate-graph.mjs`.

**Modification rules:**
- Adding a new relationship type or service is a MINOR change (`VERSIONING.md`); changing the
  graph's data-flow direction or the layer boundary itself requires an ADR
  (`ARCHITECTURE_OVERVIEW.md`).
- Never introduce randomness, wall-clock dependence, or network calls into this layer — determinism
  is required (`CODE_OF_STEWARDSHIP.md` §4).
- Services must remain pure functions of their inputs; no hidden module-level mutable state.
