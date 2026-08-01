# Recommended Decision

> "If I were leading Prismara's technical development, this is the exact migration path I would
> choose. Here's why."

## The decision

1. **Keep the project exactly where it is on Hostinger** — `public_html`, unchanged path, unchanged
   app lifecycle (`HOSTINGER_PLACEMENT.md`).
2. **Stand up one private GitHub monorepo** mirroring the current `apps/web` / `apps/api` /
   `apps/pocketbase` / `vault/` structure, tagged `v1.0-foundation` at its first commit
   (`REPOSITORY_STRATEGY.md`, `GITHUB_SETUP.md`).
3. **Make GitHub `main` the single source of truth for code**, with lightweight CI (lint + build)
   and required PR review, while Hostinger stays the single source of truth for the *running*
   instance (`DEPLOYMENT_WORKFLOW.md`).
4. **Sync manually at first** (`git pull` into the Hostinger workspace after each merge) and defer
   full deploy automation, multi-repo splits, public visibility, and a separate staging
   environment until there's real evidence they're needed (`INTENTIONAL_DELAYS.md`).
5. **Change nothing about the frozen architecture, governance, or PocketBase migration
   discipline.** This phase is exclusively about where code is tracked and how it moves, never
   about what the system does.

## Why this is the right call for Prismara specifically

- **It respects the Version 1 freeze.** Phase XIX explicitly declared the architecture stable and
  told future work to focus on implementation quality, not redesign. Introducing GitHub is
  infrastructure, not architecture — this plan changes zero frozen items and needs zero ADR.
- **It matches Prismara's own stated values.** `PRISMARA_MANIFESTO.md` prizes stewardship,
  transparency, and "migrate rather than abandon." A GitHub monorepo with clear docs and PR
  review *is* that value expressed as tooling — it doesn't ask the project to become something
  else to get version control.
- **It is the shortest realistic path.** Every other plausible option — splitting repos,
  building CD before a single manual cycle has even been tried, moving hosting location — adds
  risk and effort without adding safety or clarity at Prismara's current size. The two-to-four-hour
  "Immediate Implementation" set gets 90% of the benefit (durable history, PR review, CI
  gate) with essentially zero risk to the live site.
- **It's honest about what Hostinger Horizons already does well.** The sandbox already handles
  process lifecycle, PocketBase migrations-on-restart, and preview URLs competently — this plan
  doesn't try to replace that; it wraps a durable, reviewable source-of-truth around it.
- **It scales gracefully.** Nothing here forecloses later automation (Phase XX.5), a public
  repository (Phase XX.6), or contributor growth (`develop` branch, multi-repo) — each is a small,
  additive step from this baseline rather than a rework of it.

## What I would tell a new contributor on day one

"Clone the GitHub repo, read `FOUNDATION.md` then `README.md`, open a feature branch, get lint and
build passing in CI, open a PR. Once merged, someone pulls `main` into the live Hostinger
instance and it's live." That single sentence is the entire operational payoff of this phase — and
it's achievable without touching a single line of application code.
