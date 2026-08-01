# Support

How to get help with Prismara, and how to ask questions or report problems.

## Before Asking

1. Check `WELCOME.md` and `ARCHITECTURE_OVERVIEW.md` for orientation.
2. Check `FIRST_CONTRIBUTION.md` and `DEVELOPMENT_WORKFLOW.md` for setup and contribution
   questions.
3. Check whether your question is already answered in `REPOSITORY_STRUCTURE.md` or the relevant
   `vault/wiki/` document.

## Kinds of Support

| Need | Where to go |
|---|---|
| Setup / local dev issue | `DEVELOPMENT_WORKFLOW.md`, then open an issue with the error and steps to reproduce |
| Bug report | Open an issue describing expected vs. actual behavior, and steps to reproduce |
| Feature request | Open an issue; if it touches frozen architecture, expect it to be routed through the ADR process (`ARCHITECTURE_OVERVIEW.md`) |
| Security vulnerability | Follow the private reporting process in `SECURITY.md` — do not open a public issue |
| Editorial question or correction | Follow `vault/wiki/EDITORIAL_PRINCIPLES.md`'s review pathway |
| Governance or canonical-knowledge dispute | `vault/wiki/DECISION_PROCESS.md` §5 (Escalation) |
| Code of Conduct concern | Report per `CODE_OF_CONDUCT.md` §Reporting |

## Response Expectations

Prismara is a stewardship-driven, long-term project rather than a commercially staffed product;
response times are best-effort. Security reports (`SECURITY.md`) are prioritized above all other
support requests.

## What to Include in a Report

- What you were trying to do.
- What happened instead.
- Steps to reproduce, if applicable.
- Environment details (browser, OS) for UI issues; Node/npm version for build issues.
- Relevant logs (PocketBase errors via the operational visibility described in
  `PRODUCTION_READINESS.md` §5, or browser console output) — with any secret values redacted.

## Contributing Fixes Yourself

If you're able to fix the issue yourself, see `FIRST_CONTRIBUTION.md` — pull requests are welcome
and are the fastest path to resolution.
