# Contributing to Prismara Quest

Thank you for helping maintain Prismara as an independently owned production platform. This guide covers conventions for the monorepo established during the Phase III migration.

## Guiding principles

1. **Preserve, don't redesign.** Prismara's editorial tone, Music Library, Audio Player, Donation System, SEO/structured-data layer, and translations are considered stable product surfaces. Changes to them require explicit sign-off, not incidental refactors.
2. **One source of truth per concern.** Routes live only in `apps/web/src/App.jsx`; JSON-LD builders live only in `apps/web/src/lib/structuredData.js`; locales live only in `SUPPORTED_LOCALES`. Never fork a second list/definition elsewhere — extend the existing one.
3. **No framework swaps.** The stack is React + Vite + Tailwind + PocketBase + Express. Do not introduce Next.js, Remix, a different database, or a different CSS engine without an architecture decision recorded in `ARCHITECTURE.md`.

## Monorepo structure

```
apps/web        React + Vite frontend
apps/api        Express API server
apps/pocketbase PocketBase (schema via pb_migrations/, hooks via pb_hooks/)
```

Use npm workspaces for all dependency changes:

```bash
npm install <pkg> --workspace apps/web
npm install <pkg> --workspace apps/api
```

Never use `--prefix` for install/uninstall — it can desync the root lockfile.

## Branch strategy

- `main` — always deployable; protected; production releases are tagged from here.
- `develop` — integration branch for the next release (optional; adopt once contributor count grows).
- `feature/<short-description>` — one feature or fix per branch, branched from `main` (or `develop` if in use).
- `hotfix/<short-description>` — urgent production fixes, branched from `main`, merged back to `main` and any active `develop`.

Commit messages: prefer [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`) to keep `CHANGELOG.md` generation straightforward.

## Pull request checklist

- [ ] No unrelated files changed (respect the "preserve" list above).
- [ ] `npm run lint` passes for `apps/web` and `apps/api`.
- [ ] `npm run build` completes, including the `postbuild` pre-render step.
- [ ] If a PocketBase collection/field changed, a migration file was added under `apps/pocketbase/pb_migrations/` — schema is **never** changed via the running API.
- [ ] If a route was added/removed/renamed, `apps/web/src/App.jsx`, `apps/web/public/sitemap.xml`, and `vault/wiki/PRISMARA_RENDERING_MAP.md` were all updated together.
- [ ] If new structured data was added, it was added as a builder function in `structuredData.js` and composed via `toJsonLdGraph(...)`, not inlined ad hoc.
- [ ] `CHANGELOG.md` updated under "Unreleased".

## Local development

```bash
npm install
npm run dev   # web:3000, api:3001, pocketbase:8090 concurrently
```

## Testing a production build locally

```bash
npm run build
npm run start   # api + pocketbase
npm run --prefix apps/web start   # vite preview
```

## Coding conventions

- JavaScript + JSX only (no TypeScript). Files containing JSX must use the `.jsx` extension.
- Reuse shadcn/ui primitives from `apps/web/src/components/ui/` instead of hand-rolling equivalents.
- Keep i18n strings in `src/lib/translations.js`; never hardcode user-facing copy that should be translatable.
- Keep secrets out of the frontend and out of git — use `.env` files (see `.env.local.example`, `apps/api/.env.example`).

## Reporting bugs / requesting features

Open an issue describing: expected behavior, actual behavior, affected route(s), and whether it touches Music Library, Audio Player, Donation System, or SEO/structured data (these get prioritized review given their "preserve" status).
