# Long-Term Archiving

`BACKUP_STRATEGY.md` covers operational recovery (days to weeks). This document covers
preserving Prismara's canonical knowledge and history over years to decades, independent of any
current hosting provider, tool, or maintainer.

## What Must Survive Long-Term

1. **Canonical editorial content** — the philosophy, culture, arts, science, and mission content
   that is Prismara's reason for existing.
2. **Governance documents** — `PRISMARA_MANIFESTO.md` and its implementing documents, which
   record why decisions were made, not just what the content is.
3. **Full Git history** — the record of how the canon evolved, who changed what, and when.
4. **Architecture Decision Records** — the rationale behind structural choices, so a future
   maintainer understands why, not just what.
5. **The Semantic Knowledge Graph exports** (`graph.json`, `graph.jsonld`, etc.) as a point-in-time
   snapshot of the platform's structured knowledge, independent of the live database.

## Archiving Principles

- **Plain formats over proprietary ones.** Editorial content is plain JS data; governance and
  documentation are Markdown; graph exports are JSON/JSON-LD/CSV/NDJSON. All are readable without
  Prismara's own tooling, and all are readable decades from now with nothing more than a text
  editor.
- **No single point of failure.** The canonical Git remote should not be the only durable copy —
  periodic full-repository archives (excluding secrets, `node_modules/`, `pb_data/`, `dist/`)
  should be stored in at least one independent, offline-capable location (e.g., cold storage,
  a second Git remote, or an archival service).
- **Archive is read-only.** A long-term archive snapshot is never the working copy — it exists to
  be restored *from*, not edited in place.
- **Human-readable without the running application.** Anyone should be able to open the
  archived `editorialContent.js` or a `graph.jsonld` export in a text editor and understand
  Prismara's canon without needing PocketBase, Express, or React running.

## Recommended Cadence

- **Full repository archive** (code + content + governance + docs, excluding secrets and
  generated/build artifacts): at each tagged release (see `RELEASE_PROCESS.md`), retained
  indefinitely.
- **Knowledge Graph export snapshot**: at each tagged release, alongside the repository archive.
- **PocketBase operational data**: retained per `BACKUP_STRATEGY.md`'s operational window; long-
  term retention of operational data (as opposed to canonical content) is a stewardship decision,
  not an architectural requirement — canonical knowledge does not depend on it surviving.

## Where Archives Live

Archives must **never** be written into any web-servable directory (see the standing rule in
`MIGRATION_GUIDE.md` §2 following the historical incident recorded in
`SECURITY_INCIDENT_VERIFICATION.md`). Store them outside the deployed application tree — in a
dedicated archival storage location, cold storage, or an independent Git remote/mirror.

## Succession

If stewardship of Prismara passes to a new maintainer or institution, the long-term archive
(repository + governance + graph exports) is the complete handoff package — no proprietary
tooling, account, or platform access is required to inherit and continue the project, consistent
with `PRISMARA_MANIFESTO.md` §5 and `INDEPENDENCE_DECLARATION.md`.
