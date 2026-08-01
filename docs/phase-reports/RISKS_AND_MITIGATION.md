# Risks and Mitigation

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Secrets (`.env`, Stripe keys) accidentally committed to GitHub | Medium | Critical | `.gitignore` in place **before** first commit (`IMMEDIATE_IMPLEMENTATION.md` step 2); pre-commit review of the initial push diff; consider a secret-scanning GitHub Action. |
| Hostinger and GitHub `main` drift apart (Horizons edits not pushed back) | Medium | High | Adopt the "no change is real until it's on `main`" rule in `DEPLOYMENT_WORKFLOW.md`; periodically diff the Hostinger workspace against `main` during early adoption. |
| PocketBase runtime data (`pb_data/*.db`) mistaken for something to sync/commit | Low | High (could overwrite live data) | Explicitly excluded in `.gitignore`; documented as environment-local, never version-controlled. |
| CI build passes but Hostinger production behaves differently (env/config divergence) | Medium | Medium | Keep `.env.example` files as the single documented contract for required variables; CI should fail loudly if a required var is absent rather than silently using a fallback. |
| Manual deploy step (`git pull` on Hostinger) forgotten after a merge | Medium | Medium | Short-term acceptable risk; document the step prominently in `DEPLOYMENT_WORKFLOW.md`; revisit automation once this causes a real incident, per `INTENTIONAL_DELAYS.md`. |
| Contributors edit platform-owned/read-only files (visual editor, `.eslintrc*`, `pocketbase` binary) expecting version control to "own" them | Low | Low | `HOSTINGER_PLACEMENT.md` and `GITHUB_SETUP.md` explicitly call out these files as tracked-but-platform-managed; PR review catches accidental edits. |
| Migration files applied out of order across environments (Hostinger ahead of / behind GitHub `main`) | Low | High | Existing discipline already requires migrations only via `pb_migrations/*.js`, never live API — this property is preserved unchanged, so the same ordering guarantees apply once GitHub is added. |
| Repository made public prematurely, exposing internal governance/incident history | Low | Medium | Kept private by default per `GITHUB_SETUP.md`; explicit go/no-go step listed in `INTENTIONAL_DELAYS.md`. |
| Overengineering the transition (multi-repo split, premature CD automation) undermines "minimal disruption" priority | Medium | Medium | `REPOSITORY_STRATEGY.md` and `INTENTIONAL_DELAYS.md` explicitly rule these out for now; revisit only when a concrete pain point justifies the added complexity. |
