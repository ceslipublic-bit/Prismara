# `apps/web/src/pages/`

**Purpose:** The Presentation Layer's route-level components — one file per route registered in
`App.jsx`.

**Responsibilities:**
- Render a route's UI by composing `src/components/*`, reading from Knowledge Services
  (`src/knowledge/services/*`) and, where needed, PocketBase directly via `pocketbaseClient.js`.
- Own route-specific SEO via `SEOHead.jsx`.

**Depends on:** `src/components/*`, `src/knowledge/*`, `src/content/*`, `src/contexts/*`,
`src/lib/*`.

**Depended on by:** `App.jsx` (route table, all pages lazy-loaded via `React.lazy`).

**Modification rules:**
- Every page must remain reachable from `App.jsx`'s route table; do not delete a page file without
  removing (or explicitly redirecting) its route, and note the removal in `CHANGELOG.md` as a
  MAJOR change.
- New pages are a MINOR change and do not require an ADR unless they introduce a new architectural
  layer or cross an existing layer boundary in a new way.
- Keep pages thin — business/derivation logic belongs in `src/knowledge/services/*`, not inline
  here.
