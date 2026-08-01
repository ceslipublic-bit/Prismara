# Release Notes

This file records human-readable release notes per tagged version, complementing the more granular `CHANGELOG.md`.

## Versioning & tagging convention

- Tags follow `vMAJOR.MINOR.PATCH` (Semantic Versioning), e.g. `v0.3.0`.
- **MAJOR** — breaking change to routes, data schema, or a "preserve-critical" system (Audio Player, Music Library, Donation System, SEO contract).
- **MINOR** — new page, new feature, new PocketBase collection/field (additive, non-breaking).
- **PATCH** — bug fix, content update, dependency bump, documentation.
- Tag from `main` only, after `npm run build` and `npm run lint` both pass clean.
- Each tag should have a corresponding entry in this file and in `CHANGELOG.md`.

## v0.3.0 — Editorial SEO & Pre-rendering (current baseline)

**Highlights**
- Full JSON-LD structured data graph (Organization, Person, WebSite, WebPage, MusicRecording, MusicAlbum, AudioObject).
- Build-time static pre-rendering for 11 editorial routes across 5 languages, closing the "SPA invisible to non-JS crawlers" gap for editorial content.
- Philosophy page redesigned around 13 contemplative facets with accessible heading structure.

**Preserved**
- All prior routes, Music Library (12 tracks), Audio Player, Donation System, translations, PocketBase schema.

**Known gaps carried forward**
- `MusicRecording.inAlbum` / `MusicAlbum.track[]` linked by name, not `@id`.
- `Person.sameAs` / `Organization.sameAs` unpopulated.
- Music Library catalog metadata not yet pre-rendered (only editorial pages are).

## v0.2.0 — Commerce & Payments

**Highlights**
- Checkout, Payments, Success/Cancel, and Download flows added, backed by PocketBase `orders`/`payments`/`purchases`/`download_events` collections.
- Admin-only Pricing Management page.

## v0.1.0 — Foundation

**Highlights**
- Initial React + Vite + PocketBase scaffold, core editorial routes, Music Library, Audio Player, multilingual support.

## Phase III — Migration Governance (this pass)

**Highlights**
- No application code changed.
- Established: `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `DEPLOYMENT.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `SECURITY.md`, `LICENSE`, `CODEOWNERS`, `RELEASE_NOTES.md`, `PHASE_III_MIGRATION_REPORT.md`.
- Defines branch strategy, versioning/tagging convention, deployment architecture proposal for Hostinger Business Hosting, layered architecture documentation, and an AI-first publishing roadmap.
- This pass itself should be tagged once merged, e.g. `v0.3.1` (PATCH — documentation only, no functional change).
