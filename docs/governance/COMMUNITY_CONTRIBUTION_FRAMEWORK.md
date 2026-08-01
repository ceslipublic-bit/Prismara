# PRISMARA — Community Contribution Framework

**Phase XVII — Living Knowledge Engine.** Documentation-only. Defines how community members
contribute questions, resonances, references, discussions, interpretations, and creative works
without compromising canonical integrity (`EDITORIAL_PRINCIPLES.md` §1) or bypassing the Operational
Data Layer's existing shape (`ARCHITECTURE_OVERVIEW.md`).

## Principle

Community growth is additive to, never a substitute for, editorial review. Every contribution
enters as **operational data** (PocketBase), is attributed to its contributor, and remains
`pending-review` (per `KNOWLEDGE_OBJECT_SCHEMA.md`) until an Editor/Administrator promotes it —
mirroring exactly the existing Resonance Engine pattern (`review_status: 'pending'`,
`author_type`) already proven in production.

## Contribution Types and Their Home

| Contribution type | PocketBase home | Review pathway |
|---|---|---|
| Questions | New `Question`-typed records (extends the existing Operational Data Layer's shape; see `KNOWLEDGE_OBJECT_SCHEMA.md` Question type) | Editor triage → promoted to canonical Concept/Question or left open |
| Resonances | Existing `resonances` collection | Existing `/admin/resonance` curation workflow |
| References / citations | New contribution records linked to a Knowledge Object by canonical id | Editor verification against `EDITORIAL_PRINCIPLES.md` §3 (no fabricated sources) |
| Discussions | New lightweight discussion/comment records scoped to a Knowledge Object | Community moderation per `CODE_OF_CONDUCT.md`; light-touch, not pre-moderated unless flagged |
| Interpretations | Resonance-type submissions (`PERSONAL_RESONANCE`, `ARTISTIC_RESONANCE`, etc.) | Existing Resonance Engine review |
| Creative works | New `Project`/`Media`-typed submission records (per `KNOWLEDGE_OBJECT_SCHEMA.md`) | Editor review before any public listing; explicit license/attribution required |

No contribution type requires a new persistence engine — each fits PocketBase's existing
collection model and migration discipline (`apps/pocketbase/pb_migrations/*.js`, never a runtime
schema write).

## Contribution Lifecycle

```
Community member submits  →  reviewStatus: pending-review, authorType: human, attributed
        ↓
Editor reviews (EDITORIAL_PRINCIPLES.md, CODE_OF_CONDUCT.md)
        ↓
   Accepted                      Rejected
        ↓                             ↓
Promoted into the graph as a   Remains visible only to the
resonance / linked reference   contributor and reviewer, with
(review_status: approved)      a stated reason (transparency,
        ↓                       not silent deletion)
Contributor is credited
(EDITORIAL_PRINCIPLES.md §8)
```

This is the same seven-step shape already codified in `AI_WORKFLOW.md` for AI contributions,
applied here to human community contributions.

## Roles and Access

Uses the existing role model from `ADMINISTRATION_MODEL.md` (Owner, Administrator, Editor,
Contributor, Viewer) and platform authentication (PocketBase auth) — no hardcoded accounts, no new
role type introduced. A signed-in community member acts at the `Contributor` role; only `Editor`
and above can move a submission from `pending-review` to canonical/accepted.

## Attribution and Credit

Every accepted contribution keeps its contributor's attribution permanently attached to the
resulting resonance/reference/record — consistent with `EDITORIAL_PRINCIPLES.md` §8 ("Editorial
authorship is credited and respected"). Attribution is never stripped on promotion.

## Moderation and Safety

- Discussions and creative-work submissions are subject to `CODE_OF_CONDUCT.md`.
- Rejected or flagged content is handled transparently (contributor is told why), never silently
  deleted without record, consistent with `EDITORIAL_PRINCIPLES.md` §7 ("reviewable and
  auditable").
- No community submission is ever auto-published to canonical content or the Semantic Knowledge
  Graph — it can only ever land in the Resonance Engine or an equivalent `pending-review`
  operational record, never mutate `editorialContent.js` directly.

## AI's Role in Community Contribution

AI may help a contributor phrase a question, suggest which existing Knowledge Object a reference
relates to, or draft a starting interpretation for the contributor to edit — always presented as a
draft the human contributor reviews before submitting, and always still landing as
`pending-review` on submission (`AI_COLLABORATION_PROTOCOL.md`). AI never submits directly as if
it were a community member.

## Relationship to Knowledge Growth Metrics

Every accepted contribution increments the metrics defined in `KNOWLEDGE_GROWTH_METRICS.md` (e.g.
resonance count, contributor count) — see that document for what is measured and why.

## What This Document Does Not Do

- It does not open direct write access to canonical `editorialContent.js` to any non-Editor role.
- It does not introduce anonymous, unattributed contribution.
- It does not create new PocketBase collections in this pass — schema changes for the new
  contribution types (Questions, References, Discussions, Creative Works) are implemented as
  ordinary migrations under `apps/pocketbase/pb_migrations/*.js` when this framework is built out,
  following the exact same non-architectural process used for the six collections already in
  place.
