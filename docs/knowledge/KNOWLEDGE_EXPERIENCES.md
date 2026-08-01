# PRISMARA — Knowledge Experiences

**Phase XVII — Living Knowledge Engine.** Documentation-only. Describes exploratory,
non-hierarchical navigation modes built on the existing Knowledge Experiences already implemented
(Related Concepts, Knowledge Journeys, Dynamic Context Panels, Knowledge Discovery, Graph
Exploration) and the existing route surface. No new routes are required for this phase; this
document reframes and extends navigation *language and entry points*, not the architecture.

## Principle

Phase XVII asks for exploratory experiences — Explore, Discover, Listen, Reflect, Connect,
Contribute — rather than a strict hierarchical menu. Prismara already has the underlying
mechanisms (Knowledge Services Layer, Semantic Knowledge Graph, Resonance Engine, Audio Player,
Donation/Community surfaces); this document maps the six experience verbs onto them.

## The Six Experience Modes

| Mode | Purpose | Existing mechanism it draws on |
|---|---|---|
| **Explore** | Wander the graph associatively rather than by menu | `GraphExplorerPage.jsx` (`/knowledge-graph`), Related Concepts panels |
| **Discover** | Surface unexpected but relevant Knowledge Objects | Knowledge Discovery mechanisms already integrated into `PhilosophyPage`/`HomePage`; Dynamic Context Panels |
| **Listen** | Audio-first entry into knowledge (Music Library as a knowledge surface, not just a catalog) | `AudioPlayerContext`, Music Library, `MusicRecording`/`MusicAlbum` JSON-LD, Musical Interpretation relationships (`KNOWLEDGE_RELATIONSHIPS.md`) |
| **Reflect** | Slow, single-object contemplative reading | Philosophy facet pages' existing `philosophy-settling` entry animation and reduced-motion-respecting pacing |
| **Connect** | Human-curated interpretive links between objects | Resonance Engine, `ResonanceThread` component, `/admin/resonance` curation |
| **Contribute** | Community members add questions, resonances, references, interpretations | New Community Contribution surface, see `COMMUNITY_CONTRIBUTION_FRAMEWORK.md` |

## Entry Points (No New Routes Required)

Each mode is reachable from existing surfaces rather than a new top-level information
architecture:

- **Explore / Discover** — via Related Concepts and Dynamic Context Panels already present on
  Philosophy and Home; via `/knowledge-graph` for a fuller visual traversal.
- **Listen** — via the Music Library and the persistent `PlayerRoot`, already global across the
  app shell (`App.jsx`), reframed in copy/labeling as a knowledge entry point, not only a catalog.
  Facets that reference `MUSICAL_RESONANCE` relationships (`KNOWLEDGE_RELATIONSHIPS.md`) surface a
  "Listen" affordance inline.
- **Reflect** — the Philosophy page's existing 13-facet, single-column reading experience is
  already the "Reflect" mode; no restructuring needed.
- **Connect** — `ResonanceThread`, already lazy-loaded on `PhilosophyPage`, plus the admin
  curation workflow at `/admin/resonance` for Editors.
- **Contribute** — a new, clearly-labeled entry point (e.g. a "Contribute" link surfaced from
  Philosophy/Music/Resonance views) leading to the Community Contribution surface
  (`COMMUNITY_CONTRIBUTION_FRAMEWORK.md`). Implementing this UI is a normal, non-architectural
  feature addition when scheduled — this document specifies its place in the experience model,
  not its pixel-level design.

## Navigation Language, Not Structure Change

The existing top-level navigation (Philosophy, Culture, Arts, Science, Music Library, Community,
Support, About) remains the wayfinding backbone — Phase XVII does not remove or flatten it. What
changes is that *within* each section, the experience is framed around the six verbs above (e.g.
a Philosophy facet page surfaces "Explore related concepts," "Connect a resonance," "Listen to a
musical interpretation" rather than only "Next facet" pagination). This is additive framing on
top of the frozen architecture, consistent with `ARCHITECTURE_OVERVIEW.md`'s "new pages/components
within existing layers do not need an ADR."

## Progressive Enhancement

Every Knowledge Experience mode must degrade gracefully per `SEMANTIC_PRINCIPLES.md` §9: if the
graph, a resonance thread, or a community contribution is unavailable, the underlying canonical
content (a Philosophy facet, a Music track) still renders and functions fully. Exploratory
navigation is additive, never a blocking dependency for reading, listening, or donating.

## Accessibility and Motion

All Knowledge Experience UI continues to respect `prefers-reduced-motion` (already implemented for
Philosophy's entry animations) and semantic heading hierarchy, consistent with existing
accessibility practice on the site.

## What This Document Does Not Do

- It does not add new routes, remove existing routes, or rename existing nav items.
- It does not specify final visual design for a "Contribute" entry point — that is ordinary,
  non-architectural implementation work when scheduled.
- It does not change the Audio Player's global mount boundary (`App.jsx`) or interrupt playback
  continuity across route changes.
