# Prismara — AI & SEO Technical Blueprint

**Status:** Permanent technical reference. Documentation only — no code was changed to produce this document.
**Scope of truth:** Reflects the implementation as it exists today in `apps/web/src/lib/structuredData.js`, `apps/web/src/components/SEOHead.jsx`, `apps/web/src/components/Layout.jsx`, `apps/web/public/robots.txt`, and `apps/web/public/sitemap.xml`.

---

## 1. Complete JSON-LD Architecture

Prismara's structured data is centralized in one file — `src/lib/structuredData.js` — which exports pure builder functions. Every builder returns a plain object; nothing is rendered directly. Two components consume these builders and inject the results into `<script type="application/ld+json">` tags via `react-helmet-async`:

| Component | Role |
|---|---|
| `Layout.jsx` | Renders **site-wide** JSON-LD once, on every route, via `<Outlet>` |
| `SEOHead.jsx` | Renders **per-page** JSON-LD (WebPage + any page-specific nodes passed in as `structuredData`) |

All nodes share the single site `@context: "https://schema.org"` and are merged into one `@graph` array per page via `toJsonLdGraph(...)`. This means a single page (e.g. Home) ends up shipping one JSON-LD script containing: Organization + Person + WebSite (from Layout) merged conceptually with WebPage + MusicAlbum + MusicRecording (from SEOHead) — connected by `@id` references rather than duplicated inline.

### 1.1 Schemas currently implemented

**Organization** (`getOrganizationSchema`)
- `@id`: `https://prismara.quest/#organization`
- Fields: `name` ("Prismara Quest"), `url`, `logo` (ImageObject → favicon), `founder` (→ Person `@id` reference), `description`
- **Why selected:** Establishes Prismara as a legal/brand entity distinct from its creator, satisfying Google's Knowledge Graph and AI crawlers' need for a canonical "who publishes this" answer. Required foundation for `Person.worksFor` / `Organization.founder` bidirectional linking.
- **Gap noted in prior QA:** no `sameAs` (social profile) URLs yet.

**Person** (`getPersonSchema`)
- `@id`: `https://prismara.quest/#person-cesli-vane`
- Fields: `name` ("Cesli Vane"), `url`, `jobTitle`, `description`, `sameAs: []`
- **Why selected:** Names the human creative authority behind the platform. AI answer engines (Google SGE, Perplexity, ChatGPT browsing) weight named authorship heavily when attributing creative works and philosophy content to a real entity rather than an anonymous brand.
- **Gap noted in prior QA:** missing `image`, `knowsAbout`, and populated `sameAs`.

**WebSite** (`getWebsiteSchema`)
- `@id`: `https://prismara.quest/#website`
- Fields: `url`, `name`, `description`, `publisher` (→ Organization `@id`), `inLanguage` (array of all `SUPPORTED_LOCALES`)
- **Why selected:** The canonical schema.org anchor for a site-level entity; also the doorway for `potentialAction: SearchAction` (sitelinks search box) if added later, and it declares the full multilingual surface to crawlers in one place.

**WebPage** (`getWebPageSchema`) — generated fresh per route inside `SEOHead`
- `@id`: `{page-url}#webpage`
- Fields: `url`, `name` (page title), `description`, `isPartOf` (→ WebSite `@id`), `about` (→ Organization `@id`), `inLanguage` (current language), and an inline `BreadcrumbList` when `breadcrumbName` is supplied
- **Why selected:** Gives every individual route its own indexable node instead of relying solely on `<title>`/meta tags — this is what ties a specific URL back into the Organization/WebSite graph and (optionally) surfaces breadcrumb rich results in search.

**MusicRecording** (`getMusicRecordingSchema`) — built per track from the `unified_music_library` PocketBase collection, currently wired on `HomePage.jsx`
- `@id`: `#track-{track.id}`
- Fields: `name`, `byArtist` (MusicGroup literal, or falls back to the Person `@id` reference), `inAlbum` (MusicAlbum literal name), `genre`, `duration` (ISO 8601 `PT{n}S`), nested `AudioObject` (`contentUrl`, `encodingFormat`), `image` (artwork), and optional `recordingOf.lyrics`
- **Why selected:** This is the schema that lets Google/Bing "Music" rich results and AI music-answer features (e.g. "what is this track by Cesli Vane") resolve title, artist, duration and playable file directly from markup instead of scraping the page's visual layout.

**AudioObject** (embedded inside `MusicRecording.audio`, not emitted standalone)
- Fields: `contentUrl`, `encodingFormat`
- **Why selected:** Schema.org's `MusicRecording` alone doesn't declare a fetchable media asset — nesting `AudioObject` is what tells a machine "here is the literal file," enabling audio-aware crawlers/answer engines to associate metadata with the actual stream.

**MusicAlbum** (`getMusicAlbumSchemas`) — derived by grouping the flat track list by the `album` field, wired on `HomePage.jsx`
- `@id`: `#album-{encoded album name}`
- Fields: `name`, `byArtist` (→ Person `@id`), `numTracks`, `track[]` (lightweight `MusicRecording` name-only stubs)
- **Why selected:** Groups otherwise-flat tracks into a discographical structure, letting search/AI systems answer "what album is this track on" and "what tracks are on this album" without needing a dedicated albums API.

### 1.2 Relationships between schemas (the graph)

```
Organization (#organization)
   └─ founder → Person (#person-cesli-vane)

WebSite (#website)
   └─ publisher → Organization (#organization)

WebPage (#webpage, one per route)
   ├─ isPartOf → WebSite (#website)
   └─ about     → Organization (#organization)

MusicAlbum (#album-*)
   ├─ byArtist → Person (#person-cesli-vane)
   └─ track[]  → MusicRecording (name-only stub, not @id-linked)

MusicRecording (#track-*)
   ├─ byArtist → Person (#person-cesli-vane)  [or inline MusicGroup if track.artist is set]
   ├─ inAlbum  → MusicAlbum (inline name, not @id-linked)
   └─ audio    → AudioObject (inline, nested)
```

Everything ultimately roots back to **Organization** and **Person** — every page, every track, every album is reachable from those two nodes by `@id` reference. This is deliberate: it gives crawlers a single, stable "hub" per entity rather than re-declaring Prismara/Cesli Vane's identity redundantly on every page (which would create semantic drift if descriptions ever diverged).

**Known linking gap:** `MusicRecording.inAlbum` and `MusicAlbum.track[]` currently reference each other by **inline name only**, not by shared `@id`. This works for basic rich-result eligibility but is weaker for AI systems that prefer strict graph traversal over string matching. See §4 for the fix path.

---

## 2. Entity Relationships

Prismara's real-world entity graph, as it should be understood by a search engine or an LLM crawling the site, is:

- **Prismara** (Organization) — the publisher/platform. Everything on the site is `about` Prismara.
- **Cesli Vane** (Person) — the founder and creative voice. `Organization.founder` → Cesli Vane. All creative works (music, philosophy) trace authorship back to this node.
- **Philosophy** — a body of editorial content (`/philosophy`) authored under Cesli Vane's voice, currently represented only as a `WebPage` (no dedicated `Article`/`CreativeWork` schema yet — see §4).
- **Music** — the `unified_music_library` PocketBase collection, exposed as `MusicRecording` + `MusicAlbum` nodes, each attributed to Cesli Vane via `byArtist`.
- **AI** — the site's conceptual theme (human-AI collaboration) is expressed today only in copy/keywords (`KEYWORD_STRATEGIES` in `SEOHead.jsx`), not as a structured entity. There is no dedicated AI-feature schema because no AI product feature is implemented yet.
- **Community** — a route (`/community` planned; currently placeholder in some routes) with no dedicated schema; inherits only the generic `WebPage` node.
- **Support** — a route for support/contact; same as Community, inherits only `WebPage`.
- **Albums** — `MusicAlbum` nodes, one per distinct `album` value in the track collection, `byArtist` → Cesli Vane.
- **Individual recordings** — `MusicRecording` nodes, one per track row, `byArtist` → Cesli Vane (or the literal `track.artist` if the row overrides it), `inAlbum` → the album name.

### How search engines and AI systems read this today

1. A crawler lands on any page → reads the site-wide script (Organization + Person + WebSite) → learns "this domain is Prismara Quest, founded/created by Cesli Vane, available in ~20 languages."
2. It reads the page's own WebPage node → learns "this specific URL is part of that WebSite and is about that Organization."
3. On the Home page specifically, it additionally finds MusicAlbum/MusicRecording nodes → can now answer questions like "what music has Cesli Vane released" or "what album is track X from" by chaining `byArtist` → Person and `inAlbum` → album name.
4. Because Person and Organization are declared with **stable `@id` URIs** (`#person-cesli-vane`, `#organization`) rather than repeated inline objects, an LLM-based crawler that indexes structured data across multiple pages can deduplicate and treat them as the *same* entity everywhere they appear — this is the core mechanism that turns "some JSON on a page" into "an entity in a knowledge graph."
5. Pages without a dedicated content schema (Philosophy, Community, Support) are currently understood only as generic web pages "about" the Prismara organization — the *specific* topical relationship (e.g. "Philosophy is Cesli Vane's authored essay collection") is conveyed only through human-readable copy and meta description, not machine-readable markup. This is the single biggest AI-discoverability gap today (see §4).

---

## 3. Metadata Architecture

All per-page metadata is centralized in `SEOHead.jsx`, invoked once per route with page-specific props (`title`, `description`, `pageType`, `ogImage`, `breadcrumbName`, `structuredData`).

### 3.1 Title strategy
- Pattern observed: `"Prismara | {section label}"` (e.g. Home uses `` `Prismara | ${t('nav_home')}` ``), pulled through the i18n `t()` function so titles translate with `LanguageContext`.
- No enforced character-length guard in code today; titles should stay ~50–60 characters for full SERP display, but this is not currently validated programmatically.

### 3.2 Meta description strategy
- Descriptions are also sourced via i18n (e.g. Home uses `t('hero_intro')`), so the same string that appears in on-page hero copy doubles as the SEO description — keeps human copy and machine copy in sync, but means the SEO team must keep hero copy within description length norms (~150–160 characters) or descriptions will be truncated in SERPs.
- `SEOHead` also derives a `keywords` meta tag from a static `KEYWORD_STRATEGIES` map keyed by `pageType` (`home`, `about`, `philosophy`, `culture`, `arts`, `science`, `default`). Note: the `keywords` meta tag has no ranking weight in modern search engines; its value here is limited to legacy tooling and possibly aiding some AI crawlers' topic classification, not Google/Bing ranking.

### 3.3 Open Graph
Implemented per page inside `SEOHead`: `og:title`, `og:description`, `og:image` (defaults to a stock Unsplash photo unless overridden per page — **not page-specific art today**), `og:url`, `og:type` (`"website"` for all pages, not varied by content type), `og:site_name`, `og:locale` (tied to current `LanguageContext` language).

### 3.4 Twitter/X Cards
`twitter:card` = `summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image` (mirrors OG image), `twitter:site` = `@prismaraquest` (static handle, not verified against an actual account in code).

### 3.5 Canonical URLs
`<link rel="canonical">` generated per page via `absoluteUrl(location.pathname)`, always pointing at `https://prismara.quest` + the current path. No query-string stripping logic is visible, but since the app is client-routed and canonical is derived from `pathname` only (not `search`), any query params are already naturally excluded — safe by default.

### 3.6 hreflang
`SEOHead` emits an `<link rel="alternate" hreflang="{lang}">` tag for **every** locale in `SUPPORTED_LOCALES` (20 codes: en, de, fr, it, es, pt, zh, hi, ar, el, tr, ru, uk, tl, sw, nl, sv, pl, ja, ko), all pointing at the **same URL** (`absoluteUrl(location.pathname)`), plus one `hreflang="x-default"`.
- **Important nuance:** this declares 20 language *alternates* that currently all resolve to the identical URL — there are no distinct localized URL paths (e.g. no `/es/philosophy`). This is only strictly correct if the page's *content itself* changes per language via `LanguageContext` client-side without a URL change (which is what `t()` calls throughout the codebase suggest). Search engines can index this pattern, but it relies on server-rendered or crawl-time-visible language switching to be effective — a crawler that doesn't execute the language switch will see only the default-language DOM under every hreflang entry. Flagged as a watch-item, not a defect, in §4.

### 3.7 robots.txt
`apps/web/public/robots.txt`:
```
User-agent: *
Allow: /
Sitemap: https://prismara.quest/sitemap.xml
```
Simple allow-all with a sitemap pointer. (Earlier journal entries reference AI-specific crawler directives and `/admin`/`/private` disallow rules as *audit recommendations* — the file as it exists on disk today is the minimal three-line version above; treat any richer version described in past discussion as aspirational until re-verified.)

### 3.8 sitemap.xml
`apps/web/public/sitemap.xml` — static XML listing top-level routes (`/`, `/about`, `/our-mission`, `/philosophy`, `/culture`, `/arts`, `/science`, and further entries), each with `<lastmod>`, `<changefreq>daily</changefreq>`, `<priority>1</priority>`. It is a **hand-maintained static file**, not generated from `SUPPORTED_LOCALES` or from the live route table in `App.jsx` — see §5 for the maintenance implication.

---

## 4. AI Discoverability — Current State & Opportunities

### Current strengths
- A clean, deduplicated entity graph (Organization + Person as stable `@id` anchors) gives AI crawlers a reliable "who" for every page.
- Music content is unusually well-structured for a small site — most sites never mark up `MusicRecording`/`MusicAlbum`/`AudioObject` at all, so Prismara's tracks are more machine-legible than the median.
- Centralizing all schema logic in one file (`structuredData.js`) and one rendering point (`SEOHead.jsx` + `Layout.jsx`) means future schema additions are low-risk and consistent — good architecture hygiene that indirectly protects discoverability over time.

### Opportunities to improve machine understanding (no visual/content change required)

1. **Give Philosophy content its own schema.** Wrap the Philosophy page's essay content in a `CreativeWork` or `Article` node (`author` → Person `@id`, `about` → relevant topics), rather than leaving it as a bare `WebPage`. This is the highest-leverage gap: it's Prismara's stated philosophical core but is currently the least machine-legible section.
2. **Link `MusicRecording.inAlbum` and `MusicAlbum.track[]` by shared `@id`** instead of inline name strings, so the graph is traversable rather than string-matched. Low-risk, additive change to `structuredData.js` only.
3. **Populate `Person.sameAs` and `Organization.sameAs`** with verified social/profile URLs (even one or two) — this is one of the strongest, cheapest signals for entity disambiguation in Google's Knowledge Graph and in LLM retrieval.
4. **Add `FAQPage` or `Speakable` schema** if/when Support or Community pages carry FAQ-style content — currently no such schema exists anywhere.
5. **Add `AboutPage`/`ContactPage` schema types** (schema.org subtypes of WebPage) to the About and Support routes respectively, giving crawlers page-type precision beyond generic `WebPage`.
6. **Verify hreflang delivery under non-JS crawl conditions** (see §3.6) — confirm via server logs or a rendering-aware crawl tool whether language-specific content is visible to a crawler that does not execute the client-side language switch; if not, consider prerendering per-locale meta at minimum.
7. **Vary `og:image` per page** — today it defaults to one stock photo everywhere unless a caller overrides it; page-specific preview images (Philosophy vs. Music vs. About) improve share-preview quality and give AI systems an additional per-topic visual signal.
8. **Consider `sameAs` cross-linking between MusicRecording and any external distribution** (Spotify/Bandcamp/etc.) once those exist, so AI music-answer engines can resolve "where can I listen to this" alongside the metadata.

None of the above require altering the human-facing reading experience — all are additive markup changes.

---

## 5. Long-Term Maintenance Recommendations

The goal in every case below is: **extend the existing centralized pattern, never fork it.**

### Adding future albums
- New albums require **no code change** — `getMusicAlbumSchemas()` already derives albums by grouping on the `album` field of `unified_music_library` records. Simply add tracks with the new `album` value in PocketBase and the schema layer picks them up automatically on next render.
- If dedicated album *landing pages* are ever built (e.g. `/albums/{slug}`), give each its own `WebPage` (via `SEOHead`) plus the matching `MusicAlbum` node from `getMusicAlbumSchemas`, and add the album route to `sitemap.xml`.

### Adding future languages
- Add the new language code to `SUPPORTED_LOCALES` in `structuredData.js` and to `HREFLANG_MAP` if its hreflang code differs from the internal code — this alone makes `SEOHead`'s hreflang tag list and `WebSite.inLanguage` pick it up everywhere automatically, since both are derived from that single array.
- Also register the new language in `LanguageContext.jsx`'s translation tables so `t()` calls resolve — the schema layer and the UI layer are independent but must stay in sync manually (there is no automated check today; consider adding one if the language list grows significantly).
- Do **not** hand-edit hreflang blocks in individual pages — there are none; everything flows through `SEOHead`, which is exactly why this stays low-effort.

### Adding future Philosophy pages
- If Philosophy expands into multiple sub-pages (not just facets on one page), give each new route its own `SEOHead` call with a distinct `breadcrumbName` (auto-generates a `BreadcrumbList`) and, per Opportunity #1 above, its own `CreativeWork`/`Article` node passed through the `structuredData` prop — follow the same pattern already used for MusicRecording/MusicAlbum on `HomePage.jsx` (build the schema array, pass as `structuredData={...}`).
- Add each new route to `sitemap.xml` and to `App.jsx`'s route table; keep `App.jsx` as the single source of truth for what routes exist so sitemap and navigation never drift from actual reachable pages.

### Adding future music releases
- Same as "future albums" above for schema — automatic via `unified_music_library`.
- If new releases justify a dedicated announcement page, treat it like any new route: `SEOHead` + sitemap entry + (optionally) an `Event` or `MusicRelease`-style schema pointing back at the relevant `MusicRecording`/`MusicAlbum` `@id`s to keep everything graph-linked rather than duplicated.

### Adding future AI features
- Any new AI-facing feature (chat, recommendations, generative tools) should get its own `WebPage` subtype where schema.org has one (e.g. `SoftwareApplication` for a tool, or `Service` for an AI-assisted offering), always declaring `provider` → Organization `@id` so it inherits the existing entity graph instead of introducing a disconnected node.
- Continue routing all new structured data through `structuredData.js` as additional exported builder functions and composing them via `toJsonLdGraph(...)` in the consuming page — this is the pattern that has kept the current implementation coherent and is the single most important convention to preserve as the site grows.
- Update `robots.txt`/AI-crawler directives only if a new feature produces content that should be excluded from indexing (e.g. authenticated AI chat transcripts) — otherwise leave the allow-all policy untouched.

### General architectural guardrails (apply to all of the above)
- **Single source for entity identity:** never redeclare Organization/Person inline on a new page — always reference the existing `@id`s from `structuredData.js`. This is what has kept the current graph deduplicated and must remain the rule as the site scales.
- **Single source for routes:** `App.jsx` route table, `sitemap.xml`, and any nav config should be treated as three views of one list — when one changes, check the other two.
- **Single source for locales:** `SUPPORTED_LOCALES` in `structuredData.js` should remain the one array that both hreflang generation and `WebSite.inLanguage` read from; do not introduce a second locale list elsewhere.
