# PRISMARA — Knowledge Growth Metrics

**Phase XVII — Living Knowledge Engine.** Documentation-only. Defines what "the knowledge graph
grows" means in measurable terms, consistent with `EDITORIAL_PRINCIPLES.md` §9 ("Knowledge over
engagement") — these metrics measure the health and depth of canonical/curated knowledge, never
attention, retention, or engagement-optimization signals.

## Principle: Depth Over Vanity

Every metric below answers "is Prismara's body of knowledge more connected, more examined, and
more collaboratively enriched than before?" — not "are more people looking at it for longer." No
metric in this document is a growth-hacking or retention KPI.

## Core Metrics

| Metric | What it measures | Source |
|---|---|---|
| **Canonical Object Count** | Total Knowledge Objects in the Canonical Editorial Layer, by type | `editorialContent.js` at build time |
| **Graph Edge Count** | Total deterministic relationships in the Semantic Knowledge Graph, by controlled-vocabulary type | `graph.json` (generated) |
| **Graph Density per Object** | Average relationship count per canonical object — a proxy for how well-connected knowledge is, not how much exists | Computed from `graph.json` |
| **Resonance Count (Accepted)** | Human-curated interpretive links accepted into the Resonance Engine | `resonances` collection, `review_status: 'approved'` |
| **Resonance Count (Pending)** | Backlog awaiting Editor review — a health signal for review capacity, not a vanity number | `resonances` collection, `review_status: 'pending'` |
| **AI-Proposed Acceptance Rate** | Share of AI-authored proposals (`author_type: 'ai'`) accepted vs. rejected — signals whether AI discovery is well-calibrated | `resonances` collection, grouped by `author_type` and `review_status` |
| **Community Contribution Count** | Questions, references, discussions, interpretations, creative works submitted | New Questions/References/Discussions collections (`COMMUNITY_CONTRIBUTION_FRAMEWORK.md`) |
| **Community Contribution Acceptance Rate** | Share of community submissions promoted to canonical/accepted status | Same collections, `reviewStatus` field |
| **Active Contributors** | Distinct attributed humans with at least one accepted contribution in a period | Attribution field across contribution collections |
| **Knowledge Journey Count** | Number of curated/approved learning paths (`Journey` objects) available | `Journey`-typed records, `reviewStatus: canonical` |
| **Cross-Type Relationship Coverage** | Which Knowledge Object type pairs (e.g. Philosophy↔Music) have at least one relationship — surfaces under-connected areas of the graph | Computed from `graph.json` grouped by object `type` on each end |
| **Multilingual Coverage** | Share of canonical objects with complete translations across `SUPPORTED_LOCALES` | `editorialContent.js` locale map completeness |
| **Editorial Review Latency** | Median time from submission (`pending-review`) to Editor decision | Timestamps on resonance/contribution records |

## Explicitly Excluded (Non-Goals)

Consistent with `EDITORIAL_PRINCIPLES.md` §9 and `PRISMARA_MANIFESTO.md`, the following are
**not** tracked as success metrics for the Living Knowledge Engine, even though some may exist
elsewhere (e.g. `PerformanceMonitor.jsx` for Web Vitals):

- Page views, session duration, or time-on-page
- Click-through rate on "Explore/Discover" prompts
- Retention/return-visit rate
- Any metric that would incentivize volume over editorial quality

## Reporting Cadence

Growth metrics are reviewed on the same cadence as other operational review, per
`MAINTENANCE_SCHEDULE.md` and `OPERATIONS.md`'s existing "content review" and "access review"
rhythms — no new standalone reporting infrastructure is required; metrics are computed on demand
from existing PocketBase collections and build artifacts (`graph.json`), consistent with
`LIVING_KNOWLEDGE_IMPLEMENTATION.md` Stage F.

## Using Metrics Responsibly

- Metrics inform where Editors should focus review attention (e.g. a high Resonance Pending count
  signals a review backlog) and where the graph is thin (low Cross-Type Relationship Coverage for
  a given pair) — they are diagnostic, not a leaderboard.
- No individual contributor's metrics are used punitively or competitively; Active Contributors
  is a health signal for the community as a whole, not a ranking surface.

## What This Document Does Not Do

- It does not stand up a new analytics pipeline or third-party service.
- It does not introduce engagement-style metrics anywhere in the product.
- It does not require Integrated AI, Express, or any additional service enablement — all metrics
  are computable from existing PocketBase data and existing build artifacts.
