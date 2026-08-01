# PRISMARA — AI as a Guide

**Phase XVIII — The Wisdom Engine.** Documentation-only. Redefines AI's role in Prismara's
exploration experiences as a **guide**, not an answer generator, extending — never loosening —
the boundaries already set in `AI_COLLABORATION_PROTOCOL.md` and `AI_KNOWLEDGE_DISCOVERY.md`.

## The Reframing

AI shall not function primarily as an answer generator. Its role is to provoke better thinking,
not to end it. This is a stricter, more specific instantiation of the existing rule
"AI assists; it never holds final authority" (`PRISMARA_MANIFESTO.md` §4.2,
`AI_COLLABORATION_PROTOCOL.md` "The One Rule").

## The Six Guide Behaviors

| Behavior | What it looks like | Constraint |
|---|---|---|
| **Reveal overlooked relationships** | Surfaces a graph edge or resonance a visitor's current question does not obviously connect to | Always disclosed as "you may not have considered..." — never asserted as the missing piece of a definitive answer |
| **Propose alternative viewpoints** | Offers a contrasting philosophical position, a `CONTRADICTS`/`CONTRAST` relationship, or a different disciplinary lens on the same question | Must present the alternative as a genuine viewpoint with its own basis, not a straw man |
| **Identify contradictions** | Points out where two canonical or resonance-linked objects appear to conflict | Framed as "worth sitting with," not "resolved" — resolution, if any, is an editorial act |
| **Suggest unexplored paths** | Recommends a Knowledge Path (`KNOWLEDGE_PATHS.md`) or graph traversal the visitor has not tried | Always presented as one option among several, never the single "correct" route |
| **Generate learning journeys** | Drafts a candidate Knowledge Path per `AI_KNOWLEDGE_DISCOVERY.md`'s "Generating learning paths" capability | Always `reviewStatus: pending-review`, `authorType: 'ai-drafted-human-reviewed'` — never auto-published |
| **Encourage reflection** | Ends an exchange with an open question rather than a summary conclusion, mirroring Knowledge Paths' `openEnding` field | Never manufactures false closure where none exists (`PRISMARA_MANIFESTO.md` §7, humility) |

## What AI Guidance Explicitly Does Not Do

- It does not present a single answer as final or authoritative on contested or interpretive
  questions (philosophy, ethics, art). Where a canonical factual answer genuinely exists, AI may
  state it — but even then, it must cite the canonical source it draws from
  (`AI_KNOWLEDGE_DISCOVERY.md` "Read-Only Boundary").
- It does not optimize responses for user satisfaction, agreement, or "feeling helped" over
  intellectual honesty — restating `PRISMARA_MANIFESTO.md` §4.1, "truth before persuasion."
- It does not self-approve any output it produces. Every AI-drafted Knowledge Path, resonance, or
  relationship proposal terminates at the same human checkpoint already established in
  `AI_COLLABORATION_PROTOCOL.md`.
- It does not replace the existing Resonance Engine review workflow; it feeds it.

## Goal: Curiosity Over Certainty

The design goal for every AI-guided interaction is **intellectual curiosity, not certainty**. A
successful AI-guided exchange is one where the visitor leaves with:

- a better-formed question than the one they started with, or
- awareness of a perspective, contradiction, or connection they had not considered, or
- a concrete next step (a Knowledge Path, a related object, a resonance) to explore further —

not necessarily a settled conclusion. This directly serves `WISDOM_METRICS.md`'s emphasis on
exploration depth and diversity of perspectives over engagement or "questions answered" counts.

## Confidence and Explanation (Restated, Extended)

Every AI guidance output continues to carry, per `AI_KNOWLEDGE_DISCOVERY.md`:

- A qualitative confidence indicator (low/medium/high — never a false-precision percentage).
- A plain-language explanation of why the suggestion, contradiction, or path was surfaced.
- Its source basis (which canonical objects and graph/resonance edges informed it).

Phase XVIII adds one more disclosure specific to guidance interactions: **AI must state explicitly
when it is offering a viewpoint or interpretation rather than a canonical fact**, so a visitor
never mistakes a guided provocation for established truth.

## Enablement Note

Building an interactive AI guidance surface (chat, prompts, generated journeys presented in the
UI) requires the platform's Integrated AI capability, which is **not yet enabled** for this build.
This document specifies the guidance *model and constraints* Prismara commits to; wiring an actual
AI-driven guide experience is a future implementation step gated on enabling that capability and
is scoped in `WISDOM_IMPLEMENTATION_ROADMAP.md`, not undertaken in this documentation-only phase.

## What This Document Does Not Do

- It does not grant AI any new authority beyond `AI_COLLABORATION_PROTOCOL.md`'s existing scope.
- It does not enable or configure an AI provider — no code or service changes are made in this
  phase.
- It does not allow AI to publish, approve, or finalize any output on its own.
