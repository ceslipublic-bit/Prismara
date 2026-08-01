# `apps/web/src/components/`

**Purpose:** Reusable presentation building blocks used across pages — layout, audio player,
donation UI, SEO head, and the Knowledge Experience components.

**Contains:**
- General components (`Layout.jsx`, `SEOHead.jsx`, `PlayerRoot.jsx`, `ProtectedRoute.jsx`, etc.).
- `knowledge/*` — the 5 user-facing Knowledge Experiences (Related Concepts, Knowledge Journeys,
  Context Panels, Knowledge Discovery, Graph Exploration UI).
- `ui/*` — shadcn/ui primitives (do not edit; import as-is).

**Depends on:** `src/contexts/*`, `src/lib/*`, `src/knowledge/services/*` (for `knowledge/*`
components only).

**Depended on by:** `src/pages/*`, `App.jsx`.

**Modification rules:**
- `ui/*` primitives are vendored shadcn/ui components — do not modify them; wrap or compose
  instead.
- `knowledge/*` components must render nothing (not an error state) when graph/service data is
  absent — progressive enhancement is required, per the Knowledge Experiences design.
- Components here must not talk to PocketBase or Express directly unless the component's whole
  purpose is that integration (e.g., `PlayerRoot.jsx`) — prefer passing data down from pages.
