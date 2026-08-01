# Implementation Effort

Estimates assume one person (or one AI-assisted session) doing the work, current project size,
and no architectural changes.

| Task | Effort | Notes |
|---|---|---|
| `git init` + `.gitignore` + first commit | 15–30 min | Mechanical; biggest risk is a careless first commit including secrets — review the diff before pushing. |
| Create GitHub repo, push `main`, tag `v1.0-foundation` | 15 min | One-time setup. |
| Branch protection rules on `main` | 10 min | GitHub UI configuration only. |
| Minimal CI workflow (lint + build) | 30–60 min | Straightforward given `npm run lint` / `npm run build` already work at the root. |
| PR template, issue templates, CODEOWNERS review | 30–45 min | Mostly copying/adapting content already present in `CONTRIBUTING.md`, `SUPPORT.md`, `CODE_OF_CONDUCT.md`. |
| Document + rehearse manual GitHub → Hostinger sync once | 30 min | One full dry run: merge a trivial PR, `git pull` on Hostinger, confirm `reload_app` picks it up cleanly. |
| **Total for Phase XX (steps that should happen now)** | **~2–3.5 hours** | No app downtime; can be done incrementally, doesn't block ongoing editorial/feature work. |

| Deferred task (see `INTENTIONAL_DELAYS.md`) | Estimated future effort |
|---|---|
| Automated GitHub Actions → Hostinger deploy | 2–4 hours, once Hostinger's supported deploy mechanism (Git integration or SSH/rsync target) is confirmed for this plan. |
| Dedicated staging environment | 1–2 hours, mostly Hostinger-side provisioning. |
| Public repository readiness review | 2–3 hours, content/security review pass over root docs. |

## Timeline recommendation

Do the "Immediate" column in a single sitting — it's small, low-risk, and reversible (worst case:
delete the GitHub repo and nothing about the running site changes). Everything in
`INTENTIONAL_DELAYS.md` should be scheduled only after at least one full merge-to-deploy cycle has
been exercised manually and felt reliable.
