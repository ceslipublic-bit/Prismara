# Release Process

How a Prismara change goes from merged commit to a tagged, deployed release.

## 1. Determine the Version Bump

Using `VERSIONING.md`, decide whether the accumulated merged changes since the last release
constitute a MAJOR, MINOR, or PATCH bump. When in doubt, prefer the smaller bump unless a
frozen architecture item or backward compatibility was affected.

## 2. Update the Changelog

Add a new top entry to `CHANGELOG.md` under the new version number and today's date, listing:

- **Added** — new features, pages, services, content.
- **Changed** — backward-compatible modifications to existing behavior.
- **Fixed** — bug fixes.
- **Deprecated / Removed** — anything scheduled for or subject to removal (MAJOR only).
- **Security** — any security-relevant fix (cross-reference `SECURITY.md` if applicable).

## 3. Pre-Release Verification

Run the checklist in `DEPLOYMENT_CHECKLIST.md` §1 (Pre-Deployment Verification) in full:
clean install, successful build, passing lint, migrations apply cleanly, all routes and language
variants verified locally.

## 4. Tag the Release

```bash
git tag -a vMAJOR.MINOR.PATCH -m "Release vMAJOR.MINOR.PATCH"
git push origin vMAJOR.MINOR.PATCH
```

The tagged commit is the permanent, reproducible reference point for this release.

## 5. Deploy

Follow `DEPLOYMENT_CHECKLIST.md` §2 (Deployment Steps) against the tagged commit.

## 6. Post-Release Verification

Run `DEPLOYMENT_CHECKLIST.md` §3 (Post-Deployment Verification) against the live deployment.

## 7. Archive

At each tagged release, take a Long-Term Archiving snapshot per `LONG_TERM_ARCHIVING.md`
("Recommended Cadence").

## 8. Announce (Optional)

For releases with user-visible or contributor-visible impact, note the release in any community
channel described in `SUPPORT.md`.

## Hotfixes

A PATCH-level fix for a production-impacting bug may skip ahead of an in-progress MINOR/MAJOR
release: branch from the last release tag, fix, verify, tag, and deploy immediately, then merge
the hotfix branch back into the main development line so it isn't lost in the next release.

## Architectural (MAJOR) Releases

A MAJOR release that stems from an accepted ADR must:

1. Link the ADR(s) in the `CHANGELOG.md` entry.
2. Update `ARCHITECTURE_OVERVIEW.md` and, if warranted, declare a new Architecture Version per
   `VERSIONING.md` §"Architecture Version".
3. Follow the Rollback Procedures in `DEPLOYMENT_CHECKLIST.md` §4 with extra care, given the
   larger blast radius of an architectural change.
