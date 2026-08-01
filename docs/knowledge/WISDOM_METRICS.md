# PRISMARA — Wisdom Metrics

**Phase XVIII — The Wisdom Engine.** Documentation-only. Extends `KNOWLEDGE_GROWTH_METRICS.md`
(Phase XVII) with metrics specific to wisdom cultivation, under the same non-negotiable principle:
these metrics measure depth and meaning, never attention, retention, or popularity
(`PRISMARA_MANIFESTO.md` §4.5, `EDITORIAL_PRINCIPLES.md` §9).

## Principle: Meaning Before Popularity

Ranking and evaluation shall prioritize:

- conceptual relevance
- diversity of perspectives
- intellectual depth
- interdisciplinary discovery

— rather than engagement metrics or popularity alone. This governs both how Knowledge Paths and
resonances are ranked/surfaced to visitors and how Prismara's own success is evaluated internally.

## Core Wisdom Metrics

| Metric | What it measures | Why it matters | Source |
|---|---|---|---|
| **Meaningful Exploration Depth** | How far, on average, a visitor's session travels through a Knowledge Path or graph traversal (steps taken, not time spent) | Depth of engagement with ideas, not duration of attention | Privacy-preserving, aggregated session traversal counts (no individual profiling) |
| **Diversity of Concepts Encountered** | Number of distinct Knowledge Object types and tags touched per exploration, aggregated | Rewards breadth across disciplines, not repetition within one silo | Aggregated tag/type counts per anonymous session, rolled up |
| **Interdisciplinary Connections Discovered** | Count of resonances/graph edges spanning two different Knowledge Object types (e.g. Philosophy↔Music) that are actually traversed, not just theoretically present | Directly measures Prismara's founding premise: connections across disciplines | Cross-referenced with `graph.json`'s existing Cross-Type Relationship Coverage metric (Phase XVII) |
| **Unanswered Questions Surfaced** | Count of `Question`-type objects with `openStatus: open` that visitors and the Resonance Layer keep encountering | Treats open questions as a valued outcome, not a failure state | `Question` object aggregate, `KNOWLEDGE_OBJECT_SCHEMA.md` |
| **Editor-Approved Knowledge Paths** | Count of Knowledge Paths promoted from `pending-review`/`proposed` to `canonical` | Measures deliberate curation output, not raw draft volume | Knowledge Path records, `reviewStatus` field |
| **Community-Curated Resonances** | Count of community-proposed resonances/connections that reach `approved` status | Measures the health of the Contribute pathway feeding real wisdom, not just submission volume | `resonances` collection, `author_type`/`review_status` cross-tab |

## Explicitly Excluded (Non-Goals, Restated and Extended from Phase XVII)

Consistent with `KNOWLEDGE_GROWTH_METRICS.md`'s existing exclusions, Wisdom Metrics additionally
never track:

- Session duration or "time on a Knowledge Path" as a success signal (depth is measured by steps
  and diversity, not minutes).
- Click-through rate, completion rate, or funnel-style conversion metrics on any guided journey.
- Any per-visitor score, streak, badge, or gamified metric.
- Popularity ranking of Knowledge Paths, resonances, or questions ("most viewed," "trending") as a
  driver of what gets surfaced or promoted.
- Any metric that would reward a visitor for consuming more, faster, rather than understanding
  more, deeply.

## Privacy by Design

- No personal identity is required to generate any Wisdom Metric. All exploration-pattern data
  feeding these metrics is anonymous and aggregated at the pattern level, never the individual
  level.
- Analytics are privacy-preserving by construction: raw session-level traversal data, if retained
  at all for aggregate computation, is not linked to an account, device fingerprint, or identity,
  and is not used to build any individual profile.
- **Editorial decisions shall never depend solely on analytics.** A high "frequently explored"
  signal in the Resonance Layer is an input an Editor may consider — it is never sufficient on its
  own to promote a resonance or Knowledge Path to canonical (`RESONANCE_LAYER.md`).

## Reporting Cadence

Wisdom Metrics are reviewed on the same cadence as `KNOWLEDGE_GROWTH_METRICS.md` and
`MAINTENANCE_SCHEDULE.md`'s existing content-review rhythm — no new standalone analytics
infrastructure or third-party service is introduced. Metrics are computed on demand from existing
PocketBase collections, `graph.json`, and any aggregated exploration-pattern store defined at
implementation time (`WISDOM_IMPLEMENTATION_ROADMAP.md`).

## Using Wisdom Metrics Responsibly

- Metrics are diagnostic — they tell Editors where the Resonance Layer is surfacing something
  worth reviewing, or where interdisciplinary coverage is thin — never a leaderboard for
  Knowledge Paths, contributors, or content.
- No individual contributor or visitor is ranked, scored, or compared using these metrics.

## What This Document Does Not Do

- It does not stand up a new analytics pipeline or third-party service.
- It does not introduce engagement-style or popularity-style metrics anywhere in the product.
- It does not require Integrated AI, Express, or any additional service enablement — all metrics
  described here are computable from existing PocketBase data, existing build artifacts, and
  privacy-preserving aggregation described above.
