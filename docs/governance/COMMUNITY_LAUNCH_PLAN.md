# PRISMARA — Community Launch Plan

How Prismara opens to public contributors and readers once `PRODUCTION_LAUNCH_CHECKLIST.md` is
complete. Documentation-only; describes a plan, not a code or governance change.

## 1. Public Visibility Readiness

Before making the repository public, confirm the following are present, current, and
cross-reference each other correctly (see "Public Launch — Cross-Reference Map" below):

- `LICENSE`
- `README.md`
- `CONTRIBUTING.md`
- `CODE_OF_CONDUCT.md`
- `SECURITY.md`
- `SUPPORT.md`
- `ROADMAP.md`
- `vault/wiki/PRISMARA_MANIFESTO.md`
- `vault/wiki/GOVERNANCE_INDEX.md`
- `ARCHITECTURE_OVERVIEW.md`

## 2. Public Launch — Cross-Reference Map

| Document | Points to | Confirmed |
|---|---|---|
| `README.md` | `CONTRIBUTING.md`, `CHANGELOG.md`, `DEPLOYMENT.md`, `ARCHITECTURE.md`, `SECURITY.md`, `LICENSE`, `vault/wiki/*` | ✅ |
| `CONTRIBUTING.md` | `ARCHITECTURE.md` principles, `CHANGELOG.md` | ✅ |
| `FIRST_CONTRIBUTION.md` | `DEVELOPMENT_WORKFLOW.md`, `EDITORIAL_PRINCIPLES.md`, `ARCHITECTURE_DECISIONS.md`, `SUPPORT.md`, `CODE_OF_CONDUCT.md` | ✅ |
| `SECURITY.md` | `CODEOWNERS`, `scripts/export-project.sh` exclusions | ✅ |
| `SUPPORT.md` | `SECURITY.md`, `EDITORIAL_PRINCIPLES.md`, `DECISION_PROCESS.md`, `CODE_OF_CONDUCT.md` | ✅ |
| `ROADMAP.md` | `vault/wiki/PRISMARA_AI_SEO_BLUEPRINT.md`, `PRISMARA_RENDERING_MAP.md`, `STATIC_PRERENDER_FEASIBILITY.md`, `PHASE_VII_RESONANCE_ENGINE.md` | ✅ |
| `WELCOME.md` | `vault/wiki/PRISMARA_MANIFESTO.md`, `ARCHITECTURE_OVERVIEW.md`, `FIRST_CONTRIBUTION.md`, `CODE_OF_STEWARDSHIP.md`, `CODE_OF_CONDUCT.md`, `REPOSITORY_STRUCTURE.md` | ✅ |
| `ARCHITECTURE_OVERVIEW.md` | `REPOSITORY_STRUCTURE.md`, `vault/wiki/ARCHITECTURE_DECISIONS.md`, `PRODUCTION_READINESS.md`, `DEPLOYMENT_CHECKLIST.md`, `AI_WORKFLOW.md` | ✅ |
| `vault/wiki/GOVERNANCE_INDEX.md` | All 8 governance documents + `PRISMARA_MANIFESTO.md` | ✅ |

All links above resolve to files verified present in this repository as of Phase XVI; no dangling
cross-reference was introduced by this phase.

## 3. Launch Sequence

1. Complete `PRODUCTION_LAUNCH_CHECKLIST.md` in full.
2. Set repository visibility to public at the hosting platform.
3. Enable Discussions (optional) with categories per `REPOSITORY_HEALTH.md` §6.
4. Publish a short launch announcement (optional, per `RELEASE_PROCESS.md` §8) pointing new
   visitors to `WELCOME.md` as the canonical entry point.
5. Open the repository for external issues/PRs; first-time contributor triage follows
   `SUPPORT.md`.

## 4. Onboarding Path for New Contributors

New arrivals follow this exact order, already established by existing documentation — this plan
does not create a new path, only confirms it end-to-end:

1. `WELCOME.md` — orientation.
2. `ARCHITECTURE_OVERVIEW.md` — how the system fits together.
3. `FIRST_CONTRIBUTION.md` — how to make a first change.
4. `CODE_OF_STEWARDSHIP.md` and `CODE_OF_CONDUCT.md` — how the community works together.
5. `REPOSITORY_STRUCTURE.md` — the complete file map, as needed.

## 5. Onboarding Path for New Readers (Non-Contributors)

1. The live site itself (Philosophy, Culture, Arts, Science, Music Library).
2. `README.md` for anyone curious about the project behind the site.
3. `vault/wiki/PRISMARA_MANIFESTO.md` for anyone wanting the "why".

## 6. Community Participation Modes

| Mode | Entry point | Governance |
|---|---|---|
| Read / listen / donate | The live site | N/A — public by design |
| Report a bug or ask a question | `SUPPORT.md` | Reviewed per `SUPPORT.md` response expectations |
| Propose a content or code change | `FIRST_CONTRIBUTION.md` → PR | `AI_WORKFLOW.md` / `HUMAN_CONTRIBUTING.md` review path |
| Propose a resonance/semantic link | `/admin/resonance` curation flow (if opened to submissions) | Human Editor review, `review_status: 'pending'` by default |
| Propose an architectural change | ADR under `vault/wiki/adr/` | `ARCHITECTURE_OVERVIEW.md` ADR process, human-approved |
| Raise a governance question | `vault/wiki/DECISION_PROCESS.md` §5 | Human escalation only |

## 7. Success Criteria for This Plan

Community launch is complete when: the repository is public, every cross-reference in Section 2
resolves, the onboarding paths in Sections 4–5 are confirmed walkable end-to-end by a fresh
reader, and at least one real issue/PR/discussion channel is open and monitored per
`SUPPORT.md`. All of these are read/verify actions — no code or governance change is required to
satisfy them.
