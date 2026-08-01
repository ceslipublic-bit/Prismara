# PRISMARA — Maintenance Schedule

The concrete recurring calendar implementing `OPERATIONS.md`. Frequencies are recommendations
sized to a small-team, stewardship-driven project (per `SUPPORT.md` "best-effort" posture); adjust
to actual maintainer capacity without changing the underlying practice.

## Daily

| Task | Reference |
|---|---|
| PocketBase `pb_data` snapshot (automated, hosting-level) | `BACKUP_STRATEGY.md` §2 |
| Passive monitoring: confirm no "Sanctuary Unavailable" reports / uptime alert firing | `OPERATIONS.md` §1 |

## Weekly

| Task | Reference |
|---|---|
| Review pending Resonance Engine submissions at `/admin/resonance` | `OPERATIONS.md` §5 |
| Scan PocketBase error log (`get_pocketbase_errors`-equivalent) for new entries | `OPERATIONS.md` §1 |
| Triage new issues/discussions against `SUPPORT.md` categories | `SUPPORT.md` |

## Monthly

| Task | Reference |
|---|---|
| `npm audit` across `apps/web` and `apps/api`; patch high/critical findings | `OPERATIONS.md` §3–4 |
| Review Web Vitals / performance trend (LCP in particular) | `OPERATIONS.md` §6 |
| Spot-check sitemap/robots/SEO metadata still reachable and accurate | `LAUNCH_REPORT.md` §5–7 |

## Quarterly

| Task | Reference |
|---|---|
| Test restore of a `pb_data` snapshot into a non-production instance | `BACKUP_STRATEGY.md` §"Verification", `OPERATIONS.md` §2 |
| Access review: audit Owner/Administrator/Editor role assignments | `OPERATIONS.md` §7, `ADMINISTRATION_MODEL.md` |
| Editorial content review pass for accuracy and coherence | `OPERATIONS.md` §5, `EDITORIAL_PRINCIPLES.md` |
| Long-Term Archiving snapshot, if a release was tagged this quarter | `LONG_TERM_ARCHIVING.md` "Recommended Cadence" |

## Annually / As-Needed (event-driven, not calendar-driven)

| Task | Trigger |
|---|---|
| PocketBase binary update | New PocketBase release with relevant fixes — review release notes first (`SECURITY.md`) |
| Credential rotation | Any suspected compromise, or provider-recommended rotation window (`DISASTER_RECOVERY.md` Scenario 4) |
| Governance review | Only via the amendment process in `vault/wiki/DECISION_PROCESS.md` §Amendment — never on a fixed calendar |
| Architecture Decision Record | Only when a frozen item genuinely needs to change (`ARCHITECTURE_OVERVIEW.md`) |

## Release-Triggered (tied to `RELEASE_PROCESS.md`, not the calendar)

- Pre-deployment verification checklist (`DEPLOYMENT_CHECKLIST.md` §1) before every release.
- Post-deployment verification checklist (`DEPLOYMENT_CHECKLIST.md` §3) after every release.
- `CHANGELOG.md` updated and a Git tag cut per `RELEASE_PROCESS.md`.

## Ownership

Every recurring task above is performed by a human holding the appropriate role in
`ADMINISTRATION_MODEL.md`. AI may prepare checklists, draft summaries of findings, or flag
anomalies ahead of a scheduled review, but the review and any resulting action is always
human-executed and human-attributed, per `AI_COLLABORATION_PROTOCOL.md`.
