# PRISMARA — PHASE XVI: Repository Health

**Status:** Verification and documentation only. No governance, code, or architecture changed.

---

## 1. Branch Protection

- **Recommended policy:** `main` protected — no direct pushes, required PR review (at least one
  human approval per `AI_WORKFLOW.md`), required green `npm run lint` and `npm run build` checks
  before merge.
- **Status:** ⚠️ Branch protection is a Git-hosting-platform setting (e.g., GitHub/GitLab
  repository settings), not a file in this repository, and cannot be configured from within the
  codebase. **Action for a human maintainer:** enable protection rules on `main` at the hosting
  provider matching `CONTRIBUTING.md` §"Branch strategy" and `AI_WORKFLOW.md` step 6.

## 2. Release Tags

- **Policy:** `vMAJOR.MINOR.PATCH` tags per `RELEASE_PROCESS.md` §4, cut at each release
  milestone. `CHANGELOG.md` currently documents `1.0.0` (Phase XV) with `[Unreleased]` entries
  accumulating since.
- **Status:** ⚠️ No Git tags have been confirmed cut yet for `v1.0.0`. **Action:** tag the current
  `main` commit as `v1.0.0` (or the next appropriate version per `VERSIONING.md`) once this Phase
  XVI documentation lands, per `RELEASE_PROCESS.md` §4.

## 3. Semantic Versioning

- **Status:** ✅ `VERSIONING.md` establishes SemVer 2.0.0 for application releases and a separate
  Architecture Version (currently 1.0, frozen). `CHANGELOG.md` follows Keep a Changelog format
  consistent with this policy.

## 4. Issue Templates

- **Status:** ⚠️ Not present in this repository. **Recommended action:** add
  `.github/ISSUE_TEMPLATE/bug_report.md` and `.github/ISSUE_TEMPLATE/feature_request.md`
  referencing the categories already defined in `SUPPORT.md` ("Kinds of Support" table), so
  issue intake matches the existing support taxonomy without inventing a new one.

## 5. Pull Request Templates

- **Status:** ⚠️ Not present. **Recommended action:** add `.github/PULL_REQUEST_TEMPLATE.md`
  mirroring the existing "Pull request checklist" already documented in `CONTRIBUTING.md`, so the
  template and the written policy never drift apart.

## 6. Discussion Templates

- **Status:** ⚠️ Not present. **Recommended action:** if the hosting platform's Discussions
  feature is enabled, add categories aligned with `SUPPORT.md` (Setup/Dev, Bug Reports, Feature
  Requests, Editorial, Governance) and `vault/wiki/DECISION_PROCESS.md` (for governance/escalation
  threads).

## 7. Contribution Templates

- **Status:** ✅ Substantively covered by existing documentation: `CONTRIBUTING.md` (conventions,
  PR checklist), `FIRST_CONTRIBUTION.md` (step-by-step first change), `HUMAN_CONTRIBUTING.md` and
  `AI_CONTRIBUTING.md` (role-specific contribution guidance). No new file is required; platform
  template files (Section 4–6 above) should simply link back to these rather than duplicate them.

## Note on Scope

Items marked ⚠️ above (branch protection, release tags, issue/PR/discussion template files) live
either in hosting-platform settings or in a `.github/` directory that does not yet exist in this
repository. Creating `.github/` template files is an additive, non-architectural, documentation
change consistent with `ARCHITECTURE_OVERVIEW.md` §"What Is Explicitly Not Frozen" and can be
actioned by a human maintainer at their discretion; it is recorded here as a recommendation rather
than performed automatically, since repository/platform settings are outside this environment's
reach and creating template files was not explicitly requested as an application change.

## Summary Table

| Check | Status |
|---|---|
| Branch protection | ⚠️ Requires hosting-platform configuration |
| Release tags | ⚠️ Requires tagging `v1.0.0`+ |
| Semantic versioning | ✅ Policy established (`VERSIONING.md`) |
| Issue templates | ⚠️ Recommended, not yet created |
| PR templates | ⚠️ Recommended, not yet created |
| Discussion templates | ⚠️ Recommended, not yet created |
| Contribution templates | ✅ Covered by existing docs |
