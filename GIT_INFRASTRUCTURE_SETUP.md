# Git Infrastructure Setup

*Transmission II — Foundation Migration Phase 1*

---

## .gitignore Created

Location: `/.gitignore`

The `.gitignore` was created before any other git operations, per the Risk Mitigation plan. It excludes:

- `node_modules/` — all dependency trees
- `dist/` and `build/` — compiled output
- `.env`, `.env.local`, `.env.production` — all environment files at root and in `apps/api/` and `apps/web/`
- `apps/pocketbase/pb_data/` and `pb_data/` — runtime database (NEVER commit)
- `*.log` — all log files
- `.DS_Store`, `Thumbs.db` — OS-generated files
- `.idea/`, `.vscode/` — editor configuration
- `*.tar.gz`, `*.zip` — archive/export files
- `coverage/` — test coverage output

**Critical exclusions verified present:**
- [x] `apps/api/.env` and `apps/api/.env.production`
- [x] `apps/pocketbase/pb_data/`
- [x] `node_modules/`
- [x] `dist/`

---

## CONTRIBUTING.md Status

`CONTRIBUTING.md` was already present at root from prior phases. It is retained as-is and continues to serve as the contribution guide.

---

## LICENSE Status

`LICENSE` was already present at root from prior phases. It is retained unchanged.

---

## GitHub Templates Created

### .github/workflows/ci.yml
Lint + build CI pipeline. Triggers on every push to `main` and every PR against `main`.

Steps:
1. `actions/checkout@v4`
2. `actions/setup-node@v4` with `.nvmrc` Node version pin
3. `npm ci` — clean install from lockfile
4. `npm run lint` — ESLint across `apps/web` and `apps/api`
5. `npm run build` — Vite production build

### .github/PULL_REQUEST_TEMPLATE.md
Structured checklist for every PR including:
- Summary field
- Type of change classification
- CI, secrets, migration, route, and platform-file checklist

### .github/ISSUE_TEMPLATE/bug_report.md
Structured bug report template with description, reproduction steps, expected/actual behavior, and environment fields.

### .github/ISSUE_TEMPLATE/content_proposal.md
Knowledge and content proposal template with proposal, motivation, and resonance fields.

---

## Repository Metadata (For GitHub Setup)

When creating the GitHub repository, use these values:

| Setting | Value |
|---|---|
| Name | `prismara` |
| Visibility | Private initially |
| Default branch | `main` |
| Topics | `knowledge-platform`, `music`, `philosophy`, `pocketbase`, `react`, `vite` |
| Description | A canonical knowledge platform built to preserve knowledge, reveal relationships, and cultivate wisdom. |

**Do not** initialize with a README, `.gitignore`, or license — the local repository contains everything.

---

## First Commit Procedure

When ready to initialize git (Phase 1 completion step):

```bash
cd /home/u845694530/websites/W0zIkWdGF/public_html

git init
git add .
git status   # Review carefully — verify no .env or pb_data/ files appear
git diff --cached --name-only | grep -E "\.env|pb_data|node_modules" && echo "STOP: unsafe files staged" || echo "Safe to commit"
git commit -m "chore: initialize repository — v1.0-foundation baseline

Transmission II: first commit establishes the complete Prismara foundation.
Architecture frozen at Version 1.0 (Phase XIX). Documentation organized
into docs/ hierarchy per Transmission I plan. Git infrastructure in place.
No secrets committed. pb_data/ excluded."

git tag -a v1.0-foundation -m "Version 1.0 Foundation — Phase XIX architecture freeze"
git remote add origin https://github.com/<org>/prismara.git
git push -u origin main
git push origin v1.0-foundation
```

---

## Branch Protection (After GitHub Push)

Enable on `main` via GitHub → Settings → Branches:
- Require pull request before merging
- Require at least 1 approving review
- Require status checks to pass (ci / lint-and-build)
- Do not allow direct push to `main`
- Do not allow force pushes
