# `apps/web/src/lib/`

**Purpose:** Shared client-side utility modules and service clients used across the frontend.

**Contains:** `pocketbaseClient.js` (PocketBase SDK client — read-only, platform-managed),
`apiServerClient.js` (Express API client — read-only, platform-managed), `translations.js`,
`structuredData.js` (JSON-LD builders), and other cross-cutting helpers.

**Responsibilities:**
- Provide a single, correctly configured client instance per backend service — never instantiate
  a second PocketBase or API client elsewhere in the codebase.
- Hold pure helper/utility functions with no React dependency.

**Depends on:** environment configuration (base URLs) injected by the build; no dependency on
`src/pages` or `src/components` (this is a lower layer than presentation).

**Depended on by:** nearly all of `src/contexts/*`, `src/pages/*`, `src/components/*`.

**Modification rules:**
- `pocketbaseClient.js` and `apiServerClient.js` are platform-managed and read-only — import them,
  do not recreate their functionality.
- New shared utilities belong here only if used by more than one page/component; otherwise keep
  logic local to its consumer.
