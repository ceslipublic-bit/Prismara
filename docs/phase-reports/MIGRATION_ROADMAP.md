# Migration Roadmap

Complete path from "Hostinger-only, no version control" to "GitHub-canonical, Hostinger-deployed,"
in ordered phases. No phase requires downtime; no phase changes application behavior.

## Phase XX.1 — Source Control Baseline (Immediate)

- Initialize git, `.gitignore`, first commit, tag `v1.0-foundation`.
- Create private GitHub repository, push `main`.
- Enable branch protection.

*Exit criteria:* the current working tree exists, byte-for-byte, as GitHub `main`, with no secrets
committed.

## Phase XX.2 — Continuous Integration

- Add `.github/workflows/ci.yml` (lint + build on PR and on push to `main`).
- Add PR template mirroring the existing `CONTRIBUTING.md` checklist.

*Exit criteria:* a deliberately broken PR (failing lint) is blocked from merge by CI.

## Phase XX.3 — Workflow Adoption

- Document and rehearse both contribution patterns from `DEPLOYMENT_WORKFLOW.md` (GitHub-first and
  Horizons-first-then-push).
- Perform one full real cycle: branch → PR → review → merge → manual `git pull` on Hostinger →
  confirm live.

*Exit criteria:* at least one real change has round-tripped through GitHub and landed correctly on
the live Hostinger instance.

## Phase XX.4 — Governance Alignment (documentation only)

- Add a short pointer from `README.md` and `CONTRIBUTING.md` to this Phase XX document set so new
  contributors are told GitHub is canonical from day one.
- No change to `PRISMARA_MANIFESTO.md` or frozen architecture — this phase is process, not
  governance.

*Exit criteria:* a first-time contributor can find "where do I get the code / how do I contribute"
starting from `README.md` alone.

## Phase XX.5 — Deployment Automation (deferred, optional)

- Investigate Hostinger's supported Git-based deployment or an SSH/rsync GitHub Action for this
  hosting plan.
- Implement only once Phase XX.3 has been exercised manually multiple times without incident.

*Exit criteria:* merging to `main` deploys to Hostinger without a manual `git pull` step, with a
documented rollback procedure.

## Phase XX.6 — Public Readiness (deferred, optional)

- Security/content review of all root documentation for anything not appropriate for a public
  audience.
- Flip repository visibility to public, aligned with `COMMUNITY_LAUNCH_PLAN.md`.

*Exit criteria:* explicit human sign-off that the repository is ready for public visibility.

## What never changes across all six phases

The frozen Version 1.0 architecture, the layer model, PocketBase migration discipline, and the
existing Hostinger production path (`public_html`) — this roadmap is entirely about *how source
code is tracked and synchronized*, never about *what the application does*.
