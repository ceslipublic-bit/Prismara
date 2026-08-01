# PRISMARA — AI Knowledge Discovery Workflow

**Phase XVII — Living Knowledge Engine.** Documentation-only. Specifies how AI assists in growing
the Semantic Knowledge Graph and Resonance Engine, strictly within the boundaries already set by
`AI_MANIFESTO.md`, `AI_COLLABORATION_PROTOCOL.md`, and `SEMANTIC_PRINCIPLES.md` §6. AI's role does
not expand beyond "propose, never finalize."

## The Five AI Discovery Capabilities (Phase XVII)

| Capability | Mechanism | Output | Human checkpoint |
|---|---|---|---|
| Discovering relationships | Reads canonical content + existing `graph.json` via the read-only Knowledge Services Layer (`apps/web/src/knowledge/services/*`) | Candidate relationship (type from the controlled vocabulary, `KNOWLEDGE_RELATIONSHIPS.md`) | Lands as `resonances` record, `review_status: 'pending'`, `author_type: 'ai'` |
| Proposing connections | Same as above, phrased as a Resonance Engine suggestion with `explanation` | Draft resonance | Editor reviews at `/admin/resonance` |
| Summarizing collections | Reads a set of Knowledge Objects (e.g. all Philosophy facets tagged with a theme) via Knowledge Services | Draft summary text | Editor/Contributor reviews before it is attached to any canonical or public-facing surface |
| Generating learning paths | Composes an ordered sequence of existing Knowledge Object ids into a candidate `Journey` object (`KNOWLEDGE_OBJECT_SCHEMA.md`) | Draft `Journey`, `reviewStatus: pending-review` | Editor approves before the Journey appears in Knowledge Experiences |
| Suggesting related knowledge | Powers the existing "Related Concepts" / Dynamic Context Panel experience with AI-ranked candidates | Ranked candidate list, clearly labeled as suggested | No approval needed for *surfacing* algorithmic suggestions (this is search-like ranking, not asserting new fact) — but any suggestion that becomes a persisted relationship still requires Editor approval per the row above |

## Read-Only Boundary

AI discovery workflows consume exactly three inputs, all read-only:

1. Canonical Editorial Layer (`editorialContent.js`) — read, never write.
2. Generated Semantic Knowledge Graph artifacts (`graph.json`, `graph.jsonld`, etc.) — read, never
   hand-edit (`SEMANTIC_PRINCIPLES.md` §2).
3. Existing accepted Resonance Engine records — read, for context, never overwritten.

AI discovery never writes back into `editorialContent.js`, never edits `graph.json` by hand, and
never sets `review_status: 'approved'` on its own output.

## Confidence and Explanation

Every AI-proposed relationship or Journey carries:

- A **confidence indicator** (qualitative: low/medium/high, not a spurious precise percentage)
- An **explanation** in plain language of why the connection was surfaced
- Its **source basis** — which canonical objects and existing graph edges informed the proposal

This mirrors `SEMANTIC_PRINCIPLES.md` §6 ("AI may suggest relationships and resonances as
proposals with confidence and explanation").

## Escalation

If AI discovery surfaces a candidate that would require a new relationship type outside the
controlled vocabulary (`KNOWLEDGE_RELATIONSHIPS.md`), it stops and escalates as a documented
vocabulary-extension proposal rather than inventing an ad hoc type, per
`SEMANTIC_PRINCIPLES.md` §3 and `AI_COLLABORATION_PROTOCOL.md` §"Escalation".

## Auditability

Every AI-authored proposal is traceable: `author_type: 'ai'` on the record, plus the explanation
and source basis above, so any human reviewer can verify why the suggestion was made — consistent
with `AI_COLLABORATION_PROTOCOL.md` §"Attributability".

## Relationship to Community Contribution

AI discovery and community contribution (`COMMUNITY_CONTRIBUTION_FRAMEWORK.md`) both terminate in
the same `pending-review` state and the same Editor checkpoint — Phase XVII does not create two
different trust tiers. An AI-proposed resonance and a community-proposed resonance are reviewed
identically.

## What This Document Does Not Do

- It does not grant AI write access to canonical content.
- It does not allow AI to self-approve a proposal it authored.
- It does not introduce a new AI provider integration or API key — discovery runs against
  content and graph data already present in the repository; no new AI service enablement is
  required by this documentation phase.
