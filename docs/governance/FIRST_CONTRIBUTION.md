# Your First Contribution to Prismara

This is a practical, step-by-step guide for making a first change — whether you're human or an
AI system operating under `AI_WORKFLOW.md`.

## 1. Set Up Locally

```bash
git clone <remote> && cd <repo>
npm install
cp .env.local.example .env.local
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
npm run dev
```

This starts the frontend (port 3000), the Express API (port 3001), and PocketBase (port 8090)
together. See `DEVELOPMENT_WORKFLOW.md` for full detail.

## 2. Pick a Kind of Change

| You want to... | Start here |
|---|---|
| Fix a typo or wording in a page | `apps/web/src/content/editorialContent.js` (editorial act — see `EDITORIAL_PRINCIPLES.md`) |
| Fix a UI bug or style | `apps/web/src/pages/*`, `apps/web/src/components/*` |
| Add a knowledge-graph relationship type | `apps/web/src/knowledge/graphBuilder.js` (architectural — needs an ADR, see `ARCHITECTURE_DECISIONS.md`) |
| Add a PocketBase collection or field | `apps/pocketbase/pb_migrations/*.js` (migration file, never a runtime API call) |
| Add a third-party integration | `apps/api/src/*` |
| Improve documentation | The relevant root `.md` or directory `README.md` |

## 3. Branch

```bash
git checkout -b feature/<short-name>   # or fix/<short-name>, docs/<short-name>
```

One logical change per branch. Small, reviewable commits with clear messages.

## 4. Make the Change

- Keep changes inside the correct architectural layer (see `ARCHITECTURE_OVERVIEW.md`).
- Never mutate PocketBase schema through the running API — only through a new migration file.
- Never commit secrets (`.env*`), `dist/`, `node_modules/`, `pb_data/`, or export archives.
- JSX files use the `.jsx` extension. Add dependencies at the workspace level
  (`npm install <pkg> --workspace apps/web`), never by hand-editing `package.json`.

## 5. Verify

```bash
npm run lint
npm run build
```

- Confirm the change doesn't alter routes, translations, or SEO output unless that was the intent.
- If you touched the knowledge graph, rebuild twice and confirm `graph.json` is byte-identical
  (determinism guard — see `DEVELOPMENT_WORKFLOW.md` §6).

## 6. Open a Pull Request

- Describe what changed and why, referencing any relevant governance or architecture document.
- If the change is architectural (see `ARCHITECTURE_OVERVIEW.md` for the definition), attach or
  link an Architecture Decision Record per `vault/wiki/ARCHITECTURE_DECISIONS.md`.
- A human reviewer must approve and merge — see `AI_WORKFLOW.md` if you are an AI system
  proposing the change.

## 7. After Merge

- Deployment follows `DEPLOYMENT_CHECKLIST.md`.
- Record the change in `CHANGELOG.md` if it is user-facing (see `RELEASE_PROCESS.md`).

## Questions?

See `SUPPORT.md` for how to ask for help, and `CODE_OF_CONDUCT.md` for how we treat each other
while doing it.
