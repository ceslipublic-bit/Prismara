# Hostinger Placement

## Recommendation: leave the project exactly where it is

The project should **remain at its current Hostinger location**
(`/home/u845694530/websites/W0zIkWdGF/public_html`, served through the Hostinger Horizons
sandbox/hosting pipeline). No file move, no directory rename, no re-provisioning.

### Why no move is needed

- Hostinger Horizons already owns the lifecycle of this exact path: dev servers, the `.htaccess`
  SPA routing, the PocketBase binary/data directory, and the sandbox manager that starts/stops
  `apps/web`, `apps/api`, `apps/pocketbase` are all wired to this location.
- Moving it would require re-pointing every platform-owned integration (visual editor,
  session-journal, PocketBase auth hooks, `.htaccess`) for zero functional gain.
- "Where GitHub becomes canonical" and "where the site is hosted" are separable concerns — GitHub
  can be canonical for *source*, while Hostinger continues to be canonical for *the running
  production instance*, without the two needing to occupy a different physical path.

### The real placement decision: role clarity, not location

What changes is not the path but the **role** assigned to this Hostinger location:

- **Today:** this path is simultaneously "where code is written" and "where the live site runs."
- **After Phase XX:** this path becomes the **deployment target** — the place GitHub `main`
  pushes/builds land — while day-to-day development conceptually happens against the GitHub
  repository (Horizons continues to be a perfectly valid way to edit code, but every change should
  round-trip through GitHub, see `DEPLOYMENT_WORKFLOW.md`).

### Production vs. staging

Hostinger Horizons' existing preview URL (`*.app-preview.com`) already functions as a staging
surface distinct from a future custom-domain production deployment. No new Hostinger environment
needs to be provisioned for this phase — the existing preview/production split is sufficient until
traffic or team size justifies a dedicated staging subdomain.
