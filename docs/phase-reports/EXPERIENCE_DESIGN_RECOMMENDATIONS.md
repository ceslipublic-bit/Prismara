# Experience Design Recommendations

These recommendations translate the Experience Philosophy and Core Experience Principles into guidance for future design decisions. They are recommendations, not a prescriptive spec — future implementers should use judgment, but any departure from these recommendations should be able to justify itself against the principles above.

## Music Integration

- Default state on arrival should make listening the easiest possible action — a single, unmistakable, low-friction control, never buried in a menu.
- Never autoplay audio with sound without a clear, visible, easily-reversible visitor action, out of respect for context (a visitor may be in a public or quiet space).
- Music should be allowed to continue across navigation where reasonably possible, so moving between pages does not interrupt a visitor mid-listen — motion through the site should not compete with the music playing.
- Avoid using music as background filler behind marketing copy; treat each piece as a complete offering deserving of undivided attention when a visitor chooses to engage with it.
- Silence after a track ends is acceptable and should not be automatically filled by autoplay-next unless a visitor has expressed a preference for continuous listening.

## Text Integration

- Introductory text on any entry point should be minimal — a single idea or short reflection, not a paragraph of explanation.
- Prefer progressive disclosure: a short reflective line first, with a clear, quiet path to deeper essays or philosophy for visitors who want more.
- Avoid marketing language patterns (superlatives, urgency, feature lists) anywhere in editorial or philosophical copy — the voice should remain consistent with the reflective tone established in the first five minutes.
- Where translation/localization is involved, prioritize preserving tone and pacing over literal word-for-word translation — a reflective phrase should still feel reflective in every language Prismara supports.

## Navigation Design

- Keep primary navigation minimal in the first-visit context; secondary and structural navigation (site-wide menus, footers) can be fuller once a visitor has moved past the entry experience.
- Favor descriptive, human labels ("Listen," "Reflect," "Explore," "Connect") over generic ones ("Home," "Products," "Blog") — labels should describe an experience, not a content category.
- Ensure every exploratory surface (knowledge graph, related concepts, resonance threads) offers an easy, low-friction way back to stillness — a visitor going deep should never feel trapped in a maze of links.

## Interaction Design

- Keep primary interactions (play, pause, open a reflection) to a single, obvious gesture; reserve multi-step interactions for genuinely consequential actions (contributing content, account changes, purchases).
- Motion accompanying interactions should be brief (under 300ms for feedback) and use easing that feels organic (ease-out for entrances, ease-in for exits) — never linear, never bouncy in a way that reads as playful gamification.
- Respect `prefers-reduced-motion` universally; ambient animations (breathing gradients, floating elements) must have a fully static fallback that loses none of the emotional intent.
- Loading and empty states should carry the same unhurried tone as the rest of the platform — a quiet skeleton or gentle fade, not a spinner that signals urgency.

## Interface Design

- Maintain one coherent visual language (palette, type pairing, spacing rhythm) across editorial, community, and utility surfaces; denser "tool-like" pages (graph explorer, admin views) may flex density but should not abandon the palette or typography that establishes Prismara's identity.
- Reserve strong visual contrast and larger type for the ideas that matter most on a given page — not for calls-to-action competing for clicks.
- Any new page or feature should be evaluated against a simple test before shipping: *does this feel like a continuation of the First Resonance, or does it feel like a different product bolted onto Prismara?*

## Process Recommendation

Before implementing any new feature that touches the visitor-facing experience, revisit this checklist:

1. Does it require sound, text, or motion to compete with something else for attention? If so, reconsider.
2. Does it introduce urgency, scarcity, or engagement-metric framing? If so, remove it.
3. Does it offer the visitor a genuine choice to go deeper, or does it push them? Favor choice.
4. Would removing this feature entirely still leave a complete, honest experience? If not, the feature may be doing too much work that stillness and silence should be doing instead.
