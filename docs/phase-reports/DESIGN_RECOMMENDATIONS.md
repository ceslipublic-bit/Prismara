# PRISMARA — Design Recommendations for The First Resonance

**Phase XXI — The First Resonance.** Documentation-only. Translates `FIRST_RESONANCE_NARRATIVE.md`,
`EXPERIENCE_PHILOSOPHY.md`, `RESONANCE_PRINCIPLES.md`, and `EXPERIENCE_PRINCIPLES.md` into concrete
recommendations for a future implementation pass on navigation, interaction, and interface design.
These are **recommendations for a future phase**, not changes made in this phase — no application
code is modified here.

## Navigation Recommendations

- **Defer primary navigation's visual weight on first arrival.** The header/nav should exist for
  accessibility and orientation, but should not visually compete with the opening musical moment —
  consider a navigation treatment that is present but quiet (minimal chrome, no heavy background)
  until a visitor scrolls or interacts, at which point it may become more assertive.
- **Offer one path forward, not eight.** Immediately following the opening sequence, surface a
  single, clearly-connected next step (a related reflection, the next movement of the encounter)
  rather than the full section menu (Philosophy, Culture, Arts, Science, Music Library...). Full
  navigation remains available, but the *encouraged* path is singular.
- **Preserve section navigation as the always-available backbone**, per `KNOWLEDGE_EXPERIENCES.md`
  — Question-Centered Exploration and The First Resonance are additive entry framings, not
  replacements for the ability to jump directly to a known section.
- **Never gate navigation behind an interaction the visitor didn't choose** (e.g. don't hide the
  nav until a splash animation "finishes" — a visitor who wants to skip ahead must always be able
  to).

## Interaction Recommendations

- **Autoplay policy:** where browser autoplay restrictions apply, design the very first frame as an
  inviting, unmistakable "begin listening" gesture rather than a generic "click to enter" gate —
  the invitation itself should already feel considered, not like a technical formality.
- **Respect `prefers-reduced-motion` and provide a mute/pause affordance immediately visible**,
  never buried — consistent with existing Philosophy page practice and basic accessibility.
  Silence must always be a visitor's choice too, not only Prismara's.
- **Scroll and time pacing should never be hijacked.** No scroll-jacking, no forced full-screen
  section transitions that override natural scroll speed. A visitor's own pace is the correct
  pace.
- **Skip is always available and never penalized.** Any visitor who wants to skip the opening
  sequence and go straight to a section should be able to, without a guilt-inducing "are you
  sure" pattern.
- **Micro-interactions stay subtle:** hover and active states should use the existing restrained
  motion budget (`active:scale-[0.98]`-style tactile feedback already used in `App.jsx`'s
  reconnect button) rather than introducing flashy, attention-grabbing transitions inconsistent
  with the contemplative register.

## Interface Design Recommendations

- **Typography:** continue the existing `Playfair Display` (headings) / `DM Sans` (body) pairing
  already wired in `index.css` — it already serves a reflective, editorial register appropriate to
  this experience; avoid introducing a third, competing display face for the opening sequence.
- **Color and motion:** the opening moment should draw from the same warm, restrained palette
  already defined as CSS variables in `index.css` (`--background`, `--primary`, `--accent`) rather
  than a bespoke "landing page" palette — consistency with the rest of Prismara reinforces that
  this is one continuous world, not a marketing wrapper around a different product.
- **Visual density:** the opening sequence should sit at the sparse end of the `VISUAL_DENSITY`
  dial (`design/SKILL.md` §7) — large negative space, minimal simultaneous elements, one focal
  point at a time.
- **Motion intensity:** target the lower-to-middle range of `MOTION_INTENSITY` — enough to feel
  alive (subtle breathing, ambient float, consistent with `.philosophy-breathing` /
  `.philosophy-floating` already defined in `index.css`) without becoming cinematic or
  attention-grabbing.
- **First text treatment:** the first sentence a visitor reads should be set distinctly from
  standard body copy — larger, more spacious, centered or otherwise composition-led — signaling
  "this is a moment to read slowly," not "this is a menu item."
- **Avoid card-grid patterns in the opening sequence entirely.** Card grids read as inventory
  ("here is our content catalog"); the opening moment should read as a single unfolding thought.

## Content and Copy Recommendations

- Draft opening copy as if writing a private reflection prompted by the music, not marketing copy
  about Prismara's features or scale.
- Avoid superlatives, feature lists, and comparison language ("the best," "unlike other
  platforms") entirely in the first encounter — and sparingly elsewhere, per `EDITORIAL_PRINCIPLES.md`.
- Any call-to-action in the first five minutes should be phrased as an invitation ("continue
  listening," "keep exploring this thought") rather than a directive ("Sign up now," "Get
  started").

## Sequencing Recommendation for Implementation

When this is eventually implemented as code (a future, separate phase), the recommended structure
is:

1. A dedicated, minimal "entry" state — sound plus a single ambient visual, no persistent nav
   chrome yet.
2. A first-text moment, tied to the music, appearing after a deliberate pause.
3. A single-thread invitation to continue (one link, one direction).
4. Natural hand-off into existing Knowledge Experiences (`KNOWLEDGE_EXPERIENCES.md`) and
   Question-Centered Exploration (`QUESTION_CENTERED_EXPLORATION.md`) — the opening sequence
   should feel like it flows directly into the existing Philosophy/Music/Explore surfaces, not
   like a separate microsite bolted onto the front of the real site.
5. Full navigation becomes available (if it wasn't already) once the visitor has moved past the
   opening sequence, or immediately upon any scroll/interaction that signals intent to explore
   freely.

## What This Document Does Not Do

- It does not implement any UI, component, or route — that is scoped to a future coding phase.
- It does not mandate specific asset choices (which track plays first, which sentence appears) —
  those are editorial decisions made within these constraints.
- It does not modify `design/SKILL.md` — it applies that document's existing dials and guardrails
  to this specific experience.
