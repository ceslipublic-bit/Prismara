# AI Collaboration Workflow

This document defines how AI systems participate in Prismara's development, consistent with
`vault/wiki/AI_MANIFESTO.md` and `vault/wiki/AI_CONTRIBUTING.md`.

## Core Rule

**No AI may directly modify production.** Every change an AI system produces is a *proposal* —
code, documentation, a patch, a test, a review comment, or an architectural proposal (ADR draft)
— that a human must authenticate, review, and explicitly approve before it reaches production.

## Roles in the Workflow

| Step | Actor | Action |
|---|---|---|
| 1. Task definition | Human | Defines the change needed, in an issue, ticket, or direct instruction |
| 2. Drafting | AI | Generates code, documentation, tests, or an ADR draft addressing the task |
| 3. Self-check | AI | Runs lint/build, confirms scope matches the task, confirms no frozen architecture item was touched without an ADR |
| 4. Submission | AI | Commits to a branch / opens a pull request, never pushes directly to `main` |
| 5. Human review | Human | Authenticates (via normal repository/platform auth), reviews the diff, requests changes or approves |
| 6. Merge | Human | Merges into `main`; this is the only path into production |
| 7. Deployment | Human (or human-triggered pipeline) | Follows `DEPLOYMENT_CHECKLIST.md` |

## What AI May Do

- Generate application code, following `ARCHITECTURE_OVERVIEW.md` layer boundaries.
- Generate and update documentation.
- Draft pull requests, commit messages, and patches.
- Write and run tests, and report lint/build results.
- Draft ADRs for architectural proposals (never self-approve them).
- Perform code review commentary on human or AI-authored changes.
- Suggest Resonance Engine candidates (always landing as `review_status: 'pending'`, per
  `vault/wiki/PHASE_VII_RESONANCE_ENGINE.md`).

## What AI Must Never Do

- Merge its own pull request or approve its own change.
- Push directly to `main` or any protected branch.
- Modify PocketBase schema at runtime (schema changes are migration files only, still subject to
  human review before being applied).
- Modify governance documents (`vault/wiki/PRISMARA_MANIFESTO.md` and its seven implementing
  documents) without explicit human instruction to do so.
- Rotate, generate, or embed credentials, API keys, or secrets in source, chat, or documentation.
- Deploy to production directly.
- Alter canonical editorial content as a side effect of an unrelated technical change.

## Attributability

Every AI-authored change must be:

- **Committed with a clear message** describing what changed and why.
- **Traceable in Git history** — no squashing away the record of what was AI-drafted vs.
  human-edited before merge, where the platform's workflow supports separate authorship.
- **Reviewable as a diff** — no opaque, non-diffable changes (e.g., binary blobs standing in for
  reviewable source).

## Escalation

If an AI system determines a task requires crossing a frozen architecture boundary, touching
governance, or making a judgment call about canonical knowledge, it must stop and escalate to a
human per `vault/wiki/DECISION_PROCESS.md` §5, rather than proceeding unilaterally.

## Relationship to Existing Governance

This workflow implements, and does not supersede, `vault/wiki/AI_MANIFESTO.md` and
`vault/wiki/AI_CONTRIBUTING.md`. Where this document and those differ, the governance documents in
`vault/wiki/` are authoritative.
