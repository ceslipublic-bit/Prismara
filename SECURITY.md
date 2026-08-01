# Security Policy

## Supported versions

Prismara Quest is under active development. Security fixes are applied to the latest release on `main`. There is no long-term-support branch at this time.

| Version | Supported |
|---|---|
| `main` (latest) | ✅ |
| Older tagged releases | ⚠️ Best-effort only |

## Reporting a vulnerability

If you discover a security vulnerability in Prismara Quest (application code, PocketBase rules/hooks, Express API, or deployment configuration):

1. **Do not open a public GitHub issue.**
2. Report it privately to the maintainers listed in `CODEOWNERS`.
3. Include: affected route/file, reproduction steps, potential impact, and (if known) a suggested fix.
4. Expect an initial acknowledgment within 5 business days.

## Known historical incident (remediated)

An earlier project export archive (`prismara-export.tar.gz`) was briefly publicly downloadable and contained an `apps/api/.env` file with live Stripe and PayPal credentials. The archive was deleted immediately upon discovery. **Any credentials that were ever present in a publicly accessible export must be treated as compromised and rotated** — this applies retroactively regardless of when this policy was introduced. Current export tooling (`scripts/export-project.sh`) explicitly excludes all `.env*` files and provides `.env.example` templates instead; verify this exclusion remains in place before running or re-enabling any export process.

## Secrets handling

- Never commit `.env`, `.env.local`, or any file containing live API keys, tokens, or credentials.
- `apps/api/.env.example`, `apps/web/.env.example` (when present), and `.env.local.example` document required variables without real values — keep these current whenever a new secret is introduced.
- PocketBase, Stripe, and PayPal credentials must be stored via the hosting environment's secret/environment-variable mechanism in production, never hardcoded in source.
- Never hardcode user login credentials (email/password pairs) anywhere in shipped frontend or backend code.

## PocketBase access rules

- All collection access rules are defined in `apps/pocketbase/pb_migrations/*` and must never be changed by direct API calls at runtime.
- Admin-only collections (`articles`, `donations` write, `payment_*`, audit/backup collections) enforce `@request.auth.role = 'admin'` — review any rule change carefully, since a misconfigured rule can expose financial or personal data.

## Dependency hygiene

- Run `npm audit` periodically across all workspaces (`apps/web`, `apps/api`) and address high/critical findings promptly.
- Keep PocketBase itself updated via its own `update` script (`apps/pocketbase/package.json`), reviewing release notes for security-relevant fixes before upgrading production.

## Scope

This policy covers the Prismara Quest monorepo (`apps/web`, `apps/api`, `apps/pocketbase`) and its deployment configuration as described in `DEPLOYMENT.md`. It does not cover third-party services (Stripe, PayPal, Hostinger infrastructure) beyond how this project integrates with them.
