# PRISMARA — Experience Principles

**Phase XXI — The First Resonance.** Documentation-only. While `RESONANCE_PRINCIPLES.md` governs
the specific, time-bounded window of a visitor's first encounter, this document extends the same
spirit into a set of **platform-wide experience principles** — the standard every page, feature,
and interaction should be measured against, indefinitely, not only in the first five minutes.

## Why This Document Exists Separately

A first encounter designed with care and then abandoned for conventional patterns everywhere else
would be a bait-and-switch, not a philosophy. These principles ensure the calm, trust-first,
emergence-over-instruction quality of The First Resonance is the platform's *ongoing character*,
not a one-time introduction sequence.

## The Twelve Platform-Wide Principles

### 1. Every Page Is an Extension of the First Encounter

A visitor who arrives directly on a Philosophy facet, a Music Library track, or a knowledge-graph
node via search or a shared link should feel the same unhurried, trust-first quality as someone
who experienced the full opening sequence. The "first resonance" is not a gate that, once passed,
permits a different, more conventional design language elsewhere.

### 2. Music Remains a Companion, Not a Backdrop

Wherever music is present — the persistent `PlayerRoot`, a Music Library page, a Philosophy facet
referencing a `MUSICAL_RESONANCE` relationship — it is treated as a first-class experience, not
ambient decoration. Playback state and continuity across navigation (already implemented in
`AudioPlayerContext`) must never be broken by an unrelated UI change.

### 3. Text Density Matches Contemplative Pace, Not Scanning Behavior

Prismara does not write for skimmers. Body copy, line-height, and measure (already tokenized in
`index.css` as `--line-height-relaxed` and `--font-size-body`) are set for unhurried reading, and
this pacing should not be compromised by future copy that reads like marketing scan-copy (short
punchy fragments, bolded keywords everywhere, bullet-heavy hero claims).

### 4. Silence and White Space Are Load-Bearing

Generous space around content is not "unused" space to be filled with more features, more cards,
or more calls-to-action. It performs the same function throughout the platform that it performs in
the first encounter: giving a visitor room to think.

### 5. Navigation Offers Orientation, Not Persuasion

Navigation exists to help a visitor know where they are and where they could go next — never to
funnel them toward a specific commercial or engagement outcome. A visitor should always be able to
tell, at a glance, "where am I in Prismara," without being nudged toward an unrelated destination.

### 6. No Dark Patterns, Ever

No countdown timers, fake scarcity, disguised close buttons, guilt-inducing opt-out copy, or
infinite-scroll designed to prevent a natural stopping point — anywhere on the platform, not only
at first arrival. This restates and extends `PRISMARA_MANIFESTO.md` §4.1's truth-before-persuasion
principle into concrete interface prohibitions.

### 7. Every Interactive Surface Has a Graceful Empty, Loading, and Error State

Consistent with the existing craft guardrails (`design/SKILL.md` §4 "Interaction states"),
loading, empty, and error states are treated as part of the emotional experience, not afterthought
edge cases — an error message should be calm and honest ("We're currently unable to connect..."
as in `App.jsx`'s existing "Sanctuary Unavailable" screen), never alarming or blaming the visitor.

### 8. Depth Is Available, Never Mandatory

A visitor who wants to go deep — following a Knowledge Path, exploring the graph, reading every
Philosophy facet — should find the depth genuinely there. A visitor who wants to stay at the
surface, listen to one track, and leave should never feel that shallow engagement was "wrong" or
insufficiently rewarded.

### 9. Consistency of Emotional Register Across Language and Device

Prismara's calm, contemplative register (already reflected in the `philosophy-settling` animation
and reduced-motion accessibility handling) should be equally present in every one of the five
supported languages and on mobile as much as desktop — never diluted into a "quick mobile version"
that abandons pacing for speed.

### 10. Metrics Inform, They Do Not Govern

Analytics (already scoped as privacy-preserving and aggregate-only per `WISDOM_METRICS.md`) may
inform whether an experience is working, but no design or content decision may be made *solely* to
improve an engagement number at the expense of the principles in this document and
`EXPERIENCE_PHILOSOPHY.md`.

### 11. New Features Justify Their Place in the Rhythm

Before adding a new feature, page, or prompt, ask: does this deepen resonance, or does it merely
add stimulation? A feature that cannot answer "how does this serve unhurried curiosity" does not
belong on Prismara regardless of how common it is elsewhere.

### 12. The Whole Is Judged as One Composition

Prismara is not a collection of independent pages competing for attention; it is one continuous
composition, echoing `EXPERIENCE_PHILOSOPHY.md`'s "Wholeness Over Fragmentation." Any review of a
new page or feature must ask how it reads in sequence with what comes before and after it, not
only in isolation.

## Relationship to Existing Documents

- `RESONANCE_PRINCIPLES.md` — the same spirit, scoped specifically to the first five minutes.
- `EXPERIENCE_PHILOSOPHY.md` — the canonical "why" these principles exist.
- `design/SKILL.md` (Frontend Guidelines) — the tactical craft rules (typography, color, motion,
  anti-patterns) that implement these principles in code; this document sets the intent those
  rules must serve.
- `WISDOM_METRICS.md` — the measurement discipline these principles are consistent with.

## What This Document Does Not Do

- It does not introduce new architecture, routes, or components.
- It does not replace `design/SKILL.md`'s tactical guidance — it sets the philosophical standard
  that guidance must continue to serve.
- It does not change any existing page or feature in this phase — see
  `DESIGN_RECOMMENDATIONS.md` for how future implementation should proceed.
