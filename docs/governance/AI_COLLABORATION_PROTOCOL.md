# PRISMARA — AI Collaboration Protocol

The operational contract governing how AI systems participate in Prismara day-to-day, once the
platform is live. This document operationalizes — and does not supersede — `AI_WORKFLOW.md` (the
step-by-step contribution workflow) and `vault/wiki/AI_MANIFESTO.md` (the constitutional
foundation). Where they differ, the governance documents in `vault/wiki/` are authoritative, per
`AI_WORKFLOW.md`'s own "Relationship to Existing Governance" clause.

## The One Rule

**The repository remains human-governed at every decision point.** AI assists; it never holds
final authority over what reaches production, canonical content, or governance.

## What AI May Do (Operational Scope)

| Capability | Example in Prismara |
|---|---|
| **Analysis** | Reviewing `pb_data/auxiliary.db` error patterns, summarizing Web Vitals trends, auditing dependency versions (`npm audit` output interpretation) |
| **Documentation** | Drafting or updating operational docs like this one, `CHANGELOG.md` entries, ADR drafts |
| **Proposals** | Drafting a new philosophical article, a translation, a Resonance Engine candidate link, a dependency-bump PR |
| **Suggestions** | Surfacing candidate semantic relationships via the Knowledge Services Layer, flagging stale role assignments for human access review |
| **Testing** | Running `npm run lint`, `npm run build`, verifying determinism of graph output, smoke-testing routes locally |
| **Code generation** | Implementing a requested feature/fix within the frozen architecture's layer boundaries (`ARCHITECTURE_OVERVIEW.md`) |
| **Semantic discovery** | Using `graphBuilder.js`/Knowledge Services outputs to identify related concepts, timeline groupings, or citation candidates |
| **Translation** | Drafting a translation string for a human reviewer to check for accuracy and tone before merge |

## What AI Must Never Do

Restated from `AI_WORKFLOW.md` for operational emphasis:

- Approve, merge, or self-review its own change.
- Push directly to `main` or any protected branch.
- Deploy to production.
- Modify PocketBase schema at runtime (schema changes are migration files, still human-reviewed).
- Alter canonical editorial content or governance documents as a side effect of an unrelated task.
- Rotate, generate, or embed credentials, API keys, or secrets anywhere in source, chat, or docs.
- Assign or elevate a user's administrative role (`ADMINISTRATION_MODEL.md`) — role changes are an
  Owner/Administrator action only.
- Finalize semantic truth: AI-surfaced graph relationships and resonance suggestions always land
  as reviewable proposals (`review_status: 'pending'` for resonances), never as accepted fact.

## The Human Checkpoint, Every Time

Every AI output in the table above terminates at a **human checkpoint** before it has any
production effect:

```
AI drafts/proposes/analyzes  →  Human reviews  →  Human approves  →  Human merges/publishes/deploys
```

This mirrors the seven-step workflow already defined in `AI_WORKFLOW.md` and the role model in
`ADMINISTRATION_MODEL.md` (only Editor/Administrator/Owner roles can publish or elevate access,
and none of those roles is ever held by an AI identity).

## Escalation

If an AI system determines a task would require crossing a frozen architecture boundary
(`ARCHITECTURE_OVERVIEW.md`), touching a governance document, or making an editorial judgment call
about canonical knowledge, it stops and escalates per `vault/wiki/DECISION_PROCESS.md` §5, rather
than proceeding on its own interpretation.

## Attributability

Every AI-authored artifact — code, documentation, drafted content, a resonance suggestion — is
traceable to its AI origin (e.g., `author_type: 'ai'` on resonance records, clear PR/commit
messaging) so a human reviewer always knows what they are checking, consistent with
`AI_WORKFLOW.md` §"Attributability".

## Relationship to Knowledge Workflows

`KNOWLEDGE_WORKFLOW.md` describes *what* grows (articles, music, translations, the graph,
community contributions, AI-assisted research); this document describes the *guardrail* that
applies uniformly across every one of those growth paths. Read them together.
