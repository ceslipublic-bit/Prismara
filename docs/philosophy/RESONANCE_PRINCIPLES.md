# PRISMARA — Resonance Principles

**Phase XXI — The First Resonance.** Documentation-only. Defines "The First Resonance" as a named
concept and the principles that govern it specifically: the deliberate emotional and intellectual
sequence of a visitor's first encounter with Prismara, as narrated in
`FIRST_RESONANCE_NARRATIVE.md` and grounded in `EXPERIENCE_PHILOSOPHY.md`.

## What "The First Resonance" Means

**The First Resonance** is the moment a visitor's attention shifts from passive arrival to genuine
noticing — the point at which music, silence, or a single earned sentence causes something to
register emotionally, before any explanation of what Prismara is has been offered. It is a
threshold, not a feature: it cannot be manufactured by a countdown, a modal, or a forced
interaction. It can only be made *possible* by removing everything that would prevent it.

The First Resonance is the seed from which curiosity, philosophy, and exploration are allowed to
grow — never the reverse. Prismara does not attempt to argue a visitor into curiosity; it creates
the conditions where curiosity can arise on its own.

## The Ten Principles

### 1. Music Opens, Never Interrupts

Music is the first thing a visitor perceives, arriving into a considered silence rather than
competing with visual noise or text. Once introduced, music is never abruptly cut by an unrelated
UI event (a popup, a loading spinner, an autoplaying video) — any transition away from it is a
fade, not a interruption.

### 2. Nothing Is Asked in the First Thirty Seconds

No sign-up prompt, cookie-consent wall dominating the view, newsletter modal, or navigation
decision is required of a visitor before they have had a chance to simply notice something. Any
functionally necessary disclosure (e.g. cookie consent) is minimized, quiet, and dismissible
without breaking the moment.

### 3. Silence Is a Deliberate Element, Not a Gap

Pauses — in sound, in motion, in the appearance of text — are placed intentionally to give a
visitor room to register what they just experienced. A pause is never mistaken for "dead space" to
be filled with more content.

### 4. Text Follows Feeling

The first words a visitor reads must reference or extend what they just heard or felt musically.
Text never arrives first, and it never arrives as an unrelated claim about Prismara's features,
scale, or credibility.

### 5. One Thread, Not a Menu

At any point in the first encounter, Prismara offers a single next step, clearly connected by
genuine thematic relationship to what came before — never a wide menu of destinations competing
for the visitor's decision-making energy this early.

### 6. Curiosity Is Invited, Never Instructed

Prismara never tells a visitor what to think or feel about a piece of music or an idea. It offers
context, attribution, and connection, and lets resonance (or its absence) be the visitor's own
conclusion.

### 7. No Manufactured Urgency

Nothing in the first encounter uses scarcity, countdowns, "limited time," or social-proof pressure
tactics. Resonance cannot be rushed, and Prismara does not pretend otherwise.

### 8. Reversibility and Re-entry

A visitor may leave at any point in the first five minutes without penalty, and returning later
resumes a coherent experience rather than restarting a funnel or losing progress in a way that
feels punitive.

### 9. Open Endings Over Closed Conclusions

The first encounter does not resolve into a tidy summary or a hard call-to-action. It resolves
into an open question or an unfinished thought a visitor may carry with them — consistent with
`KNOWLEDGE_PATHS.md`'s `openEnding` convention, applied here to the very first encounter rather
than only to later Knowledge Paths.

### 10. Every Sense Serves the Same Mood

Visual pacing, motion, color, and typography introduced during the first encounter must all
support the same emotional register the music established — none may contradict it (e.g. jarring
motion over contemplative music, or urgent typography over a quiet piece).

## How These Principles Relate to Existing Governance

These ten principles are a specific application of `EXPERIENCE_PHILOSOPHY.md`'s five canonical
commitments to the narrow, high-stakes window of first encounter. They do not introduce new
architecture, new routes, or new PocketBase collections — they are behavioral and design
constraints to be honored by whoever implements or revises the entry experience, consistent with
`ARCHITECTURE_OVERVIEW.md`'s standing rule that new pages/components within existing layers need
no ADR.

## What This Document Does Not Do

- It does not specify which piece of music, which words, or which visual treatment to use — those
  are editorial and implementation decisions made within these constraints, not by this document.
- It does not change any existing route, page, or component.
- It does not apply platform-wide (see `EXPERIENCE_PRINCIPLES.md` for the platform-wide
  counterpart) — its scope is specifically the first encounter.
