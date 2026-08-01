# Current Project Assessment

**Phase XX — Development Platform Transition.** Evaluation of Prismara's current structure as the
baseline for introducing GitHub as canonical development source.

## 1. Where the project actually lives today

Prismara currently runs as a single Hostinger Horizons-managed sandbox/workspace:

```
/home/u845694530/websites/W0zIkWdGF/public_html/
  apps/web         React + Vite frontend (port 3000)
  apps/api         Express API (port 3001)
  apps/pocketbase  PocketBase + pb_migrations/ + pb_hooks/ (port 8090)
  vault/           Internal wiki, skills, journals
  *.md             Root governance/architecture documentation (40+ files)
```

This is simultaneously the **development environment**, the **build source**, and (via Hostinger
Horizons preview/publish) the **production deployment target**. There is currently no external
version control system of record — Horizons' own history/versioning is the only durability
mechanism.

## 2. What's solid

- **Monorepo shape is sound.** npm workspaces (`apps/web`, `apps/api`, `apps/pocketbase`) is a
  structure GitHub Actions, any CI, and any future contributor tooling can work with unmodified.
- **Schema discipline already exists.** PocketBase schema changes go through
  `pb_migrations/*.js`, never live API calls — this is exactly the discipline a Git-based
  workflow depends on.
- **Documentation is unusually mature.** `FOUNDATION.md`, `ARCHITECTURE_OVERVIEW.md`,
  `REPOSITORY_STRUCTURE.md`, governance docs under `vault/wiki/` — a new contributor already has
  a real onboarding path.
- **Frozen architecture (Version 1.0)** gives a stable contract: layer boundaries, one-directional
  data flow, canonical editorial content — nothing here needs to change to add source control.

## 3. What's missing for a GitHub-based workflow

- **No git remote / no external repository.** Everything currently exists only inside the
  Hostinger Horizons sandbox filesystem.
- **Two secret surfaces to reconcile**: `apps/api/.env` (Stripe keys, etc.) and PocketBase
  superuser bootstrap — neither should ever be committed; both need a documented "never in git"
  boundary before any push.
- **No CI defined.** `npm run lint` / `npm run build` exist as scripts but nothing runs them
  automatically today.
- **Ambiguity between "Horizons as IDE" and "Horizons as production host"** — this transition's
  main job is naming that distinction explicitly, not changing it.

## 4. Read-only / platform-owned surface

A meaningful slice of the repo (`plugins/`, `.eslintrc*`, `pocketbase` binary, `pb_hooks/superusers*.pb.js`,
`vite.config.js`, etc.) is Horizons-platform-owned and cannot be edited by contributors even in a
GitHub-first world. This is not a blocker — it simply means GitHub becomes canonical for
*application code and documentation*, while a small, clearly-labeled set of platform-managed files
continues to be treated as generated/vendored, not hand-edited, regardless of where development
happens.

## 5. Conclusion

The project does not need restructuring to become GitHub-ready. It needs: (1) a git repository
initialized from the current tree, (2) a `.gitignore` that excludes secrets/build artifacts/the
PocketBase data directory, (3) a documented relationship between "GitHub main branch" and
"Hostinger Horizons workspace," and (4) light CI. Everything else in this assessment builds on
that minimal, non-disruptive foundation.
