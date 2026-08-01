# PRISMARA — Question-Centered Exploration

**Phase XVIII — The Wisdom Engine.** Documentation-only. Reframes the entry point to Prismara's
existing Knowledge Experiences (`KNOWLEDGE_EXPERIENCES.md`, Phase XVII) around a question-first
prompt rather than a content-first menu. No new routes are required; this is a navigation-language
and entry-point convention, exactly as Phase XVII's six experience verbs were.

## The Reframing

| Before (content-first) | After (question-first) |
|---|---|
| "What do you want to read?" | **"What are you trying to understand?"** |
| Browse by section (Philosophy, Culture, Arts, Science, Music) | Start from a genuine question; sections become *where the answer's threads live*, not the entry point |
| Navigation as a table of contents | Navigation as a conversation starter |

This does not remove the existing top-level navigation (Philosophy, Culture, Arts, Science, Music
Library, Community, Support, About) — per `KNOWLEDGE_EXPERIENCES.md`, that backbone remains intact.
Question-Centered Exploration is an additional, prioritized *first* entry point layered above it,
most naturally surfaced on `HomePage` and as an always-available prompt (e.g. a persistent
"Ask a question" affordance), not a replacement for section browsing.

## Supported Entry Points

The opening prompt accepts (or offers as quick-start categories) six kinds of question:

| Entry point | Example prompt | Primary Knowledge Object types it surfaces |
|---|---|---|
| **Philosophical questions** | "What does it mean to truly listen?" | Philosophy, Concept, Question |
| **Scientific questions** | "How does resonance work physically, and what does it share with musical resonance?" | Concept, Essay, Music (via `ILLUSTRATES`/`MUSICAL_RESONANCE`) |
| **Artistic questions** | "Why does silence feel different in music than in speech?" | Music, Symbol, Concept |
| **Ethical questions** | "What do we owe to ideas we did not originate?" | Philosophy, Concept, Question |
| **Personal reflection** | "Why do I keep returning to the same piece of music?" | Music, Philosophy (Reflect mode), Resonance Layer |
| **Creative inspiration** | "What has inspired other creators facing the same question?" | Project, Media, Person, Inspirations relationships |

These six map directly onto or extend the six Phase XVII experience verbs (Explore, Discover,
Listen, Reflect, Connect, Contribute) — they are the *questions a visitor asks*, where the verbs
were *the modes Prismara offers in response*.

## How a Question Resolves (Mechanism, No New Layer)

1. A visitor states or selects a question (free text or a quick-start category).
2. The existing Knowledge Services Layer's Search Foundation and Entity Resolver
   (`apps/web/src/knowledge/services/*`) match the question against canonical `Question`-type
   objects, tags, and graph nodes — read-only, deterministic where possible.
3. If a matching canonical `Question` object exists, its `relationships` (per
   `KNOWLEDGE_RELATIONSHIPS.md`) surface directly.
4. If no exact match exists, the question is treated as **open** — it is offered back to the
   visitor as a candidate `Question`-type community contribution
   (`COMMUNITY_CONTRIBUTION_FRAMEWORK.md`) rather than forcing a false match, and the response
   instead offers the closest related Knowledge Objects with an explicit "closest related, not an
   exact answer" framing — never invented certainty (`PRISMARA_MANIFESTO.md` §4.1).
5. From there, the visitor may follow a Knowledge Path (`KNOWLEDGE_PATHS.md`) that starts from or
   passes through that question, or explore relationships directly via `/knowledge-graph`.

## Why Question-First, Not Content-First

Consistent with `EDITORIAL_PRINCIPLES.md` §9 ("Knowledge over engagement") and the Phase XVIII
vision (`WISDOM_ENGINE_VISION.md`): a content menu optimizes for *what exists*; a question prompt
optimizes for *what a person is actually trying to understand*, which is the entire premise of
wisdom cultivation over content preservation. It also naturally surfaces **unanswered questions**
(`WISDOM_METRICS.md`) as a first-class, valuable outcome — not a dead end.

## Progressive Enhancement and Accessibility

- If the question-matching mechanism is unavailable, section-based navigation (Philosophy,
  Culture, Arts, Science, Music Library) remains fully functional — question-first is additive,
  never blocking, per `KNOWLEDGE_EXPERIENCES.md` §"Progressive Enhancement".
- All motion/animation on the entry prompt respects `prefers-reduced-motion`, consistent with
  existing Philosophy page practice.
- No personal identity is required to ask a question (`PRIVACY_BY_DESIGN`, see
  `WISDOM_ENGINE_VISION.md` and the Privacy by Design principle carried into
  `WISDOM_METRICS.md`).

## What This Document Does Not Do

- It does not remove or rename existing top-level navigation.
- It does not introduce a new routing scheme — the entry prompt is a UI/UX convention on existing
  routes (most naturally `HomePage`), implemented as ordinary, non-architectural work when
  scheduled (`WISDOM_IMPLEMENTATION_ROADMAP.md`).
- It does not claim to answer every question with certainty — an unmatched question is surfaced
  transparently as open, never papered over with a fabricated answer.
