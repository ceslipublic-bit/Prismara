# PRISMARA — ARCHITECTURE PRINCIPLES

*Permanent principles governing the structure of Prismara's systems.*

Subordinate to `AI_MANIFESTO.md`. These principles constrain all technical
design and must be preserved by every future contribution.

---

## 1. Canonical Knowledge Is the Only Permanent Asset

The Canonical Editorial Layer (`editorialContent.js` and related canonical
sources) is the single source of truth. Every other artifact is derived and
reproducible.

## 2. All Technology Layers Are Replaceable

Frameworks, databases, rendering engines, hosting providers, and AI systems are
interchangeable implementation details. Canonical knowledge must remain portable
across all of them.

## 3. Knowledge Flows Only Downward

Canonical content → semantic graph → services → experiences → presentation.
No downstream layer may mutate an upstream one or become a competing source of
truth.

## 4. Determinism and Reproducibility

Generated artifacts (graph, indexes, pre-rendered pages) must be deterministic:
identical inputs produce identical outputs. Builds are reproducible; artifacts
are never hand-edited.

## 5. Separation of Concerns

Editorial, operational, semantic, service, and presentation layers each have a
single clear responsibility. Changes remain isolated to their layer.

## 6. Progressive Enhancement

The site functions fully even if optional layers (semantic graph, resonance,
knowledge experiences, AI) are unavailable. Optional features never block core
functionality.

## 7. Backward Compatibility

Routes, translations, SEO, and existing functionality remain stable. New
features consume existing architecture rather than redefining it. Zero circular
dependencies; zero unnecessary abstractions.

## 8. Transparency and Auditability

Systems remain understandable and inspectable. Opaque optimization that trades
away explainability is rejected.

## 9. Long-Term Stewardship

Design decisions are weighed against decades of maintainability and portability,
never short-term convenience or lock-in.

---

*See `SEMANTIC_PRINCIPLES.md` and `EDITORIAL_PRINCIPLES.md` for layer-specific
rules, and `AI_MANIFESTO.md` for the constitutional foundation.*
