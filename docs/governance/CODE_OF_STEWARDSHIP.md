# Code of Stewardship

Prismara is intended to outlive any single contributor, maintainer, or hosting arrangement. This
document describes the responsibilities that come with contributing to or maintaining it.

## 1. Stewards, Not Owners

Anyone who touches this repository — human or AI — acts as a temporary steward of a long-lived
body of knowledge, not an owner reshaping it for the moment. Changes should leave the project
easier for the next steward to understand, not harder.

## 2. Preserve Before You Add

Before adding a feature, confirm it doesn't quietly remove or degrade something already working:
a route, a translation, an SEO tag, an accessibility affordance, a piece of canonical content.
Preservation is the default; deletion is a deliberate, documented act.

## 3. Canonical Knowledge Is Sacred

The Canonical Editorial Layer (`apps/web/src/content/editorialContent.js`) and the governance
documents in `vault/wiki/` are the platform's permanent record. They change only through
deliberate, attributed, reviewed edits — never silently, never automatically, never as a
side-effect of an unrelated change.

## 4. Determinism and Reproducibility

Anything derived from canonical content (the Semantic Knowledge Graph, pre-rendered pages, SEO
exports) must remain deterministic: the same input always produces the same output. Do not
introduce randomness, wall-clock dependence, or hidden external state into build-time generation.

## 5. Transparency Over Convenience

Every change of consequence is recorded — in Git history, in `CHANGELOG.md` for user-facing
changes, in an ADR for architectural changes. Convenience is never a reason to bypass review or
attribution.

## 6. Human Authority Is Final

AI systems may propose, draft, and assist extensively (see `AI_WORKFLOW.md`), but a human always
authenticates, reviews, and approves before a change reaches production. This is not a
technicality — it is the mechanism by which Prismara stays accountable to people.

## 7. Respect the Architecture's Boundaries

Work within the frozen Version 1.0 architecture (`ARCHITECTURE_OVERVIEW.md`). If a task seems to
require crossing a layer boundary or changing a frozen principle, stop and propose an ADR instead
of working around it silently.

## 8. Security and Secrets

Never commit credentials, API keys, or `.env` files. Never write build artifacts or export
archives into a publicly servable path. Report suspected exposure immediately per `SECURITY.md`.

## 9. Community Conduct

Every interaction — code review, issue discussion, documentation edit — follows
`CODE_OF_CONDUCT.md`. Disagreement about editorial or architectural direction is resolved through
`vault/wiki/DECISION_PROCESS.md`, not through unilateral action.

## 10. Long-Term Thinking

When in doubt, choose the option that a future maintainer — arriving in five or ten years with no
prior context — could understand and continue from the repository alone.
