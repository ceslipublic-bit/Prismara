# PRISMARA — FOUNDATION

**Version 1 Foundation (Phase XIX — frozen).** This is the single, concise entry point to
Prismara. Read it first — it should take 15–20 minutes and give you a complete working
understanding of the platform's philosophy, architecture, governance, and vision. It
**summarizes** Phases I–XVIII; it does not replace their detailed documents, which remain
authoritative where deeper detail is needed.

Suggested tag for this frozen foundation: **`v1.0-foundation`**.

---

## 1. Why Prismara Exists

Prismara is a Canonical Knowledge Platform built to **preserve knowledge, reveal relationships,
and cultivate wisdom** through transparent collaboration between humans and AI. It is not
optimized for attention, novelty, or profit — it is optimized for continuity, clarity, and truth.
Its purpose is to still be worth trusting a long time from now.

Deeper reading: `vault/wiki/PRISMARA_MANIFESTO.md` (the constitution).

## 2. What It Preserves — Knowledge, Relationships, Wisdom

A three-stage progression, each building on the last:

- **Knowledge** — canonical, sourced, coherent, long-term editorial content (Philosophy, Culture,
  Arts, Science, Music). Stored in the version-controlled Canonical Editorial Layer.
- **Relationships** — meaningful connections across disciplines, surfaced by the deterministic
  Semantic Knowledge Graph and the human-curated Resonance Engine.
- **Wisdom** — helping a visitor navigate those connections to understand more deeply: Knowledge
  Paths, Question-Centered Exploration, and AI acting as a guide rather than an answer machine.

Deeper reading: `WISDOM_ENGINE_VISION.md`, `KNOWLEDGE_OBJECT_SCHEMA.md`, `KNOWLEDGE_RELATIONSHIPS.md`.

## 3. How It's Governed — Constitutional Framework

`PRISMARA_MANIFESTO.md` is the constitution. Every other governance document implements it and may
never contradict it:

```
PRISMARA_MANIFESTO.md  (Constitution)
  ├── AI_MANIFESTO.md            — AI principles
  ├── HUMAN_CONTRIBUTING.md      — human contributor guidelines
  ├── AI_CONTRIBUTING.md         — AI contribution guidelines
  ├── ARCHITECTURE_PRINCIPLES.md — system design principles
  ├── SEMANTIC_PRINCIPLES.md     — knowledge-representation rules
  ├── EDITORIAL_PRINCIPLES.md    — content standards
  └── DECISION_PROCESS.md        — decision-making framework
```

Roles (Owner, Administrator, Editor, Contributor, Viewer) run entirely on PocketBase auth — no
hardcoded accounts, no embedded credentials (`vault/wiki/ADMINISTRATION_MODEL.md`).

## 4. How It's Built — Architectural Layers

Data flows strictly **downward**; no layer writes back up:

```
Editorial Content → Semantic Knowledge Graph → Knowledge Services → Knowledge Experiences → Presentation
                         (Resonance Engine: interpretive, optional, human-reviewed)

Persistence (PocketBase) ←→ API (Express) ←→ Presentation (React)
```

- **Frontend:** React + Vite + Tailwind + shadcn/ui (SPA, route code-splitting, build-time
  pre-rendering for editorial routes + JSON-LD/hreflang SEO).
- **Data:** PocketBase (SQLite), consumed directly from the browser; schema only via
  `apps/pocketbase/pb_migrations/*.js`.
- **API:** Express (Node ESM) for third-party integrations and secrets.
- **Canonical content:** `apps/web/src/content/editorialContent.js` — single source of truth.
- **Graph & services:** deterministic, build-time generated; never hand-edited.

Deeper reading: `ARCHITECTURE_OVERVIEW.md` (frozen Version 1.0 layer table + ADR process).

## 5. How It Evolves — Stewardship Model

- Maintainers are **stewards, not owners** of canonical knowledge; they preserve intent, migrate
  rather than abandon, and explain every deviation.
- Ordinary work (new pages, components, content, PocketBase collections that fit the existing
  Operational Data shape, fixes, styling) needs **no ADR**.
- Changing a **frozen** item requires an **Architecture Decision Record** under
  `vault/wiki/adr/NNNN-title.md`, human-approved.
- Growth flows through defined workflows (`KNOWLEDGE_WORKFLOW.md`) and always ends at a
  human-reviewed, attributed checkpoint.

Deeper reading: `ARCHITECTURE_OVERVIEW.md`, `WELCOME.md`, `FIRST_CONTRIBUTION.md`.

## 6. How It Serves Visitors — Wisdom Cultivation

The visitor experience is framed around six exploratory modes — **Explore, Discover, Listen,
Reflect, Connect, Contribute** — entered through a question-first prompt ("What are you trying to
understand?"). Visitors follow Knowledge Paths, encounter surfaced resonances, and are invited to
sit with open questions rather than pushed toward false closure. Every experience degrades
gracefully: canonical content always renders even if graph/resonance layers are unavailable.

Deeper reading: `KNOWLEDGE_EXPERIENCES.md`, `QUESTION_CENTERED_EXPLORATION.md`,
`WISDOM_PROTOTYPE_EXPERIENCES.md`.

## 7. How Humans and AI Collaborate

AI **assists**; it never holds final authority. It may analyze, draft, propose relationships,
summarize, suggest paths, and generate code within layer boundaries — but every output terminates
at a human checkpoint (`pending-review` → Editor approval) before it has any production effect. AI
never approves, merges, deploys, publishes canonical content, alters governance, or handles
credentials.

Deeper reading: `AI_COLLABORATION_PROTOCOL.md`, `AI_AS_GUIDE.md`, `vault/wiki/AI_MANIFESTO.md`.

## 8. What Never Changes — Frozen Principles

1. Truth before persuasion.
2. Humans hold final authority over canonical knowledge and governance.
3. Canonical knowledge is immutable at the level of established truth — expanded and corrected
   transparently, never silently altered or erased.
4. One source of truth — every representation derives from canonical content.
5. No engagement-first design.
6. Transparency over opacity.
7. Technology is disposable; knowledge is not.
8. Attribution is sacred.

Plus the frozen Version 1.0 architecture: the layer model, downward data flow, repository
structure, governance hierarchy, and the semantic/editorial principles. These change only through
the ADR process.

---

## Where to Go Next

| You want to… | Read |
|---|---|
| Understand the "why" | `vault/wiki/PRISMARA_MANIFESTO.md` |
| See the full architecture | `ARCHITECTURE_OVERVIEW.md`, `REPOSITORY_STRUCTURE.md` |
| Make your first change | `WELCOME.md` → `FIRST_CONTRIBUTION.md` |
| Understand the knowledge model | `KNOWLEDGE_OBJECT_SCHEMA.md`, `KNOWLEDGE_RELATIONSHIPS.md` |
| Understand the wisdom layer | `WISDOM_ENGINE_VISION.md` |
| Understand governance | `vault/wiki/GOVERNANCE_INDEX.md` |
| Operate the platform | `OPERATIONS.md`, `MAINTENANCE_SCHEDULE.md` |

This document is the primary architectural reference. When in doubt, start here, then follow the
links.
