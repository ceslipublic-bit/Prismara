# PRISMARA — The Wisdom Engine: Vision

**Phase XVIII.** Documentation-only. Establishes the vision for Prismara's evolution from a
knowledge-preservation platform into a wisdom-cultivation platform, without redesigning the
frozen architecture (`ARCHITECTURE_OVERVIEW.md`, Version 1.0).

## Evolved Vision Statement

> **Prismara is a Canonical Knowledge Platform that preserves knowledge, reveals relationships,
> and cultivates wisdom through transparent collaboration between humans and AI.**

This supersedes no prior statement of purpose in `PRISMARA_MANIFESTO.md` §1–3 — it extends it by
naming a third stage that was always implicit in why the Semantic Knowledge Graph and Resonance
Engine exist, and makes it explicit and intentional.

## The Progression

| Stage | What it means | Where it already lives |
|---|---|---|
| **Knowledge** | Preserving trustworthy ideas and creative works, canonical and durable | Canonical Editorial Layer, `editorialContent.js`, `EDITORIAL_PRINCIPLES.md` |
| **Relationships** | Making meaningful connections across disciplines, music, philosophy, and questions | Semantic Knowledge Graph, Resonance Engine, `KNOWLEDGE_RELATIONSHIPS.md` |
| **Wisdom** | Helping people navigate those connections to develop deeper understanding | New in Phase XVIII: Knowledge Paths, Question-Centered Exploration, the Resonance Layer, AI-as-Guide (this document and its companions) |

Wisdom is not a fourth data layer bolted onto the architecture. It is the **purpose** the first
two stages were always building toward, now named and designed for directly.

## What "Wisdom Cultivation" Means Operationally

Wisdom cultivation means Prismara helps a visitor:

1. Start from a genuine question rather than a content menu (`QUESTION_CENTERED_EXPLORATION.md`).
2. Move through a deliberate, meaningful sequence of Knowledge Objects — a Knowledge Path
   (`KNOWLEDGE_PATHS.md`) — rather than a single isolated page.
3. Encounter validated, surfaced relationships (the Resonance Layer, `RESONANCE_LAYER.md`)
   between objects that would otherwise remain unconnected.
4. Be guided, not answered outright, by AI whose job is to provoke curiosity and reveal
   perspective rather than assert certainty (`AI_AS_GUIDE.md`).
5. Leave having encountered more nuance, more perspectives, and — often — a better question than
   the one they arrived with, rather than a single "final answer."

## What Does Not Change

- The frozen architecture (`ARCHITECTURE_OVERVIEW.md` Version 1.0) is unchanged. Knowledge Paths,
  the Resonance Layer, and AI-as-Guide are new *conventions and optional surfaces* within the
  existing Semantic Knowledge Graph, Resonance Engine, and Knowledge Services Layer rows of the
  architecture table — not new layers.
- Canonical knowledge remains immutable at the level of established truth
  (`PRISMARA_MANIFESTO.md` §4.3). Wisdom cultivation never edits, reinterprets, or overrides
  canonical content; it sequences and contextualizes it.
- Human authority remains final (`PRISMARA_MANIFESTO.md` §4.2). No Knowledge Path, resonance, or
  AI-generated journey is canonical until an Editor accepts it.
- No engagement-first design (`PRISMARA_MANIFESTO.md` §4.5). Wisdom metrics
  (`WISDOM_METRICS.md`) explicitly reject popularity and engagement as success signals.

## Relationship to Phase XVII

Phase XVII ("Living Knowledge Engine") established Knowledge Objects, the nine relationship
categories, and the six exploratory experience verbs (Explore, Discover, Listen, Reflect,
Connect, Contribute). Phase XVIII builds directly on that foundation:

- **Knowledge Path** (new, Phase XVIII) is the 12th Knowledge Object type, extending the 11
  already defined in `KNOWLEDGE_OBJECT_SCHEMA.md`.
- The **Resonance Layer** (Phase XVIII) is a naming and aggregation convention over the existing
  Resonance Engine (Phase VII) and Semantic Knowledge Graph (Phase V) — it does not replace either.
- **Question-Centered Exploration** reframes the entry point to the six Phase XVII experience
  verbs around a single first prompt: "What are you trying to understand?"

## Guiding Constraint

Every deliverable in Phase XVIII must preserve current functionality end-to-end (routing, Audio
Player, Music Library, Donation System, translations, SEO, the Resonance Engine's existing
curation workflow) and must be reversible. No deliverable requires a framework change, a new
database, or a new architectural layer.

## What This Document Does Not Do

- It does not launch new routes, UI, or PocketBase collections — see
  `WISDOM_IMPLEMENTATION_ROADMAP.md` for how this vision is staged into ordinary, non-architectural
  contributions when scheduled.
- It does not change any non-negotiable principle in `PRISMARA_MANIFESTO.md` §4 — it operates
  entirely within them.
- It does not assign AI any authority beyond what `AI_COLLABORATION_PROTOCOL.md` already grants.
