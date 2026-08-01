# PRISMARA — DECISION PROCESS

*How decisions are proposed, reviewed, and made within Prismara.*

Subordinate to `AI_MANIFESTO.md`. This document defines authority, workflow, and
escalation for all decisions.

---

## 1. Decision Authority

- **Humans hold final authority** over all decisions.
- **AI proposes**; it never decides on canonical knowledge or governance.
- Authority scales with impact: canonical and governance decisions require the
  highest level of human review.

## 2. Decision Categories

| Category | Authority | Reference |
|----------|-----------|-----------|
| Canonical knowledge | Editorial reviewers (human) | `EDITORIAL_PRINCIPLES.md` |
| Semantic graph / relationships | Curators (human), AI-assisted | `SEMANTIC_PRINCIPLES.md` |
| Architecture / structure | Developers + reviewers (human) | `ARCHITECTURE_PRINCIPLES.md` |
| Governance | Human maintainers, amendment process | `GOVERNANCE_INDEX.md` |
| Operational data | Developers (human) | `ARCHITECTURE_PRINCIPLES.md` |

## 3. Standard Workflow

1. **Proposal** — a human or AI drafts a change with clear scope and rationale.
2. **Disclosure** — assumptions, uncertainty, and provenance are stated.
3. **Review** — appropriate human authority evaluates against governing docs.
4. **Decision** — accept, reject, or request revision.
5. **Record** — rationale and outcome are documented for auditability.

## 4. Principles Applied to Every Decision

- Truthfulness over persuasion.
- Knowledge over engagement.
- Transparency over optimization.
- Long-term stewardship over short-term convenience.
- Preservation of canonical knowledge above all downstream concerns.

## 5. Escalation

When a decision touches canonical knowledge, governance, or ambiguous intent, it
escalates to human maintainers. AI must escalate rather than proceed on such
matters.

## 6. Conflict Resolution

1. Consult the governing principle document.
2. Default to the option that best preserves canonical knowledge and truth.
3. If unresolved, escalate to human maintainers for a final ruling.
4. Human judgment prevails over AI output in all conflicts.

## 7. Reversibility

Prefer minimal, isolated, reversible changes. Any accepted decision should be
auditable and, where feasible, reversible.

---

*See `GOVERNANCE_INDEX.md` for escalation and amendment procedures.*
