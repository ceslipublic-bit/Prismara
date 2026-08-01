# Prismara Quest — AI-First Publishing Roadmap

**Status:** Documentation only. Nothing in this roadmap has been implemented as part of Phase III. It records the intended path for future phases, building directly on `vault/wiki/PRISMARA_AI_SEO_BLUEPRINT.md`, `vault/wiki/PRISMARA_RENDERING_MAP.md`, and `vault/wiki/STATIC_PRERENDER_FEASIBILITY.md`.

## Guiding constraint

Every step below must preserve current functionality end-to-end (routing, Audio Player, Music Library, Donation System, translations, SEO) and must be reversible. No step requires a framework change.

## Stage 0 — Current state (baseline)

- Client-side SPA (React + Vite), hydration-free (no server render).
- Build-time pre-rendering already implemented for 11 editorial routes × 5 locales (`scripts/prerender.mjs`), snapshotting fully-rendered HTML including JSON-LD, without true `hydrateRoot`.
- JSON-LD graph in place for Organization, Person, WebSite, WebPage, MusicRecording, MusicAlbum, AudioObject.

## Stage 1 — Strengthen the existing pre-render pipeline (low risk)

- Link `MusicRecording.inAlbum` and `MusicAlbum.track[]` by shared `@id` instead of inline name string matching (additive change to `structuredData.js` only).
- Populate `Person.sameAs` and `Organization.sameAs` with verified profile URLs.
- Vary `og:image` per page instead of one global default image.
- Add a rebuild trigger (manual or on `unified_music_library`/`articles` change) so pre-rendered snapshots don't drift from live PocketBase content.

## Stage 2 — Deepen AI-readable editorial content

- Give Philosophy its own `CreativeWork`/`Article` JSON-LD (author → Person `@id`), the single highest-leverage gap identified in the SEO blueprint.
- Add `AboutPage`/`ContactPage` schema subtypes to About and Support routes.
- Add `FAQPage`/`Speakable` schema if/when Support or Community pages carry FAQ-style content.
- Verify hreflang delivery under non-JS crawl conditions (confirm language-specific content is actually visible to crawlers that don't execute the client-side language switch); if not, extend pre-rendering to emit per-locale static snapshots (partially already true — verify coverage matches all `SUPPORTED_LOCALES`, not just the current 5).

## Stage 3 — Expand pre-rendering coverage to the Music Library catalog (metadata only)

- Pre-render the Music Library's **catalog listing and metadata** (titles, artists, albums, durations, JSON-LD) at build time so `MusicRecording`/`MusicAlbum` rich results don't depend on a runtime PocketBase fetch resolving before a crawler samples the page.
- Playback controls remain fully client-rendered, driven by `AudioPlayerContext` — no interactive behavior is ever pre-rendered.
- Requires a defined rebuild trigger tied to `unified_music_library` mutations, since catalog accuracy (duration, audio URL) matters for rich-result eligibility.

## Stage 4 — Selective hydration (careful, opt-in)

- Evaluate switching from "flash static, then full client remount" to true `hydrateRoot` for the pre-rendered editorial routes only.
- Requires auditing each pre-rendered page's data-fetching effects for hydration-safe determinism (no `Date.now()`/random IDs in the initial render path).
- Must preserve the Audio Player's global mount point and `AudioPlayerProvider` context boundary at the `App` level (above the router), so a per-route hydration boundary never remounts or interrupts in-progress playback — this is the single most important guardrail carried over from `PRISMARA_RENDERING_MAP.md` §5.

## Stage 5 — Dynamic donations, still without SSR

- Donations, Checkout, Payments, and Download routes remain intentionally excluded from any pre-rendering or hydration work — they are session/token-bound and must always resolve against live PocketBase/Express state.
- Future improvement here is about resilience and UX (e.g. optimistic UI, retry handling), not rendering mode.

## Stage 6 — AI-first publishing surface (longer-term)

- Consider a machine-readable "content index" endpoint (e.g. a static JSON feed of editorial pages + JSON-LD, served alongside `sitemap.xml`) purpose-built for LLM crawlers/answer engines, separate from the human-facing sitemap.
- Consider exposing a `llms.txt`-style manifest (the `tools/generate-llms.js` script referenced in the build already hints at this direction) describing Prismara's entities, routes, and canonical JSON-LD `@id`s for AI agents that prefer a single authoritative index over crawling every page.
- Re-evaluate whether any editorial route should move to true incremental static regeneration once the site's publishing cadence (how often Philosophy/Culture/Arts/Science content changes) is established.

## What this roadmap explicitly does NOT do

- It does not schedule real dates or assign implementation to this Phase III pass.
- It does not touch the Audio Player, Music Library interactivity, Donation System, or checkout flow's rendering mode — those stay Dynamic/Client-side permanently per `PRISMARA_RENDERING_MAP.md`.
- It does not introduce SSR, a different framework, or a different database.

## Phase VII — Resonance Engine (implemented)

Interpretive, human-curated (AI-assisted) relationships between canonical entities, stored
independently from editorial content and the Semantic Knowledge Graph. See
`vault/wiki/PHASE_VII_RESONANCE_ENGINE.md` for the full architecture, schema, and curation
workflow.

## Phase VIII — Intelligence Layer

Renamed from "Phase VIII: AI Integration" to make explicit that AI is one of several
intelligent consumers of Prismara's knowledge — alongside human curators, the Resonance
Engine's curation workflow, search, and future analytics — not the platform's defining
feature. Scope: AI-assisted resonance suggestion drafting, pattern summarization across the
Knowledge Graph, and optional AI-assisted discovery tooling, all subject to the same
human-final-authority principle established in Phase VII.

## Phase XVII — Living Knowledge Engine

Reframes Prismara's evolution around knowledge growth rather than rendering/SEO mechanics alone,
without altering the frozen architecture (`ARCHITECTURE_OVERVIEW.md`). Every existing entity
(Philosophy facets, Music tracks, Resonance links, People) is treated as a canonical **Knowledge
Object** under a common schema; the Semantic Knowledge Graph's relationship vocabulary is mapped
to nine plain-language relationship categories (related concepts, inspirations, influences,
questions, contradictions, supporting works, musical interpretations, historical context, future
research directions); navigation is reframed around six exploratory modes (Explore, Discover,
Listen, Reflect, Connect, Contribute) layered on existing routes; a Community Contribution
framework and an AI Knowledge Discovery workflow are defined, both terminating in the same
Editor-reviewed `pending-review` checkpoint already proven by the Resonance Engine; and a set of
non-engagement, depth-oriented Knowledge Growth Metrics is defined. See:

- `KNOWLEDGE_OBJECT_SCHEMA.md` — canonical object model and 11 supported types
- `KNOWLEDGE_RELATIONSHIPS.md` — relationship categories mapped to the controlled vocabulary
- `KNOWLEDGE_EXPERIENCES.md` — exploratory navigation modes
- `COMMUNITY_CONTRIBUTION_FRAMEWORK.md` — community submission and review pathway
- `AI_KNOWLEDGE_DISCOVERY.md` — AI-assisted discovery workflow and human checkpoint
- `LIVING_KNOWLEDGE_IMPLEMENTATION.md` — staged, non-architectural implementation roadmap
- `KNOWLEDGE_GROWTH_METRICS.md` — what is measured and why

This phase is documentation and modeling convention only; implementation proceeds in the staged
order defined in `LIVING_KNOWLEDGE_IMPLEMENTATION.md`, each stage remaining an ordinary,
reversible, non-ADR contribution unless a stage explicitly says otherwise.

## Phase XVIII — The Wisdom Engine

Evolves Prismara's vision from knowledge preservation into intentional wisdom cultivation, without
altering the frozen architecture (`ARCHITECTURE_OVERVIEW.md`). The vision statement evolves to:
"Prismara is a Canonical Knowledge Platform that preserves knowledge, reveals relationships, and
cultivates wisdom through transparent collaboration between humans and AI"
(`vault/wiki/PRISMARA_MANIFESTO.md` §0, `WISDOM_ENGINE_VISION.md`). This phase introduces:

- **Knowledge Path** — a 12th Knowledge Object type (the Phase XVIII specification of the existing
  `Journey` type), an intentional, versioned, attributable, reviewable sequence of Knowledge
  Objects representing a meaningful intellectual journey (`KNOWLEDGE_PATHS.md`).
- **Question-Centered Exploration** — reframes entry navigation around "What are you trying to
  understand?" across six question types (philosophical, scientific, artistic, ethical, personal
  reflection, creative inspiration), additive to existing section navigation
  (`QUESTION_CENTERED_EXPLORATION.md`).
- **The Resonance Layer** — an aggregation/surfacing convention over the existing Semantic
  Knowledge Graph and Resonance Engine, revealing frequently explored journeys, unexpected
  conceptual bridges, recurring interdisciplinary themes, and emerging questions, never
  automatically altering canonical knowledge (`RESONANCE_LAYER.md`).
- **AI as a Guide** — redefines AI's role away from answer-generation toward revealing overlooked
  relationships, proposing alternative viewpoints, identifying contradictions, suggesting
  unexplored paths, generating candidate learning journeys, and encouraging reflection, all
  terminating at the existing human-review checkpoint (`AI_AS_GUIDE.md`).
- **Wisdom Metrics** — meaningful exploration depth, diversity of concepts encountered,
  interdisciplinary connections discovered, unanswered questions surfaced, editor-approved
  Knowledge Paths, and community-curated resonances, explicitly rejecting engagement/popularity
  metrics and requiring privacy-preserving, aggregated, non-identifying analytics
  (`WISDOM_METRICS.md`).
- **Seven prototype experiences** — "What are you trying to understand?", Guided Knowledge
  Journeys, Explore Opposing Perspectives, Resonance Maps, Follow an Idea Across Music/Philosophy/
  Science, Questions Without Answers, and Unexpected Connections, all read-only presentation
  surfaces over existing mechanisms (`WISDOM_PROTOTYPE_EXPERIENCES.md`).

Implementation proceeds in the staged, risk-ordered sequence defined in
`WISDOM_IMPLEMENTATION_ROADMAP.md` (Stages A–G), each an ordinary, reversible, non-ADR contribution
except Stage F (AI-as-Guide activation), which is opt-in and gated on explicitly enabling the
platform's Integrated AI capability. See `WISDOM_ENGINE_VERIFICATION.md` for full deliverable and
success-criteria verification.

## Phase XIX — Foundation Freeze & Transition (implementation focus)

Phases I–XVIII are frozen as the **Version 1 Foundation** (suggested tag `v1.0-foundation`),
summarized in `FOUNDATION.md`. Architectural definition is complete; no blocking architectural
issues remain (`PHASE_XIX_COMPLETION_REPORT.md`). From this point, the roadmap's center of gravity
**shifts from architecture to implementation and visitor experience.** Future work is ordinary,
non-ADR contribution within the frozen architecture, prioritized as:

1. **Visitor experience & usability** — refine the six exploratory modes and question-first entry.
2. **Accessibility** — audit and strengthen keyboard, semantic, reduced-motion, and contrast coverage.
3. **Performance** — Web Vitals (LCP first), pre-render coverage, asset optimization.
4. **Knowledge exploration** — implement Knowledge Paths and Resonance Layer views (Wisdom Stages B–E).
5. **Music integration** — deepen the Music Library as a knowledge surface ("Listen" mode).
6. **Contributor workflows** — build out the Contribute entry point and community-submission review.
7. **Maintainability** — optional structural clarity improvements per `REPOSITORY_STABILIZATION_REPORT.md`.

Any change to a frozen item still requires an ADR (`ARCHITECTURE_OVERVIEW.md`); the expectation is
that implementation work will rarely need one.

## Recommended sequencing rationale

Stages are ordered by risk and by dependency: Stage 1 is pure metadata hygiene (no rendering change); Stage 2 extends the pre-render pipeline's existing pattern to more content; Stage 3 is the first place new *data* (Music Library) enters the static path, so it comes after the pattern is proven on purely editorial pages; Stage 4 (hydration) is deferred until last among the "safe" stages because it's the only one with a real regression class (hydration mismatch, interrupted playback); Stage 5 and 6 are explicitly out of scope for near-term work and recorded here only as direction.
