# Prismara — Rendering Map

**Status:** Permanent architectural reference. Documentation only — no code has been changed to produce this document.
**Scope of truth:** Reflects the route table in `apps/web/src/App.jsx` as it exists today, read alongside `RENDERING_STRATEGY_EVALUATION.md` (Phase II) and `PRISMARA_AI_SEO_BLUEPRINT.md`. This document assigns a rendering mode to every currently reachable route and to the two cross-cutting subsystems (Music Library, Music Player) that do not map to a single route.

**Current baseline (as-built):** The entire application ships today as a single **Client-side SPA** — React Router + `React.lazy` code-split routes, hydrated entirely in the browser, with no static pre-render and no server-side rendering step. Every "Rendering mode" below therefore has two values: **Current** (what is deployed today) and **Target** (the recommended mode from the Phase II Hybrid Rendering strategy). This map is descriptive and prescriptive — it does not implement the Target column; it exists so a future implementation phase has one authoritative source to build against.

---

## 0. How to read this map

- **Static** — HTML fully generated at build time; no per-request data, no client JS required for content to be visible (JS may still hydrate for interactivity).
- **Static + Hydration** — HTML pre-rendered at build time (or on a schedule) for a specific known state, then hydrated client-side into a fully interactive React tree. Content is crawlable without JS; interactivity requires JS.
- **Client-side** — No pre-rendered HTML; the route resolves to an (near-)empty shell until JS downloads, executes, and renders. Today's default for every route.
- **Dynamic** — Rendered per-request based on user-, session-, or query-specific state (auth gates, live pricing, personalized data) that cannot be meaningfully pre-computed at build time.

Hosting constraint carried over from Phase II: Hostinger shared/H5G hosting has no always-on Node server and hibernating sidecars (PocketBase, Express), which **rules out true SSR** for any route. "Static + Hydration" here means **build-time or scheduled pre-rendering**, not per-request server rendering.

---

## 1. Route-by-route map

### `/` — HomePage

- **Current rendering mode:** Client-side
- **Target rendering mode:** Static + Hydration
- **Why this mode:** The homepage is the canonical entry point for both human visitors and crawlers, and carries the site's primary Organization/Person/WebSite JSON-LD plus featured MusicRecording/MusicAlbum schemas (per `PRISMARA_AI_SEO_BLUEPRINT.md`). Its content set (hero copy, featured tracks) changes infrequently enough to be pre-rendered at build time or on a scheduled rebuild, while still needing full interactivity (audio playback, language switching) after load — the textbook case for pre-render + hydrate.
- **SEO impact:** Current (client-side) mode risks the homepage's JSON-LD, title, and meta description being invisible to crawlers that don't execute JavaScript — the single highest-leverage page to fix first, since it anchors the entire entity graph (Organization + Person). Target mode makes all of this crawlable at first byte.
- **AI discoverability impact:** Home is the most likely page an AI answer engine samples first for "what is Prismara." Current mode means an AI crawler without JS execution sees an empty shell; Target mode exposes the full Organization/Person/WebSite/MusicRecording graph immediately.
- **Performance impact:** Current mode contributes to the observed LCP-above-2.5s warning (session telemetry) because the largest content paints only after JS parse + data fetch. Target mode moves LCP to static HTML paint, materially improving Core Web Vitals.
- **Risks:** Pre-rendered content can drift from live PocketBase data (e.g. featured tracks) if the rebuild schedule lags library changes; needs a defined rebuild trigger (manual or on `unified_music_library` change) to avoid stale JSON-LD.
- **Preservation considerations:** Must preserve `AudioPlayerProvider`/`PlayerRoot` mount behavior, language switching via `LanguageContext`, and the existing MusicRecording/MusicAlbum schema wiring in `HomePage.jsx` — pre-rendering must snapshot a valid state of these, not remove them.

### `/about` — AboutPage

- **Current rendering mode:** Client-side
- **Target rendering mode:** Static + Hydration
- **Why this mode:** Largely static editorial content about Cesli Vane with no per-user variability; ideal pre-render candidate and a natural home for the `Person`/`AboutPage` schema opportunity noted in the SEO blueprint (§4, opportunity 5).
- **SEO impact:** Currently invisible to non-JS crawlers; pre-rendering exposes biography copy and (once added) `AboutPage`/`Person` schema at first byte, strengthening entity disambiguation for "Cesli Vane."
- **AI discoverability impact:** High-value page for authorship attribution queries ("who is Cesli Vane"); Target mode lets AI systems resolve this without executing JS.
- **Performance impact:** Low page weight already; pre-rendering mainly benefits time-to-first-contentful-paint rather than total load time.
- **Risks:** Minimal — content changes infrequently, so staleness risk from a build-time snapshot is low.
- **Preservation considerations:** Preserve i18n-driven copy (`t()` calls) — pre-rendering must pick a canonical default-locale snapshot while leaving client-side language switching intact post-hydration.

### `/our-mission` — OurMissionPage

- **Current rendering mode:** Client-side
- **Target rendering mode:** Static + Hydration
- **Why this mode:** Same profile as About — static editorial mission statement, no per-request personalization, high SEO/trust value for a "who and why" query.
- **SEO impact:** Currently unreachable to non-JS crawlers; pre-rendering makes mission copy and any future `AboutPage`/`CreativeWork` schema indexable.
- **AI discoverability impact:** Mission/values pages are frequently sampled by AI systems building an organizational summary; Target mode ensures this isn't skipped.
- **Performance impact:** Same low-weight profile as About; benefit is primarily crawl/SEO, secondarily perceived load speed.
- **Risks:** Low; content is intentionally stable.
- **Preservation considerations:** No known dynamic dependencies; safe to pre-render without special data-freshness handling.

### `/philosophy` — PhilosophyPage

- **Current rendering mode:** Client-side
- **Target rendering mode:** Static + Hydration
- **Why this mode:** Per the SEO blueprint, Philosophy is Prismara's stated core and currently the least machine-legible section — it is also the page most explicitly called out (Phase 1.5 audit) for broken heading hierarchy (`<h1>` rendered after 13 sections) and for the highest-leverage missing `CreativeWork`/`Article` schema. Pre-rendering combined with fixing heading order gives this page the discoverability weight the brief assigns it.
- **SEO impact:** Currently the JSON-LD-less, JS-only rendering compounds the `<h1>`-placement defect — crawlers that can't execute JS see neither the correct heading order nor any content at all. Target mode surfaces corrected heading structure and (once implemented per SEO blueprint §4.1) `CreativeWork`/`Article` schema at first byte.
- **AI discoverability impact:** Highest-leverage page in the entire site for AI systems trying to summarize "what Prismara believes" — currently the weakest link per the Phase 1.5 external validation audit; Target mode is the single biggest AI-discoverability gain available.
- **Performance impact:** Long-form contemplative content with staged reveal animations (`philosophy-settling`, `philosophy-fade-in`); pre-rendering the base markup while preserving CSS-driven entrance animation on hydration avoids a heavy JS-driven first paint.
- **Risks:** The page's animation-heavy entrance sequence (13 sequential facets) must not "flash" unstyled content between static paint and hydration — requires careful CSS-only initial state so pre-rendered HTML doesn't visually jump when JS attaches. Also: any future h1-position fix should happen in the same pass as pre-rendering, not before, to avoid re-snapshotting twice.
- **Preservation considerations:** Preserve the 13-facet structure, `prefers-reduced-motion` handling, and all `philosophy-*` utility classes exactly; pre-rendering must not strip or reorder sections, only change how their initial HTML is delivered.

### `/culture` — CulturePage

- **Current rendering mode:** Client-side
- **Target rendering mode:** Static + Hydration
- **Why this mode:** Editorial content in the same family as Philosophy/Arts/Science — static per visit, benefits from the same pre-render treatment for consistency across the "editorial filter" pages referenced in the compacted history.
- **SEO impact:** Currently invisible pre-JS; pre-rendering exposes topic-specific copy for indexing.
- **AI discoverability impact:** Contributes to the broader "editorial coherence" AI systems need to classify Prismara as a philosophy/culture platform rather than a generic SPA (Phase 1.5 audit's "ambiguous project identity" finding is partly caused by this class of page being JS-only).
- **Performance impact:** Standard editorial-page profile; pre-rendering primarily improves LCP/crawl timing, not runtime interactivity.
- **Risks:** Low; treat identically to Philosophy/Arts/Science for consistency, but lower content-update frequency reduces staleness concern.
- **Preservation considerations:** No unique preservation risks beyond the shared editorial component patterns used across Culture/Arts/Science.

### `/arts` — ArtsPage

- **Current rendering mode:** Client-side
- **Target rendering mode:** Static + Hydration
- **Why this mode:** Same editorial profile as Culture — static content, high SEO value, no per-user variability.
- **SEO impact:** Same as Culture — currently unreachable pre-JS; pre-rendering exposes it to crawlers and supports topical breadth signals for the site's Organization entity.
- **AI discoverability impact:** Strengthens topic coverage ("Arts" as one of Prismara's declared pillars) for AI systems building a subject map of the site.
- **Performance impact:** Standard editorial-page profile.
- **Risks:** Low.
- **Preservation considerations:** Same as Culture.

### `/science` — SciencePage

- **Current rendering mode:** Client-side
- **Target rendering mode:** Static + Hydration
- **Why this mode:** Same editorial profile as Culture/Arts — static content, high SEO value, no per-user variability.
- **SEO impact:** Same treatment as Culture/Arts.
- **AI discoverability impact:** Completes the Culture/Arts/Science triad that (per the compacted "editorial filter" work) forms part of Prismara's declared identity; leaving any one of the three as client-side-only creates an inconsistent discoverability profile across the trio.
- **Performance impact:** Standard editorial-page profile.
- **Risks:** Low.
- **Preservation considerations:** Same as Culture/Arts.

### `/music-library-status`, `/music-library-audit`, `/music-library-protection`, `/music-library-backup`

- **Current rendering mode:** Client-side
- **Target rendering mode:** Client-side (no change recommended)
- **Why this mode:** These are operational/internal audit-and-status surfaces reflecting live PocketBase collection state (record counts, integrity checks, backup status) — by definition per-request/live data with no stable build-time snapshot possible. Pre-rendering would show stale or misleading operational status.
- **SEO impact:** None intended — these are not discovery surfaces; they carry no public marketing value and should remain outside the sitemap.
- **AI discoverability impact:** None intended, and none desired — internal tooling should not be represented in the public entity graph. Confirm these routes are excluded from `sitemap.xml` and consider a `noindex` meta tag or `robots.txt` disallow if not already covered.
- **Performance impact:** Neutral — low-traffic internal pages; client-side rendering is appropriate and low-risk here.
- **Risks:** If accidentally exposed to search indexing, these could leak internal operational detail (library health, backup state) into public search results — verify indexing exclusion as part of any future SEO pass.
- **Preservation considerations:** Preserve live-data-only behavior; do not introduce any caching/pre-render layer that could make these surfaces show non-current state, which would defeat their operational purpose.

### `/admin/pricing` — PricingManagementPage (behind `ProtectedRoute requireAdmin`)

- **Current rendering mode:** Client-side (Dynamic in effect, via auth gate)
- **Target rendering mode:** Dynamic
- **Why this mode:** Gated by `ProtectedRoute requireAdmin` — content is inherently per-user (admin-only) and behaviorally per-request (auth check against PocketBase session). This can never be pre-rendered without either leaking admin UI structure to anonymous crawlers or serving a meaningless static shell.
- **SEO impact:** None intended, and none desired — this route should never appear in `sitemap.xml` or be indexable; verify `robots.txt`/`noindex` coverage.
- **AI discoverability impact:** None intended — admin surfaces must stay outside the public entity graph entirely; any AI crawler reaching this route should see only an auth wall, never pricing-management UI.
- **Performance impact:** Low priority — admin traffic is low-volume and does not affect public Core Web Vitals or SEO scoring.
- **Risks:** Client-side auth gating alone (no server-side check) means the route's JS bundle and component tree are still downloadable by anyone, even if content is blocked post-auth-check — acceptable for a low-sensitivity pricing UI but worth flagging if `PricingManagementPage` ever handles more sensitive data.
- **Preservation considerations:** Preserve `ProtectedRoute requireAdmin` gating exactly; do not attempt any pre-render optimization here — Dynamic/Client-side is correct and should not be "improved" toward Static.

### `/checkout` — CheckoutPage

- **Current rendering mode:** Client-side (Dynamic in effect, via cart/session state)
- **Target rendering mode:** Dynamic
- **Why this mode:** Cart contents, pricing, and checkout state are inherently session-specific (`CartProvider`) and must reflect live, per-visitor state — this is the canonical "cannot be pre-rendered" case.
- **SEO impact:** Checkout pages should not be indexed regardless of rendering mode — confirm `noindex` or sitemap exclusion; SEO value is irrelevant here since no visitor should reach checkout via organic search.
- **AI discoverability impact:** None intended or desired — transactional flows carry no entity value and should not appear in AI-crawled summaries of the site.
- **Performance impact:** Client-side rendering is appropriate; performance focus for this route should be interaction responsiveness (form validation, payment flow), not first-paint SEO metrics.
- **Risks:** None specific to rendering mode; general checkout-flow risks (payment provider availability, session expiry) are out of scope for this document.
- **Preservation considerations:** Preserve `CartProvider`/`DonationProvider` state flow and the existing store integration exactly; this route must remain fully client/dynamic.

### `/payments` — PaymentsPage

- **Current rendering mode:** Client-side (Dynamic in effect)
- **Target rendering mode:** Dynamic
- **Why this mode:** Reflects live payment/order state tied to the current user/session; same rationale as Checkout.
- **SEO impact:** Not an indexable surface; exclude from sitemap.
- **AI discoverability impact:** None intended.
- **Performance impact:** Client-side is appropriate; optimize for responsiveness, not crawl-time paint.
- **Risks:** None specific to rendering mode.
- **Preservation considerations:** Preserve existing payment-status data flow; no rendering-mode change recommended.

### `/payment-success` — PaymentStatusPage, `/success` — SuccessPage, `/payment-cancel` and `/cancel` — CancelPage

- **Current rendering mode:** Client-side (Dynamic in effect)
- **Target rendering mode:** Dynamic
- **Why this mode:** These render the outcome of a specific just-completed transaction (query params / session state referencing a specific order) — content is by definition unique per visit and cannot be meaningfully pre-rendered.
- **SEO impact:** Not indexable surfaces; should carry `noindex` and be excluded from `sitemap.xml`.
- **AI discoverability impact:** None intended — transactional confirmation pages have no entity value.
- **Performance impact:** Low-traffic, one-time-per-transaction pages; rendering mode has negligible effect on overall site performance metrics.
- **Risks:** None specific to rendering mode.
- **Preservation considerations:** Preserve exact success/cancel routing logic and any order-reference query handling; no change recommended.

### `/download/:downloadToken` — DownloadPage

- **Current rendering mode:** Client-side (Dynamic in effect, token-bound)
- **Target rendering mode:** Dynamic
- **Why this mode:** Content is resolved against a one-time or time-bound `downloadToken`, inherently per-request and non-cacheable at build time.
- **SEO impact:** Must never be indexed — token-bound URLs in a sitemap would be a security/privacy defect, not merely a wasted SEO opportunity. Confirm exclusion from sitemap and crawling.
- **AI discoverability impact:** None intended, and actively undesirable — token URLs should not be surfaced anywhere in the public entity graph.
- **Performance impact:** Low-volume, per-download route; rendering mode has no bearing on site-wide performance scoring.
- **Risks:** Rendering-mode risk is low, but flag adjacent risk: ensure token validation happens correctly regardless of rendering strategy chosen in any future phase — never trust an unvalidated token in a pre-rendered or cached response.
- **Preservation considerations:** Must remain fully dynamic; never attempt caching or pre-rendering of any response tied to a token.

### `/creations`, `/archive`, `/network`, `/gontani` — PlaceholderPage instances

- **Current rendering mode:** Client-side
- **Target rendering mode:** Static (once content is real) / Client-side (while placeholder)
- **Why this mode:** These are inline placeholder components (`"Sanctuary under construction"`) with no real content yet. A placeholder has nothing worth pre-rendering for SEO purposes today; however, `/creations`, `/archive`, and `/network` are also currently **hidden from navigation** (per the compacted history) while remaining reachable by direct URL — this is a soft-launch state, not a rendering decision.
- **SEO impact:** Currently negligible either way since there is no real content to surface; once real content lands, re-evaluate each individually using the same criteria as Culture/Arts/Science (likely Static + Hydration).
- **AI discoverability impact:** None today — placeholder copy carries no entity signal. Do not add these to `sitemap.xml` while they remain placeholders, to avoid indexing empty "under construction" pages.
- **Performance impact:** Negligible — trivially small component tree.
- **Risks:** If left in `sitemap.xml` or discoverable via internal links while still placeholders, they could be indexed as empty/low-value pages, which is a mild negative SEO signal (thin content). Verify they are excluded from the sitemap while in this state.
- **Preservation considerations:** Preserve the intentional nav-hiding of Creations/Archive/Network exactly as implemented; `/gontani` (Gontani Partner) was not mentioned in the nav-hiding change and should be checked separately for whether it is meant to be discoverable at all. Do not assign a permanent rendering mode until real content and navigation visibility are decided together.

### `*` (catch-all) — renders HomePage

- **Current rendering mode:** Client-side
- **Target rendering mode:** Follows `/` (Static + Hydration) once implemented, since it renders the same component
- **Why this mode:** The catch-all silently serves the HomePage component for any unmatched path rather than a dedicated 404 — this is a routing/UX decision, not primarily a rendering one, but it means unmatched URLs inherit whatever HomePage's rendering mode is.
- **SEO impact:** Serving HomePage content (rather than a proper 404 status) for arbitrary unmatched URLs is a **soft-404 risk**: crawlers may index junk/mistyped URLs as duplicate homepage content. This is independent of rendering mode and worth flagging even though this document does not implement fixes.
- **AI discoverability impact:** Duplicate-content signals from soft-404s can dilute the strength of the "real" homepage's entity association in an AI crawler's index.
- **Performance impact:** No direct impact beyond whatever HomePage's own rendering mode carries.
- **Risks:** Soft-404 behavior is a pre-existing architectural choice flagged here for awareness; a future dedicated `NotFoundPage` with a true 404 status (where hosting allows) would be the conventional fix, but that is out of scope for this rendering-mode-only document.
- **Preservation considerations:** Do not change catch-all behavior as a side effect of any rendering-mode work; treat it as a separate, explicitly-scoped decision if ever revisited.

---

## 2. Music Library — evaluated separately

The Music Library is not one route but a cross-cutting data surface: the `unified_music_library` PocketBase collection, primarily surfaced on `/music-library-status` (operational) and consumed by `HomePage.jsx` (featured tracks) and any dedicated library-browsing UI reachable from Home. Per the compacted history, all display surfaces use `getFullList()` with no pagination/slicing, so the full 12-track set is always fetched client-side.

- **Current rendering mode:** Client-side (data fetched from PocketBase at runtime via `pocketbaseClient`)
- **Target rendering mode:** Static + Hydration for the **catalog listing and metadata** (track titles, artists, albums, durations, structured data) combined with Client-side for **playback controls** — a hybrid split within the same surface, not a single mode for the whole feature.
- **Why this mode:** Track *metadata* is exactly the kind of content that changes on a human timescale (new releases added occasionally) and is precisely what `MusicRecording`/`MusicAlbum` JSON-LD needs to be crawlable without JS (per the SEO blueprint's core recommendation). Playback itself is inherently interactive and stateful (current track, queue, volume, scrubber position) and can never be meaningfully pre-rendered — it must stay client-side, driven by `AudioPlayerContext`.
- **SEO impact:** Currently, track titles/artists/albums are only visible to a crawler that executes JS and waits for the PocketBase fetch to resolve — a meaningfully higher bar than static HTML. Pre-rendering the catalog listing (rebuilt whenever the collection changes, or on a reasonable schedule) would let Google/Bing "Music" rich results and generic indexing pick up every track without relying on runtime fetch completion.
- **AI discoverability impact:** This is the single most-cited strength in the SEO blueprint ("unusually well-structured for a small site") but its value is currently gated entirely behind JS execution — an AI crawler that samples the page before the PocketBase fetch resolves sees zero tracks. Target mode converts a *theoretically* strong schema into a *practically* discoverable one.
- **Performance impact:** Fetching the full collection client-side on every load (no pagination) adds a network round-trip + render cost before any track is visible, compounding the site-wide LCP warning already observed in session telemetry. Pre-rendering the catalog's metadata removes this round-trip from the critical rendering path entirely; the audio player's own bootstrapping (loading the current/queued track's audio asset) remains client-side and unaffected.
- **Risks:** A pre-rendered snapshot of "12 tracks" will drift the moment a track is added, edited, or removed in PocketBase unless a rebuild is triggered on collection change — this is the same staleness risk noted for Home, but higher-stakes here since AI/Music rich-result eligibility depends on metadata accuracy (duration, audio URL) matching the live file. Any rebuild pipeline must treat `unified_music_library` mutations as a trigger, not rely on a fixed schedule alone.
- **Preservation considerations:** Must preserve the "no pagination, no `.slice()`, full collection always shown" policy verified in the compacted history — any future static-generation step must snapshot the **entire** collection, not a subset, or it silently reintroduces the truncation the team already explicitly ruled out. Must also preserve the existing `getMusicRecordingSchema`/`getMusicAlbumSchemas` builders and their `@id` conventions unchanged — pre-rendering should consume the same builder functions at build time, not fork a parallel schema path.

---

## 3. Music Player — evaluated separately

The Music Player (`PlayerRoot.jsx`, mounted globally in `App.jsx` outside the `<Routes>` tree, backed by `AudioPlayerContext`) is a persistent, cross-route UI surface — not a page — that must survive route transitions without remounting or interrupting playback.

- **Current rendering mode:** Client-side (necessarily, and permanently)
- **Target rendering mode:** Client-side (no change recommended)
- **Why this mode:** Playback state (current track, position, queue, volume, play/pause) is runtime, user-driven, and continuous across navigation — there is no meaningful "build-time" version of "what is currently playing." This is the clearest example in the entire site of content that must never be pre-rendered or hydrated from a static snapshot.
- **SEO impact:** None, and none possible — the player itself is a control surface, not indexable content. Its *value* to SEO/AI discoverability is entirely indirect, via the MusicRecording/AudioObject schema describing the underlying tracks (see §2), not via the player UI itself.
- **AI discoverability impact:** None directly. The player component tree should never be conflated with the machine-readable track metadata; keep the two decoupled so that pre-rendering the Music Library (§2) never depends on the Player's client-only state being available.
- **Performance impact:** As a globally-mounted, always-present component, the Player's own bundle weight and re-render behavior affects every route's runtime performance (it lives outside `<Routes>` and is not lazy-loaded per the current `App.jsx` structure). If Player bundle size grows, that cost is paid on every page load site-wide — worth monitoring even though rendering-mode itself doesn't change.
- **Risks:** Because the Player persists across route changes via being mounted outside `<Routes>`, any future adoption of Static + Hydration for individual routes must ensure route-level hydration does not remount or reset `AudioPlayerProvider`'s state — a naive per-route hydration boundary could interrupt in-progress playback on navigation. This is the primary cross-cutting risk that any future Target-mode implementation phase must design around explicitly.
- **Preservation considerations:** Preserve the Player's position outside the route tree exactly as structured today (`<PlayerRoot />` alongside `<Routes>`, both children of `<Router>`); preserve `AudioPlayerProvider`'s context boundary at the `App`-level (above `Router`), not per-route, so playback state is immune to whatever rendering-mode changes individual routes undergo in a future implementation phase.

---

## 4. Cross-route summary table

| Route | Current | Target | Category |
|---|---|---|---|
| `/` | Client-side | Static + Hydration | Public/editorial |
| `/about` | Client-side | Static + Hydration | Public/editorial |
| `/our-mission` | Client-side | Static + Hydration | Public/editorial |
| `/philosophy` | Client-side | Static + Hydration | Public/editorial (highest priority) |
| `/culture` | Client-side | Static + Hydration | Public/editorial |
| `/arts` | Client-side | Static + Hydration | Public/editorial |
| `/science` | Client-side | Static + Hydration | Public/editorial |
| `/music-library-status` | Client-side | Client-side | Internal/operational |
| `/music-library-audit` | Client-side | Client-side | Internal/operational |
| `/music-library-protection` | Client-side | Client-side | Internal/operational |
| `/music-library-backup` | Client-side | Client-side | Internal/operational |
| `/admin/pricing` | Client-side (auth-gated) | Dynamic | Admin |
| `/checkout` | Client-side (session-bound) | Dynamic | Transactional |
| `/payments` | Client-side (session-bound) | Dynamic | Transactional |
| `/payment-success` | Client-side | Dynamic | Transactional |
| `/success` | Client-side | Dynamic | Transactional |
| `/payment-cancel` | Client-side | Dynamic | Transactional |
| `/cancel` | Client-side | Dynamic | Transactional |
| `/download/:downloadToken` | Client-side (token-bound) | Dynamic | Transactional/secure |
| `/creations` | Client-side (placeholder) | TBD post-content | Placeholder |
| `/archive` | Client-side (placeholder) | TBD post-content | Placeholder |
| `/network` | Client-side (placeholder) | TBD post-content | Placeholder |
| `/gontani` | Client-side (placeholder) | TBD post-content | Placeholder |
| `*` (catch-all) | Client-side | Follows `/` | Routing edge case |
| Music Library (catalog data) | Client-side | Static + Hydration (metadata) / Client-side (interaction) | Cross-cutting subsystem |
| Music Player (playback UI) | Client-side | Client-side (no change) | Cross-cutting subsystem |

---

## 5. Cross-cutting principles for any future implementation phase

These are not implementation steps — they are constraints any future phase must honor, derived from the analysis above and from the existing `RENDERING_STRATEGY_EVALUATION.md` conclusions:

1. **No always-on server render.** Hostinger's hibernating-sidecar hosting model rules out per-request SSR for every route in this map — "Dynamic" routes above are handled by client-side rendering with live data fetching, not server rendering, and that distinction must be preserved in any implementation.
2. **Pre-rendering is a build/rebuild-time concern, not a runtime one.** Any "Static + Hydration" route's freshness is only as good as its rebuild trigger; this document intentionally does not prescribe a rebuild mechanism, only flags staleness risk per route.
3. **Never pre-render session-, auth-, or token-bound content.** Every route marked Dynamic in this map must remain excluded from any future static-generation pass, regardless of how attractive the performance win looks.
4. **The Player's global mount point and context boundary must survive any per-route hydration strategy.** This is the one place where a naive per-route implementation could introduce a functional regression (interrupted playback), not just an SEO gap.
5. **Sitemap and rendering-mode decisions must stay in sync.** Routes marked Dynamic, internal/operational, placeholder, or token-bound should never appear in `sitemap.xml`; routes moved to Static + Hydration should be added if not already present — this ties back to the "single source for routes" guardrail already established in `PRISMARA_AI_SEO_BLUEPRINT.md` §5.
