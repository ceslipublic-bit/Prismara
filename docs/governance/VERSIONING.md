# Versioning Policy

Prismara uses **Semantic Versioning 2.0.0** (`MAJOR.MINOR.PATCH`) for the platform release
version, and a separate, coarser designation for the frozen architecture.

## Application Releases: `MAJOR.MINOR.PATCH`

- **MAJOR** — a backward-incompatible change to a public route, the editorial content schema, the
  PocketBase schema in a way existing data can't migrate cleanly into, or any change touching a
  frozen architecture item (requires an ADR — see `ARCHITECTURE_OVERVIEW.md`).
- **MINOR** — a backward-compatible addition: a new page, a new PocketBase collection that fits
  the existing Operational Data Layer, a new Knowledge Service, a new resonance type, a new
  language variant.
- **PATCH** — a backward-compatible fix: a bug fix, a copy correction, a styling fix, a dependency
  bump with no behavior change, a documentation update.

## Architecture Version

The architecture itself (layer model, repository structure, governance hierarchy, semantic and
editorial principles, deployment strategy) is tracked separately and far more coarsely:

- **Architecture Version 1.0** — declared frozen in Phase XV (see `ARCHITECTURE_OVERVIEW.md`).
- A new architecture version (e.g., 2.0) is only declared after one or more accepted ADRs
  materially change a frozen item, and is recorded in `vault/wiki/ARCHITECTURE_DECISIONS.md`.

Application `MAJOR.MINOR.PATCH` releases can — and routinely will — increment independently of the
architecture version, as long as they stay within Architecture Version 1.0's boundaries.

## Pre-Release and Build Metadata

- Pre-release versions use a hyphen suffix, e.g. `1.3.0-rc.1`.
- Build metadata (when needed) uses a plus suffix, e.g. `1.3.0+20260101`, and never affects
  precedence.

## Where the Version Lives

- The canonical current version is recorded in `CHANGELOG.md`'s topmost entry and in the root
  `.version` file (platform-managed).
- Git tags mark each release: `vMAJOR.MINOR.PATCH` (see `RELEASE_PROCESS.md`).

## Compatibility Commitments

- **MINOR and PATCH releases never remove a route, translation key, SEO tag, or piece of
  canonical content.** Removal of any of these is a MAJOR change, requires an ADR if it touches
  architecture, and requires editorial review if it touches content (`EDITORIAL_PRINCIPLES.md`).
- **PocketBase schema changes are always additive migrations** within MINOR/PATCH releases;
  destructive schema changes are MAJOR and require a documented data-migration plan.

## Relationship to Governance

Versioning numbers describe the software. They never describe or gate governance authority —
`PRISMARA_MANIFESTO.md` and its implementing documents remain in force regardless of the current
release number, and are amended only through their own process (`vault/wiki/DECISION_PROCESS.md`
§ Amendment).
