# PRISMARA — PHASE V: Semantic Knowledge Graph

**Status:** Implemented (build-time generator + optional runtime reader). Canonical Editorial Layer, Operational Data Architecture, React Presentation Layer, PocketBase Operational Layer, Rendering Pipeline, SEO Architecture, and Deployment Architecture are all unchanged.

## 1. Architecture

The graph is a **derived, deterministic view** over `apps/web/src/content/editorialContent.js` — never a second source of truth. It is computed once, at build time, by `apps/web/scripts/generate-graph.mjs`, chained into the existing `postbuild` script (after `prerender.mjs`, before nothing else). It writes static files into `dist/apps/web/graph/`. No browser code constructs or infers graph edges; a React hook (`useSemanticGraph.js`) may optionally *read* the pre-computed static JSON for future "Related Pages" UI, and silently no-ops if the files are absent (dev mode, or a build that skipped `postbuild`).

## 2. Node Taxonomy

`SEMANTIC_NODE_TYPES` in `editorialSchema.js`: EditorialPage, PhilosophyConcept, MusicTrack, Project, Theme, Symbol, ScientificIdea, ArtisticMovement, HistoricalEvent, Person, Organization, Publication, Collection, Language, MediaObject. Every node carries: stable `id`, canonical `uri` (`https://prismara.quest/...#...`), `type`, multilingual `labels`, optional `aliases`/`references`, and `createdAt`/`updatedAt` timestamps. Currently populated types: EditorialPage (11), Person (1), Organization (1), Theme (derived from `themes[]`), PhilosophyConcept (derived from `concepts[]`, currently the Philosophy page's 13 Facets), Publication (derived from optional `citations[]`). The remaining taxonomy entries (MusicTrack, Project, ScientificIdea, ArtisticMovement, HistoricalEvent, Symbol, Collection, Language, MediaObject) are wired into the vocabulary and generator-ready but have no canonical source data yet — adding them later is additive (declare the field on a content object, or extend the generator to also read `unified_music_library`), not a rewrite.

## 3. Relationship Taxonomy

`RELATIONSHIP_TYPES` in `editorialSchema.js`: REFERENCES, RELATES_TO, EXPANDS, PART_OF, BELONGS_TO, INSPIRES, INFLUENCES, CREATED_BY, WRITTEN_BY, CONNECTS_TO, DERIVED_FROM, PRECEDES, SUCCEEDS, MENTIONS, SUPPORTS, CONTRADICTS, ILLUSTRATES, CITES, SHARES_THEME_WITH. Currently emitted by the generator: WRITTEN_BY (page→Person), BELONGS_TO (page→Organization), RELATES_TO (page→page, from `relatedContent`/`relatedPages`), MENTIONS (page→Theme), ILLUSTRATES (page→PhilosophyConcept), CITES (page→Publication), SHARES_THEME_WITH (page↔page, derived from shared `themes[]`). **`RESONATES_WITH` is intentionally absent** — reserved for a future Phase VI "Resonance Engine" kept structurally separate from this factual graph, per explicit instruction.

## 4. Canonical Schema Extension

`editorialSchema.js` gained optional fields only: `semanticType`, `concepts`, `themes`, `relatedPages`, `relatedTracks`, `relatedProjects`, `references`, `citations`, `timeline`, `aliases`. All existing editorial objects continue to work unchanged; `home`, `philosophy`, `about`, `our-mission`, `culture`, `arts`, `science` were given `semanticType`/`themes` (and Philosophy additionally `concepts`/`aliases`) as the first real data driving the graph — no existing field was renamed, removed, or restructured.

## 5. Graph Generation Pipeline

`apps/web/scripts/generate-graph.mjs` (pure Node ESM, no React/JSX/PocketBase, no network calls) reads `editorialContent.js` + `editorialSchema.js` directly, builds an in-memory node/relationship set, sorts everything by `id` for determinism, and writes: `graph.json`, `graph.ndjson`, `graph.csv`, `graph.jsonld`, `entities.json` (canonical entity index), `relationships.json` (grouped by type), `sitemap-relationships.json` (page path → related page paths). A failure in this script never fails the build (`process.exit(0)` on error) — satisfies "progressive enhancement, never a rendering dependency."

## 6. Export Strategy

Five interoperable formats cover distinct consumers: `graph.json`/`graph.ndjson` for programmatic/graph-DB ingestion, `graph.csv` for spreadsheet/BI tools, `graph.jsonld` for search engines/AI crawlers (Schema.org vocabulary + SKOS for concepts/themes + Dublin Core terms for provenance), and the two index files for fast lookups without parsing the full graph.

## 7. AI & Standards Compatibility Assessment

- **JSON-LD + Schema.org:** reused directly — EditorialPage→`WebPage`, Person→`Person`, Organization→`Organization`, Theme/PhilosophyConcept→`skos:Concept`, Publication/Project→`CreativeWork`. Keeps the graph consistent with the existing `structuredData.js` JSON-LD already shipped site-wide.
- **SKOS:** adopted for Theme/PhilosophyConcept/ScientificIdea/ArtisticMovement/Symbol nodes (`skos:prefLabel`, `skos:altLabel`, `skos:related` for `SHARES_THEME_WITH`) — the correct standard for controlled-vocabulary concepts, avoiding a bespoke ontology.
- **Dublin Core:** `dct:created`/`dct:modified`/`dct:relation`/`dct:references` used for provenance/relation predicates that don't have a clean Schema.org equivalent.
- **RDF-compatible mapping:** the JSON-LD output is valid RDF by construction (any JSON-LD is RDF); a dedicated Turtle/N-Triples export was evaluated and deliberately skipped — no current consumer needs it, and adding it later from `graph.jsonld` is a one-function addition, not an architecture change.
- **Stable canonical URIs:** every node's `uri` is `https://prismara.quest/...`, reusing the site's existing canonical-URL convention from `structuredData.js`/`SEOHead.jsx` rather than inventing a parallel identifier scheme.

## 8. Knowledge Navigation Design

`useRelatedPages(path)` (in `useSemanticGraph.js`) reads `sitemap-relationships.json` client-side and returns related page paths for a given route — the seed for a future "Related Pages"/"Related Concepts" UI. It is not wired into any page yet (zero visual change, per the preservation requirement); enabling it later is additive: import the hook, render its result. Timeline Navigation, Concept Evolution, Cross-disciplinary Discovery, Semantic Search, and Idea Maps are all directly answerable from `graph.json`'s existing node/relationship shape (e.g. Concept Evolution = PhilosophyConcept nodes + `timeline[]` once populated; Cross-disciplinary Discovery = `SHARES_THEME_WITH` traversal) without any schema change — future work, not implemented now.

## 9. Performance Assessment

100% build-time: the generator runs once per production build (`npm run build` → `postbuild`), writes static files, and adds no runtime cost. The optional client hook performs exactly one cached `fetch` per session (module-level memoized promise) and only if a component calls it — today, nothing does, so runtime overhead is exactly zero. No PocketBase, network, or inference calls exist anywhere in the generator.

## 10. Implementation Summary

**Added:**
- `apps/web/scripts/generate-graph.mjs` — build-time graph generator (writes to `dist/apps/web/graph/*`, not committed to source)
- `apps/web/src/hooks/useSemanticGraph.js` — optional, unused-by-default runtime reader for future navigation UI

**Modified:**
- `apps/web/src/content/editorialSchema.js` — added `SEMANTIC_NODE_TYPES`, `RELATIONSHIP_TYPES`, and optional-field JSDoc (no breaking change)
- `apps/web/src/content/editorialContent.js` — added optional `semanticType`/`themes`/`concepts`/`aliases` to 7 objects; changed the internal `editorialSchema.js` import to a relative path (needed so the plain-Node build script can import canonical content without a bundler/alias resolver — behaviorally identical under Vite)
- `apps/web/package.json` — `postbuild` now runs `prerender.mjs && generate-graph.mjs`

**Not changed:** all routes, URLs, visual design, editorial copy, translations, Music Library, Audio Player, Donation System, PocketBase collections/migrations/hooks, Express API, SEO metadata, existing pre-rendering pipeline behavior.
