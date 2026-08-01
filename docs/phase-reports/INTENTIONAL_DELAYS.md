# Intentional Delays

Steps that are reasonable eventually but should explicitly **wait**, to avoid disruption before
the basic GitHub workflow has proven itself.

1. **Automated GitHub → Hostinger deploy pipeline.** Manual `git pull` on the Hostinger side is
   sufficient at current team size/change velocity. Automate only once manual syncing becomes a
   bottleneck — premature automation here risks breaking the platform's own restart/migration
   handling before it's well understood in combination with an external deploy hook.
2. **Splitting the monorepo into multiple repositories.** Not justified at this scale (see
   `REPOSITORY_STRATEGY.md`); revisit only if `apps/api`, `apps/web`, or `apps/pocketbase` need
   independent release cadences or separate contributor teams.
3. **Making the GitHub repository public.** Wait until governance/security docs are reviewed for
   anything sensitive and until `COMMUNITY_LAUNCH_PLAN.md`'s public-visibility preparation is
   actually executed — going public is a communications decision, not just a technical one.
4. **Introducing a staging Hostinger environment separate from the existing preview URL.** The
   current Horizons preview already serves this purpose; a dedicated staging subdomain is only
   worth the operational overhead once release volume increases.
5. **Adopting `develop` as a permanent integration branch.** `CONTRIBUTING.md` already marks this
   as optional "once contributor count grows" — no need to add process overhead before there are
   multiple concurrent contributors.
6. **Any architectural change** (new layer, new data-flow direction, new persistence engine).
   Explicitly out of scope for Phase XX per the task brief and per the ADR requirement in
   `ARCHITECTURE_OVERVIEW.md` — this phase is tooling/process only.
7. **Migrating away from the PocketBase binary bundling model** or other platform-owned pieces
   (visual editor, selection-mode, session-journal). These remain Hostinger-platform
   responsibilities regardless of where source lives; do not attempt to "own" or replace them as
   part of a GitHub transition.
