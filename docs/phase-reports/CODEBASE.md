# Prismara Codebase Map

Prismara is a wisdom cultivation platform built on React + PocketBase, designed to cultivate authentic human understanding through music, reflection, and dialogue. The repository contains canonical philosophy documentation, React application code, PocketBase schema and migrations, and deployment infrastructure.

| Service | Purpose | Key Files |
|---------|---------|-----------|
| **web** | React SPA frontend; music-first interface; wisdom cultivation experience | `apps/web/src/`, `apps/web/public/`, build config |
| **pb** | PocketBase backend; schema, migrations, API; wisdom data persistence | `pb_migrations/`, `pb_schema/`, `pb_hooks/` |
| **docs** | Canonical philosophy, architecture, operations, governance | `docs/` hierarchy |

## apps/web

React application; music-first wisdom cultivation interface.

- `src/components/` — React components; Music, Explore, Discover, Reflect, Connect, Contribute
- `src/pages/` — Page components; home, explore, discover, listen, reflect, connect, contribute
- `src/hooks/` — Custom React hooks; PocketBase integration, state management, resonance tracking
- `src/utils/` — Utility functions; API clients, data transformation, wisdom engine helpers
- `src/styles/` — CSS/SCSS; design system, responsive layout, music-first aesthetics
- `src/App.jsx` — Root component; routing, layout, experience orchestration
- `src/index.jsx` — Entry point
- `public/` — Static assets; music files, images, metadata
- `package.json` — Dependencies, scripts, build configuration
- `.env.example` — Environment variable template
- `vite.config.js` — Vite build configuration
- `tailwind.config.js` — Tailwind CSS configuration

Routes: `/` (home), `/explore` (knowledge exploration), `/discover` (discovery interface), `/listen` (music integration), `/reflect` (reflection space), `/connect` (relationship exploration), `/contribute` (community contributions), `/api/*` (API endpoints)

## apps/pb

PocketBase backend; schema, migrations, API hooks, wisdom data persistence.

- `pb_migrations/` — Database migrations; schema evolution, data transformations
- `pb_schema/` — Collection definitions; wisdom entries, reflections, connections, contributions
- `pb_hooks/` — Server-side hooks; validation, enrichment, event handling
- `pb_config.json` — PocketBase configuration; infrastructure, DO NOT edit without coordination
- `.env.example` — Environment variables for PocketBase

## docs

Canonical philosophy, architecture, operations, governance documentation.

- `docs/architecture/` — Technical architecture; React structure, PocketBase schema, API design, deployment
- `docs/philosophy/` — Canonical philosophy; wisdom cultivation, experience design, living culture, resonance principles
- `docs/operations/` — Operations guides; deployment, monitoring, maintenance, incident response
- `docs/governance/` — Governance and stewardship; contribution guidelines, decision-making, community standards
- `docs/knowledge/` — Knowledge base; wisdom concepts, cultivation practices, learning resources
- `docs/phase-reports/` — Phase completion reports; Phase XIX–XXII canonical work, foundation freeze, reflection assessments
- `docs/transmission-i/` — Transmission I audit and migration strategy; repository audit, proposed structure, migration plan, GitHub organization, deployment integration, risk mitigation, conventions, conclusion

## Root

- `README.md` — Project overview; Prismara vision, quick start, key links
- `CODEBASE.md` — This file; codebase map for agent context
- `.gitignore` — Git ignore patterns
- `.env.example` — Root environment template
- `package.json` — Monorepo root; workspace configuration, shared scripts
- `REPOSITORY_AUDIT_REPORT.md` — Transmission I: complete audit of current state, strengths, weaknesses, opportunities, risks
- `PROPOSED_REPOSITORY_STRUCTURE.md` — Transmission I: final recommended directory structure, documentation hierarchy, asset organization
- `MIGRATION_STRATEGY.md` — Transmission I: step-by-step migration plan, immediate/soon/later actions, rationale
- `GITHUB_ORGANIZATION.md` — Transmission I: GitHub repository setup, branch strategy, collaboration workflow, release management
- `DEPLOYMENT_INTEGRATION.md` — Transmission I: GitHub-to-Hostinger connection, deployment workflow, environment management, rollback procedures
- `RISK_MITIGATION.md` — Transmission I: identified risks, mitigation strategies, verification checklist, rollback plan
- `REPOSITORY_CONVENTIONS.md` — Transmission I: naming conventions, commit standards, documentation standards, code organization standards
- `TRANSMISSION_I_CONCLUSION.md` — Transmission I: summary of audit findings, recommended migration path, timeline, success criteria
