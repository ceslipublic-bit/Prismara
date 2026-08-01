# Changelog

All notable changes to Prismara Quest are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project intends to adopt [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`) from `v1.0.0` onward.

## [Unreleased]

### Added
- Phase III governance documents: `README.md`, `CONTRIBUTING.md`, `DEPLOYMENT.md`, `ARCHITECTURE.md`, `PHASE_III_MIGRATION_REPORT.md`, `ROADMAP.md`, `SECURITY.md`, `LICENSE`, `CODEOWNERS`.

## [1.0.0] — Long-Term Stewardship & Open Collaboration (Phase XV)

### Added
- Architecture declared **Version 1.0** and frozen: layer model, repository structure, governance
  hierarchy, semantic principles, editorial principles, and deployment strategy — see
  `ARCHITECTURE_OVERVIEW.md`. Future architectural change requires an Architecture Decision Record.
- Contributor experience documents: `WELCOME.md`, `FIRST_CONTRIBUTION.md`,
  `ARCHITECTURE_OVERVIEW.md`, `CODE_OF_STEWARDSHIP.md`.
- AI collaboration workflow: `AI_WORKFLOW.md`, formalizing human authentication/approval as the
  only path to production, with AI as a proposing, never merging, contributor.
- Knowledge preservation documentation: `DISASTER_RECOVERY.md`, `BACKUP_STRATEGY.md`,
  `LONG_TERM_ARCHIVING.md`.
- Release management documentation: `RELEASE_PROCESS.md`, `VERSIONING.md` (Semantic Versioning
  adopted from this release onward).
- Community documentation: `CODE_OF_CONDUCT.md`, `SUPPORT.md` (existing `SECURITY.md` and
  `ROADMAP.md` retained and cross-referenced).
- `STEWARDSHIP_VERIFICATION.md` recording verification of repository integrity, documentation
  consistency, governance consistency, deployment reproducibility, Hostinger compatibility, build
  reproducibility, backup procedures, and contributor onboarding.
- Directory-level `README.md` files added to key source directories documenting purpose,
  responsibilities, dependencies, and modification rules.

### Changed
- None. Zero application code, editorial content, or governance-principle changes — this release
  is documentation and process only, per the Phase XV mandate.

## [0.3.0] — Editorial SEO & Pre-rendering Phase

### Added
- JSON-LD structured data library (`structuredData.js`): Organization, Person, WebSite, WebPage, MusicRecording, MusicAlbum, AudioObject schemas.
- Canonical URLs, hreflang tags (en/es/fr/de/ja), Open Graph and Twitter/X Card metadata via `SEOHead.jsx`.
- Build-time static pre-rendering pipeline (`scripts/prerender.mjs`, wired via `postbuild`) generating crawlable static HTML snapshots for 11 editorial routes across 5 language variants.
- Philosophy page: 13-facet contemplative structure, `philosophy-settling` entry animation with `prefers-reduced-motion` support, semantic `<h1>`.

### Changed
- Hid Creations, Archive, and Network from primary navigation while keeping the routes reachable and fully indexable.

## [0.2.0] — Commerce & Payments Phase

### Added
- PocketBase collections: `orders`, `payments`, `payment_events`, `payment_methods`, `purchases`, `donations`, `download_events`.
- Checkout, Payments, Payment Status, Success, Cancel, and Download pages.
- Admin-only Pricing Management page (`/admin/pricing`), gated by `ProtectedRoute requireAdmin`.

## [0.1.0] — Foundation

### Added
- Initial React + Vite + Tailwind frontend scaffold with route-based code-splitting.
- PocketBase integration (`unified_music_library`, `articles`, `live_sessions`, audit/backup collections).
- Audio Player (`PlayerRoot`, `AudioPlayerContext`) mounted globally outside the router tree.
- Core editorial routes: Home, About, Our Mission, Philosophy, Culture, Arts, Science, Music, Community, Support.
- Multilingual support via `LanguageContext` and `translations.js`.

---

**Versioning note:** Prior to this changelog's introduction, the project was developed iteratively without formal version tags. Historical entries above are reconstructed from the engineering journal (`vault/wiki/APP_EVENT_SUMMARY.md`) for continuity. Going forward, every merge to `main` that changes user-facing behavior should add an entry here under `[Unreleased]`, and a version tag (see `README.md`/`DEPLOYMENT.md` for tagging convention) should be cut at each release milestone.
