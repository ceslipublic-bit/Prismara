# Feasibility Analysis — Build-Time Static Pre-rendering for Prismara

**Scope:** Determine whether build-time static HTML pre-rendering (a "prerender" step layered on the existing Vite + React SPA) can be added on Hostinger H5G without changing hosting, framework, architecture, or visitor-facing behavior. **Analysis only — nothing in this document has been implemented.**

## Answer

**Yes, feasible, with important boundaries.** A build-time prerender step (via `vite-plugin-prerender` / a custom `puppeteer`-less HTML-crawl step, e.g. using `react-dom/server` on select components, or a headless-Chromium prerender pass) can be bolted onto the existing Vite build to emit static HTML snapshots for a **defined subset of routes** (Home, Philosophy, About, Our Mission, Culture, Arts, Science — the mostly-static marketing/editorial pages). It cannot be applied safely, as true prerendering, to routes whose first-paint content depends on live PocketBase data at request time (Music Library, Community, checkout/payment flows) without extra caveats explained below. Hosting stays 100% static-file serving; no Node process is required at runtime; nothing about React, Vite, or routing changes.

---

## 1. Technical Feasibility

- **Vite generating static HTML at build time:** Yes. Vite's build output is already static `index.html` + assets. A post-build step can run the SPA in a headless browser (or via `react-dom/server` for isolated components) against the built `dist/`, capture the fully-rendered DOM for each target route, and write it to `dist/<route>/index.html`. This is exactly what `vite-plugin-prerender` (wraps `@prerenderer/prerenderer` + `puppeteer`) and similar tools do — no server involved at build time either; puppeteer runs a throwaway headless Chromium during the build script, then exits.
- **Pre-rendering without a Node server at runtime:** Yes. Prerendering happens once at build time. The build machine needs Node + a headless Chromium during the build only. The **deployed** artifact is pure static HTML/CSS/JS — no server-side runtime is introduced or required in production.
- **Injecting metadata into static HTML at build:** Yes. Since the headless browser executes the app's real React lifecycle (React Router, `SEOHead`, `react-helmet-async`, PocketBase fetches), the JSON-LD, canonical tags, OG/Twitter tags, and title/description already produced client-side get captured in the snapshot's `<head>` verbatim — no rewrite of `SEOHead` logic is needed, it just needs to have "settled" before the snapshot is taken (handled by waiting for a render-complete signal, see §2).
- **Hydration of the SPA on top of the static HTML:** Partially, with a caveat. React 18's `hydrateRoot` expects the server-rendered markup to match what client render would produce. Since `index.jsx` currently calls `createRoot(...).render(...)`, switching only the prerendered routes to `hydrateRoot` while all others keep `createRoot` is possible but adds a branch to the entry file (see risk in §6 — hydration mismatch warnings are the most common failure mode of bolt-on prerenderers). The simpler, lower-risk variant is **not to hydrate** — ship the snapshot as an SEO-only artifact and let the SPA still fully re-mount and take over via a normal `createRoot` call once JS loads (a naive "flash the crawler-visible content, then app boots in the background"). This is what most Vite+prerender integrations do by default (`vite-plugin-prerender`, `react-snap`) and is the safest path.
- **Fitting inside Vite's build pipeline:** Yes. It is added as an **additional npm script step** (`vite build && node scripts/prerender.js`) or a Vite plugin hook (`closeBundle`), not a replacement of Vite's bundler, dev server, or config. `apps/web/vite.config.js` itself is a read-only file in this workspace, but a prerender step does not require editing it — it can live entirely in a separate script invoked after `vite build` in `package.json`'s build script.

## 2. Implementation Approach

- **Tools/plugins:** `react-snap` (Puppeteer-based, zero server changes, walks React Router links) or `vite-plugin-prerender` (wraps `@prerenderer/prerenderer`, same Puppeteer approach). Either needs `puppeteer` as a devDependency (~300MB Chromium download during install — a real cost on constrained build environments).
- **Build process changes:** Add a `postbuild` script: run the existing `vite build`, then start a static file server against `dist/`, launch headless Chromium, visit each target route, wait for a "app-ready" signal (e.g. a `data-prerender-ready="true"` attribute set by the app once PocketBase's initial fetch resolves, or a fixed idle-network wait), serialize `document.documentElement.outerHTML`, and write it to `dist/<route>/index.html` (with asset URLs kept absolute so they still resolve).
- **Source code changes:** Minimal and additive — no existing page needs to be rewritten. The only genuinely necessary change is a small "render-ready" marker so the prerender crawler knows when PocketBase-backed data (album schema, etc.) has finished loading before it snapshots (e.g. set `document.body.dataset.prerendered = 'ready'` in `AppContent` after `dbHealthStatus` resolves and any home-page data fetch completes). Everything else (routes, components, contexts, styling) stays untouched.
- **Incremental, per-route:** Yes — this is a first-class feature of both tools; you pass an explicit list of routes to prerender (e.g. `['/', '/philosophy', '/about', '/our-mission', '/culture', '/arts', '/science']`) and every other route is left exactly as today (fully client-rendered, empty shell + JS).
- **Without modifying existing pages:** Yes, if you accept the "flash static, then re-hydrate/remount" approach above rather than true `hydrateRoot`. If true hydration were desired (skip the remount-flash), each page would need its data-fetching effects double-checked for hydration-safe determinism, which is a larger, riskier change — not recommended for phase one.

## 3. Preservation Constraints

| Concern | Preserved? | Notes |
|---|---|---|
| Existing functionality | Yes | Prerender output is additive; the live SPA still boots and takes over exactly as it does today. |
| Music Library interactivity | Yes | Not in the prerendered set; continues to be pure client-rendered against PocketBase, unchanged. |
| PocketBase integration | Yes, unchanged | The prerender step only *reads* already-rendered output during build; it does not touch `pocketbaseClient.js`, collections, or rules. |
| Audio Player | Yes, unchanged | Lives outside the prerendered routes' critical content; player state is client-only regardless. |
| Donation System | Yes, unchanged | Modal-driven, client-side; unaffected by a build-time HTML snapshot of the shell pages. |
| Routing | Yes, unchanged | React Router config, paths, and `*` catch-all stay exactly as in `App.jsx`. Static snapshot files are placed at matching sub-paths purely for crawler/static-host convenience; the SPA's client-side router is untouched. |
| Animations | Yes, visually unchanged | Animations run after JS boot as today; the snapshot only affects the pre-JS instant, then the exact same animated app mounts. |
| Visual design | Yes, unchanged | No CSS/layout change; the snapshot literally *is* today's rendered markup. |

## 4. Hosting Compatibility

- **Static HTML on Hostinger H5G:** Yes — H5G already serves the `dist/` static bundle; adding extra static `index.html` files per route is fully compatible with the existing static file serving (`public/.htaccess` already routes SPA fallback; per-route folders with their own `index.html` are handled first by the web server before falling back to the SPA catch-all, which is exactly the desired behavior).
- **Build output served as static files:** Yes, no change to how the artifact is deployed.
- **Server-side logic required:** No. All work happens at build time on the CI/build machine, not on the production server.
- **Node.js on the production server:** No. Node is only needed transiently during the build step (which is already true today, since Vite itself needs Node to build).
- **Infrastructure changes:** No. No new services, ports, or sidecars. PocketBase and Express, if hibernating during a build, do add one *build-time* risk: the prerender step calls the live PocketBase instance to fetch home-page track data. If that instance is asleep/unready at build time, the snapshot could capture an empty/error state. Mitigation: give PocketBase a short warm-up ping before the prerender crawl starts, or fall back gracefully (see §6).

## 5. Build Process

- **Fits the existing Vite pipeline:** Yes, as an appended step, not a fork of it.
- **Resulting build sequence:** `vite build` (unchanged) → start a throwaway static server on `dist/` → headless Chromium visits each of the ~7 target routes → wait for render-ready signal → serialize HTML → write `dist/<route>/index.html` → shut down throwaway server and browser.
- **Build time impact:** Adds meaningfully — expect roughly 3–8 seconds per route (Chromium cold start + page load + wait-for-ready), so ~30–60s total for 7 routes, on top of Puppeteer's Chromium download the first time dependencies are installed (one-time, but non-trivial on constrained sandboxes).
- **Development workflow:** Unaffected. `npm run dev` keeps using Vite's dev server with full HMR; prerendering only runs in the production build script, never in dev.
- **Deployment:** Unaffected in mechanics (same artifact upload), just a longer build step before deployment, and the artifact contains a handful of extra static HTML files.

## 6. Risks and Limitations

- **Hydration mismatch (if true `hydrateRoot` is later attempted):** React 18 will log console warnings or silently drop/re-render mismatched markup if the prerendered DOM doesn't exactly match the first client render (timestamps, random IDs, locale-dependent formatting, `Date.now()`-based content are common culprits). Mitigation: stick to the no-hydrate "flash-then-remount" approach for phase one, since it sidesteps this class of bug entirely.
- **PocketBase availability at build time:** If the prerender crawler hits a page that fetches PocketBase data (e.g. HomePage's featured track), and PocketBase is unreachable during the build, the snapshot could freeze the app's error/loading state into the static HTML. Mitigation: only target pages with no PocketBase dependency in their above-the-fold content for the first phase (Philosophy, About, Our Mission, Culture, Arts, Science all qualify — they are static editorial content), or add a wait/warm-up + fallback in the render-ready signal.
- **Stale content between rebuilds:** A prerendered page is a snapshot of that build; any content that later changes only in PocketBase (rare for these largely-static pages) will not appear until the next build/deploy. Not a concern for purely editorial content; would be a real concern if applied to Music Library.
- **Puppeteer footprint:** Adds a heavy devDependency (headless Chromium binary) purely for the build step; on constrained sandboxes/CI this can be slow to install and is pure overhead if the build environment already struggles with size/time limits.
- **Pages that CAN be prerendered (static, no live per-request data):** `/`, `/philosophy`, `/about`, `/our-mission`, `/culture`, `/arts`, `/science`, and the hidden-but-indexable `/creations`, `/archive`, `/network`, `/gontani` placeholders — all of these render fixed editorial copy plus site-wide schemas.
- **Pages that CANNOT be safely prerendered as static truth:** `/music` (Music Library — live PocketBase catalog, must stay fully interactive/dynamic), `/community`, `/checkout`, `/payments`, `/payment-success`, `/success`, `/cancel`, `/download/:token`, `/admin/pricing` — all depend on live data, user session, or transactional state that must never be frozen into a static snapshot.
- **Dynamic content (PocketBase) handling in a hybrid setup:** These pages simply stay excluded from the prerender list and continue to work exactly as they do today — full client-side fetch on load. No dynamic route needs any change to support the static routes existing alongside it.

## 7. Smallest, Safest Implementation Plan (if approved to proceed)

1. Add `puppeteer` and `react-snap` (or `vite-plugin-prerender`) as an `apps/web` devDependency — no production dependency added.
2. Add a small "ready" marker: after the existing `dbHealthStatus === 'ok'` check in `AppContent` (in `App.jsx`), also set a `document.body.dataset.prerenderReady = 'true'` once the first route's content has painted (for the initial phase, HomePage does not require PocketBase-blocking content in the shell, so this can key off `dbHealthStatus`).
3. Add a `postbuild` npm script (`apps/web/package.json`) that runs the prerender tool against exactly this route list: `/`, `/philosophy`, `/about`, `/our-mission`, `/culture`, `/arts`, `/science`. No other routes touched.
4. Configure the tool to wait for `body[data-prerender-ready="true"]` before snapshotting, then write output to `dist/<route>/index.html`, preserving all other files in `dist/` untouched.
5. Do **not** switch `index.jsx` to `hydrateRoot` in this phase — keep `createRoot`, so the SPA always fully re-renders on top of the snapshot after JS loads. This guarantees zero risk of hydration-mismatch bugs and zero visitor-visible difference from today.
6. Verify locally: build once, confirm `dist/philosophy/index.html` contains fully-rendered `<h1>`, JSON-LD, and OG tags with no JS execution (e.g. `curl` the file), and confirm the live site still looks and behaves identically once JS boots.
7. Rollback plan: since this is purely an added `postbuild` step and a one-line data-attribute, disabling it is a one-line revert (remove the `postbuild` script or skip the extra files) with zero impact on the rest of the app — nothing else in the codebase depends on the snapshot files existing.
8. Expand only after this is verified stable: adding more static-content routes to the prerender list is a config change (add to the array), not a code change — Music/Community/checkout routes remain permanently excluded from this mechanism by design.

**Net risk of the plan above:** low. It touches one new build script, one devDependency, and a one-line readiness flag; it does not alter any existing runtime code path, component, or route, and it can be disabled by deleting the postbuild script with no residual effect.
