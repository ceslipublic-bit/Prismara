# PRISMARA — PHASE IV.2: Operational Data Architecture

**Status:** Implemented. Editorial knowledge is untouched — it remains 100% file-based (`apps/web/src/content/editorialContent.js` + `translations.js` + page JSX) and continues to be pre-rendered at build time with zero PocketBase dependency. This phase adds the PocketBase collections needed for genuinely mutable, authenticated, or per-visitor operational data, and documents how the two layers relate.

## 1. PocketBase Collection Architecture

### Pre-existing (unchanged)
`users`, `unified_music_library`, `articles` (admin long-form, not the canonical editorial pages), `donations`, `orders`, `payments`, `payment_events`, `payment_methods`, `purchases`, `download_events`, `live_sessions`, `music_audit_trail`, `protected_records`, `protected_files`, `backup_manifest`.

### New in this phase
| Collection | Purpose | Key fields | Access |
|---|---|---|---|
| `contact_requests` | Support/contact form submissions | name, email, subject, message, status | create: public; read/write: admin |
| `newsletter_subscribers` | Email opt-ins | email (unique), subscribed, source | create: public; read/write: admin |
| `site_settings` | Public operational flags (banners, social links, feature toggles) — NOT editorial copy | key (unique), value (json), description | read: public; write: admin |
| `audio_play_events` | Music Library play/listen analytics | track_id (text, matches existing `track_id` convention), session_id, duration_played, completed | create: public; read: admin |
| `page_reading_events` | Editorial page engagement analytics | page_slug (matches `editorialContent.js` slugs), session_id, duration_seconds, language | create: public; read: admin |
| `community_profiles` | Public collaborator/member profile cards | owner (relation → users, unique), display_name, bio, role_in_community, website_url, social_links | read: public; write: owner |

A `pb_hooks/contact-request-confirmation.pb.js` hook sends a best-effort acknowledgement email on new `contact_requests` rows (mirrors the existing `purchase-confirmation-email.pb.js` pattern).

## 2. Entity Ownership Matrix

| Entity | Ownership | Rationale |
|---|---|---|
| Home / Philosophy / About / Our Mission / Culture / Arts / Science / Creations / Archive / Network / Gontani copy | **Canonical Knowledge** | Version-controlled, pre-rendered at build time, AI/crawler-readable without JS. Must never depend on a live database. |
| `articles` (admin-authored long-form) | **Operational Data** | Already a PocketBase collection with admin-only writes; distinct from the canonical editorial pages — kept as-is, not touched. |
| `unified_music_library` (tracks, pricing, files) | **Operational Data** | Mutable catalog, uploaded/administered at runtime, drives purchase/download flows. |
| `audio_play_events` | **Operational Data** | Per-listen analytics; high write volume, must never block editorial rendering. |
| `page_reading_events` | **Operational Data** | Per-visit analytics keyed by canonical slug (join key, not a schema dependency). |
| `donations`, `orders`, `payments`, `payment_events`, `payment_methods`, `purchases`, `download_events` | **Operational Data** | Transactional, authenticated/admin-scoped, inherently mutable. |
| `users` (auth) | **Operational Data** | Accounts, sessions, roles. |
| `community_profiles` | **Hybrid** | Canonical source = the person's identity/name as referenced in editorial copy (e.g. author bylines in `editorialContent.js`); operational extension = the live, editable profile card (bio, links) owned by the PocketBase user account. |
| `live_sessions` | **Operational Data** | Ephemeral broadcast state. |
| `contact_requests`, `newsletter_subscribers` | **Operational Data** | Visitor-submitted, mutable, admin-managed. |
| `site_settings` | **Operational Data** | Runtime configuration/flags — explicitly NOT editorial prose. |
| `music_audit_trail`, `protected_records`, `protected_files`, `backup_manifest` | **Operational Data** | Logs / backup bookkeeping. |

## 3. API Architecture

No new Express routes were added. All new collections follow the project default: **React → PocketBase SDK directly** (`apps/web/src/lib/pocketbaseClient.js`), authorized purely by PocketBase collection rules — consistent with every existing operational collection in this app. Express (`apps/api`) remains reserved for 3rd-party secrets/webhooks (Stripe/PayPal), which is unrelated to this phase.

## 4. Authentication Model

Unchanged. The existing `users` auth collection (with `role: user|admin`) is the single identity source. `community_profiles.owner` relation ties a public profile to that identity. Admin-gated collections use `@request.auth.role = 'admin'`.

## 5. Security Model

- Every new collection follows least-privilege: anonymous `create` only where a public form must exist (`contact_requests`, `newsletter_subscribers`, analytics events); all `list`/`view`/`update`/`delete` on those is admin-only, preventing scraping of submitted emails or analytics.
- `site_settings` is public-read (by design — it's meant to drive public UI), admin-write only.
- `community_profiles` is public-read (directory), owner-write only, with a unique index on `owner` preventing duplicate profiles.
- Analytics collections disallow `update` entirely (`updateRule: null`) — events are immutable once written.
- No admin credentials or secrets were added to source; PocketBase superuser remains managed by platform infrastructure (`pb_hooks/superusers.pb.js`, read-only).

## 6. Backup Strategy

No change to the existing approach: `pb_data/` (SQLite + files) should be included in the host's regular filesystem/PocketBase export backups (see `DEPLOYMENT.md` §2.8). The new collections are ordinary rows in the same database and are covered automatically — no separate backup process is required.

## 7. Synchronization Strategy

The join key between canonical knowledge and operational data is always a **plain string identifier**, never a foreign key/relation into editorial content, so pre-rendering and hydration never wait on PocketBase:

- **Music pages ↔ Music statistics:** `audio_play_events.track_id` references `unified_music_library` records by id string. The Music Library page renders fully from `unified_music_library` regardless of whether any analytics exist.
- **Philosophy/editorial pages ↔ Reading analytics:** `page_reading_events.page_slug` matches the `slug` field already defined in `editorialContent.js` (e.g. `"philosophy"`). The page itself never reads this collection — it is write-only telemetry from the client, read later by admins/reporting.
- **Authors ↔ User profiles:** the canonical `author` string in `editorialContent.js` (e.g. "Cesli Vane") is not modeled as a foreign key. `community_profiles` is an independent, opt-in operational record a real account holder can create; no editorial page requires it to exist.
- **Community ↔ Editorial references:** `community_profiles.social_links`/`bio` are pure operational fields; nothing in the canonical layer links to a `community_profiles` row by id, preserving the rule that knowledge never depends on PocketBase availability.

## 8. Performance Assessment

- All analytics collections (`audio_play_events`, `page_reading_events`) are indexed on their lookup column (`track_id`, `page_slug`) to keep future admin reporting queries fast without table scans.
- `site_settings.key` and `newsletter_subscribers.email` carry unique indexes to prevent duplicate rows and support O(1) lookups.
- No change was made to hydration, caching, or media loading — the existing pre-render pipeline, Vite build, and PocketBase file serving are untouched and remain the primary performance levers; nothing here introduces additional client-blocking requests on first paint (analytics writes are fire-and-forget, not read on page load).

## 9. Hostinger Compatibility Report

No new infrastructure was introduced. Everything added is:
- PocketBase migrations (`apps/pocketbase/pb_migrations/*.js`) — applied automatically by the existing PocketBase binary on `serve`, same as all prior collections.
- One PocketBase hook (`pb_hooks/*.pb.js`) — runs in-process in PocketBase, uses the already-configured platform mailer, no SMTP/env setup.
- Zero new npm packages, zero new servers, zero new ports. Fully compatible with the documented Hostinger Business Hosting deployment (Apache static frontend + PocketBase/Express as Node services), Apache/gzip/HTTP/2/HTTPS, and the existing build-time pre-rendering pipeline.

## 10. Implementation Summary

**Added:**
- `apps/pocketbase/pb_migrations/1785166254_create_contact_requests.js`
- `apps/pocketbase/pb_migrations/1785166255_create_newsletter_subscribers.js`
- `apps/pocketbase/pb_migrations/1785166256_create_site_settings.js`
- `apps/pocketbase/pb_migrations/1785166257_create_audio_play_events.js`
- `apps/pocketbase/pb_migrations/1785166258_create_page_reading_events.js`
- `apps/pocketbase/pb_migrations/1785166259_create_community_profiles.js`
- `apps/pocketbase/pb_hooks/contact-request-confirmation.pb.js`
- `vault/wiki/PHASE_IV_2_OPERATIONAL_DATA_ARCHITECTURE.md` (this document)

**Not changed:** editorial content, URLs/routes, visual design, existing collections/migrations/hooks, Express API, build/pre-render pipeline. No editorial data was moved into PocketBase. Frontend wiring for the new collections (contact form submission, newsletter signup UI, analytics event dispatch) is intentionally left for a follow-up UI phase so this change stays schema/architecture-only and zero-risk to the shipped design.
