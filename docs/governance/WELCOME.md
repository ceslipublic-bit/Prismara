# Welcome to Prismara

Prismara is a repository-first Canonical Knowledge Platform: a self-contained, version-controlled
body of editorial content, a deterministic semantic knowledge graph derived from it, and the
presentation, community, and commerce layers that let people read, listen, explore, and support
that work. Its Git repository is the permanent source of truth — not any single hosting
environment, editor, or platform.

## What Prismara Is

- A **Canonical Editorial Layer** (`apps/web/src/content/editorialContent.js`) holding the
  platform's philosophy, culture, arts, science, and mission content as plain, framework-agnostic
  data.
- A **Semantic Knowledge Graph**, generated deterministically at build time from that content.
- A **Knowledge Services Layer** of stateless services that consume the graph (search,
  navigation, citations, timeline, taxonomy, localization, export, validation).
- A **Resonance Engine**, an optional, human-curated interpretive layer connecting ideas across
  the canon.
- A **Presentation Layer** (React + Vite), a **persistence layer** (PocketBase), and an **API
  layer** (Express) for third-party integrations such as payments.
- A **Governance Framework** (`vault/wiki/PRISMARA_MANIFESTO.md` and its seven implementing
  documents) establishing human authority over canonical knowledge and the role AI plays as an
  assisting, never owning, contributor.

## Why It Exists

Prismara exists to hold and share a body of philosophical, cultural, and musical work with
integrity across time — readable, explorable, and extensible, without depending on any single
company, tool, or maintainer to remain alive.

## Where to Start

1. Read `vault/wiki/PRISMARA_MANIFESTO.md` — the constitution.
2. Read `ARCHITECTURE_OVERVIEW.md` — how the system fits together.
3. Read `FIRST_CONTRIBUTION.md` — how to make your first change.
4. Read `CODE_OF_STEWARDSHIP.md` and `CODE_OF_CONDUCT.md` — how we work together.
5. Browse `REPOSITORY_STRUCTURE.md` — the complete file map.

## Architecture Version

Prismara's architecture is declared **Version 1.0** (frozen) as of Phase XV — see
`vault/wiki/ARCHITECTURE_DECISIONS.md` and `ARCHITECTURE_OVERVIEW.md` §"Version 1.0 Freeze" for
what that means and how future architectural change is proposed.

## Everyone Is Welcome

Human contributors of any background, and AI systems operating under the AI Collaboration
Workflow (`AI_WORKFLOW.md`), are welcome to propose changes. Human review and approval remain the
final authority over anything that reaches production. See `HUMAN_CONTRIBUTING.md` and
`AI_CONTRIBUTING.md` for role-specific guidance.
