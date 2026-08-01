# Immediate Implementation

Steps that can and should happen now, with minimal risk, no code changes, no downtime.

1. **Initialize git** in the current workspace (`git init` if not already a repo) and commit the
   current tree as the baseline (`v1.0-foundation`).
2. **Add `.gitignore`** per `GITHUB_SETUP.md` before the first commit — critical to avoid
   committing `.env`, `pb_data/`, or `node_modules/`.
3. **Create the private GitHub repository** and push `main` as the first commit, tagged
   `v1.0-foundation`.
4. **Rotate/verify secrets are excluded** — confirm `apps/api/.env` is untracked; double-check no
   historical Stripe key text (already redacted per `STRIPE_CREDENTIAL_UPDATE.md`) is being
   committed anywhere in the pushed tree.
5. **Add branch protection** on `main` (PR required, no direct pushes).
6. **Add a minimal CI workflow** (`.github/workflows/ci.yml`) running `npm ci && npm run lint &&
   npm run build` — this alone catches the majority of regressions before they reach Hostinger.
7. **Document the workflow** by linking this Phase XX document set from `README.md`'s
   documentation index (a one-line addition, not a rewrite).

None of these steps touch `apps/web`, `apps/api`, or `apps/pocketbase` application code, and none
requires Hostinger downtime — the live site keeps running throughout.
