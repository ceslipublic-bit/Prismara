# Repository Conventions

*Transmission I — Canonical Repository Audit & Migration*

This document defines the conventions that govern how code is written, how commits are made, how documentation is structured, and how the repository is organized. These conventions exist to make Prismara **understandable by future contributors and future AI systems**, and to keep the repository coherent across decades of collaborative evolution.

---

## Philosophy

Conventions serve Prismara's core values: clarity, authenticity, and long-term coherence. A convention that improves readability without adding ceremony is worth keeping. A convention that adds complexity without clarity benefit is not. When in doubt, prefer the simpler, more readable approach.

---

## Naming Conventions

### Files and directories

| Category | Convention | Example |
|---|---|---|
| React components | PascalCase `.jsx` | `KnowledgePathCard.jsx` |
| React pages | PascalCase, `Page` suffix, `.jsx` | `PhilosophyPage.jsx` |
| React contexts | PascalCase, `Context` suffix, `.jsx` | `AudioPlayerContext.jsx` |
| React hooks | camelCase, `use` prefix, `.jsx` | `useKnowledgePaths.jsx` |
| Utilities / services | camelCase `.js` | `entityResolver.js` |
| PocketBase migrations | `<timestamp>_<description>.js` | `1785000000_add_bookmarks.js` |
| PocketBase hooks | `<name>.pb.js` | `send-welcome-email.pb.js` |
| Express routes | kebab-case `.js` | `knowledge-graph.js` |
| Root documentation | SCREAMING_SNAKE_CASE `.md` | `ARCHITECTURE_OVERVIEW.md` |
| docs/ subdocuments | SCREAMING_SNAKE_CASE `.md` | `DEPLOYMENT.md` |
| Build scripts | kebab-case `.mjs` or `.js` | `generate-graph.mjs` |
| GitHub workflow files | kebab-case `.yml` | `ci.yml` |

### Component and variable naming

- **React components:** PascalCase always
- **Variables and functions:** camelCase
- **Constants:** SCREAMING_SNAKE_CASE for module-level constants, camelCase for local constants
- **CSS classes:** Tailwind utility classes only; no custom CSS classes except those defined in `index.css` `@layer components` or `@layer utilities`

### Branch naming

```
feature/<short-slug>      New features
fix/<short-slug>          Bug fixes
docs/<short-slug>         Documentation only
migration/<short-slug>    PocketBase schema changes
hotfix/<short-slug>       Urgent production fixes
```

Use hyphens. No underscores. No spaces. Short enough to read at a glance.

---

## Commit Message Standards

Prismara follows the [Conventional Commits](https://www.conventionalcommits.org/) specification. This produces a machine-readable history that AI systems and future contributors can understand without reading every diff.

### Format

```
<type>(<scope>): <short description>

[optional body — explain WHY, not just WHAT]

[optional footer — Breaking changes, closes #issue]
```

### Types

| Type | When to use |
|---|---|
| `feat` | A new feature visible to users |
| `fix` | A bug fix |
| `docs` | Documentation changes only |
| `chore` | Build, tooling, dependency updates |
| `style` | Formatting, whitespace (no logic change) |
| `refactor` | Code restructuring (no behavior change) |
| `perf` | Performance improvements |
| `test` | Adding or updating tests |
| `migration` | PocketBase schema migration |
| `phase` | Canonical philosophy or architectural phase deliverable |

### Scope (optional but encouraged)

The scope names the area of the codebase affected:
`web`, `api`, `pocketbase`, `docs`, `philosophy`, `graph`, `player`, `checkout`, `auth`, `ci`

### Examples

```
feat(web): add knowledge path navigation component

Implements the guided journey experience from KNOWLEDGE_PATHS.md.
Three paths: Philosophy → Music → Culture, Science → Arts → Philosophy,
and user-defined custom path builder.

fix(player): prevent double-play on mobile track tap

On iOS, tapping a track triggered both the touch and click events,
causing the track to start then immediately pause. Added a touch-handling
debounce to resolve.

docs(architecture): consolidate three architecture documents into one

ARCHITECTURE.md and ARCHITECTURE_PRINCIPLES.md absorbed into
ARCHITECTURE_OVERVIEW.md. Originals archived under docs/phase-reports/.

migration(pocketbase): add bookmarks collection

Allows authenticated users to save tracks and articles.
Schema: user_id (relation), entity_type (select), entity_id (text),
created (autodate).

phase: Transmission I — Repository Audit & Migration Strategy

Eight deliverables completing the canonical repository audit.
No application code changes. Documentation and planning only.
```

### Commit message rules

- **First line:** ≤ 72 characters, imperative mood ("add" not "added", "fix" not "fixed")
- **Body:** explain the motivation, not the mechanics. The diff shows what changed; the body says why.
- **Never include:** secrets, credentials, or PII in commit messages
- **AI-assisted sessions:** note context ("AI-assisted session, human-reviewed and approved")

---

## Documentation Standards

### Structure

Every document in `docs/` and at the root should have:
1. A clear H1 title
2. A brief provenance line (`*Phase XX — Title*` or `*Transmission I — ...*`) for traceability
3. A brief opening statement of purpose (what this document is and why it exists)
4. Organized sections with H2/H3 headings
5. A closing thought or summary where appropriate

### Canonical vs. archival distinction

Every document should be classifiable as one of:
- **Canonical** — current authoritative reference for a topic; kept up to date
- **Historical** — a record of a specific phase or decision; not updated, lives in `docs/phase-reports/`

When a document transitions from canonical to historical (because it has been superseded), add a note at the top:

```markdown
> **Archived.** This document has been superseded by [REPLACEMENT_DOCUMENT.md](../architecture/REPLACEMENT_DOCUMENT.md).
> It is preserved here as a historical record of Phase XX.
```

### Cross-references

Use relative paths for internal links:
```markdown
See [Architecture Overview](../architecture/ARCHITECTURE_OVERVIEW.md) for context.
```

Avoid linking to absolute paths that include the workspace path — they will break in any other environment.

### Language and tone

Prismara's documentation voice is:
- **Clear and direct** — one idea per sentence where possible
- **Authoritative but humble** — confident about what is known, honest about what is open
- **Timeless where possible** — avoid "currently" and "at the moment" in canonical documents; use specific version references instead
- **Free of jargon** — any technical term should either be self-evident from context or defined on first use

---

## Code Organization Standards

### React components

- One component per file
- Co-locate the component with its primary consumer if it is used in only one place; move to `components/` when used in two or more places
- Props should be destructured at the function signature level
- No hardcoded strings visible to users — editorial content lives in `editorialContent.js`
- Every page component includes a `<Helmet>` block with title and meta description

### PocketBase migrations

- One schema change per migration file (prefer atomicity)
- Timestamp prefix must be later than all existing migration timestamps
- Migration file must be committed in the same PR as the code that depends on the new schema
- Never modify an applied migration; write a new forward migration instead
- Migration description in the filename must be readable English: `add_bookmarks_collection`, not `m_001`

### Express routes

- One concern per route file
- Keep route handlers thin — extract business logic into `utils/` or `adapters/`
- Every route that requires authentication must use the `pocketbase-auth` middleware
- Validate inputs at the route level; never trust client data

### Knowledge services

The 10 knowledge services in `apps/web/src/services/` are **stateless and deterministic**. Maintain this property:
- No side effects
- No external API calls
- Input: canonical content and/or graph data
- Output: derived data

Do not add stateful behavior to the knowledge services layer.

---

## Pull Request Standards

Every PR should:
- Have a clear title following the commit message convention
- Include a brief description of what changed and why
- Reference any related documentation, issue, or phase
- Not include unrelated changes
- Not include changes to platform-owned files (unless explicitly authorized)
- Include a migration file if the PR changes the PocketBase schema
- Include SEO metadata (`<Helmet>`) if the PR adds a new routed page
- Pass CI (lint + build) before requesting review

---

## What These Conventions Are Not

These conventions are not a bureaucratic overhead. They exist to answer one question cleanly: **"Can someone who has never seen this project understand this change in 60 seconds?"**

If a convention does not serve that goal, it should be questioned.

---

*Conventions are the invisible infrastructure that allows a project to outlive its original contributors. They should be lightweight enough to follow naturally and clear enough that there is never a question about what the right choice is.*
