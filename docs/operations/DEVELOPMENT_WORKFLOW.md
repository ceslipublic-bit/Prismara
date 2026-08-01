# PRISMARA — Development Workflow

**Phase XIII.3B.** The Git repository is the authoritative source of truth. This document defines
how to develop, contribute, build, test, and deploy Prismara as an independent platform without
altering the established architecture.

## 1. Core Principles

1. **Canonical knowledge is the only permanent asset** — everything else is derived and
   disposable. Never write back up the layer stack.
2. **Editorial content is independent from implementation** — change `editorialContent.js` only
   by deliberate editorial act.
3. **All generated artifacts must remain deterministic and reproducible** from canonical content.
4. **New features consume existing architecture** (Graph + Services) rather than redefining it.

## 2. Repository Setup

```bash
git clone <remote> && cd <repo>
npm install
cp .env.local.example .env.local
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
npm run dev
```

`npm run dev` runs web (3000), api (3001), and PocketBase (8090) concurrently.

## 3. Branch & Contribution Guidelines

- Branch from `main`: `feature/<short-name>`, `fix/<short-name>`, or `docs/<short-name>`.
- One logical change per branch; keep commits focused with descriptive messages.
- Never commit secrets (`.env*`), build output (`dist/`), `node_modules/`, `pb_data/`, or export
  archives.
- Schema changes are **migration files only** under `apps/pocketbase/pb_migrations/*.js`. Never
  mutate PocketBase schema through the runtime API.
- Files containing JSX use the `.jsx` extension. Add npm deps at the workspace level
  (`npm install <pkg> --workspace apps/web`).
- Open a PR against `main`; require a green build/lint before merge.

## 4. Layer Ownership (where code goes)

| Change type | Where |
|---|---|
| Editorial fact/content | `apps/web/src/content/editorialContent.js` |
| Graph derivation | `apps/web/src/knowledge/graphBuilder.js`, `scripts/generate-graph.mjs` |
| Reusable knowledge logic | `apps/web/src/knowledge/services/*` (stateless, pure) |
| Interpretive links | `apps/web/src/resonance/*` + `resonances` collection |
| UI / routes | `apps/web/src/pages/*`, `apps/web/src/components/*` |
| Server / 3rd-party | `apps/api/src/*` |
| Persistence schema | `apps/pocketbase/pb_migrations/*.js` |

## 5. Build Process

```bash
npm run build
```

- `vite build` → `dist/apps/web`
- `postbuild`:
  - `scripts/prerender.mjs` — static SEO snapshots for editorial routes across 5 locales
  - `scripts/generate-graph.mjs` — deterministic Semantic Knowledge Graph artifacts

Running the build twice without content changes must produce identical graph output
(determinism guard).

## 6. Testing & Verification

- **Lint:** `npm run lint` (web + api ESLint). Fix all reported issues before merge.
- **Determinism:** rebuild and diff `graph.json`/`graph.ndjson` — must be byte-identical.
- **Graph validation:** `generate-graph.mjs` fails the build on broken canonical references,
  orphan nodes, or invalid relationships.
- **Manual smoke test:** all routes load, language switching works, audio player persists,
  `/knowledge-graph` and `/admin/resonance` render, pre-rendered HTML carries SEO metadata.
- **Backward compatibility:** verify no route, translation key, or SEO tag was removed.

## 7. Deployment Procedure

1. Merge to `main`; tag a release if appropriate (see `CHANGELOG.md`, `RELEASE_NOTES.md`).
2. Build from the clean, committed state.
3. Deploy per `MIGRATION_GUIDE.md` §7 (static `dist/apps/web` to web root with `.htaccess` SPA
   fallback; Express API and PocketBase as Node/binary services with env populated).
4. Run the post-deploy verification checklist in `MIGRATION_GUIDE.md` §8.

## 8. Horizon Compatibility

Horizon authoring plugins remain in the repository but are optional and not required for
independent development or deployment. Do not edit or remove platform-owned tooling under
`plugins/*` or PocketBase superuser bootstrap files; the independent build ignores them.

## 9. Documentation Discipline

Every architectural or process change is recorded in the relevant doc (`ARCHITECTURE.md`,
`REPOSITORY_STRUCTURE.md`, this file) and, for releases, in `CHANGELOG.md`. Historical phase
reports are retained unchanged as the engineering record.
