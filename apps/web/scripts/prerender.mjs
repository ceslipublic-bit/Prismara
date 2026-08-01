#!/usr/bin/env node
/**
 * Production-only build-time pre-rendering.
 *
 * Runs automatically as the "postbuild" step (see package.json). It:
 *   1. Serves the freshly built SPA (dist/apps/web) locally.
 *   2. Drives a headless Chromium instance to visit each editorial route.
 *   3. Waits for React to mount and for SEOHead/react-helmet-async to flush
 *      <title>, canonical, hreflang, JSON-LD, Open Graph and Twitter Card tags
 *      into <head>.
 *   4. Captures the fully rendered document and writes it to
 *      "<route>/index.html" inside the build output, so static hosting
 *      (Apache/.htaccess DirectoryIndex fallback already in this repo)
 *      serves real, crawlable markup on first request.
 *   5. Leaves the original script tags in place so React hydrates the
 *      snapshot exactly like it renders today — no behavior change for
 *      real visitors, only a faster/crawlable first paint.
 *
 * This never runs in the Vite dev server and never affects local
 * development — it only touches the production build output.
 */
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Matches the `vite build --outDir ../../dist/apps/web` script in package.json.
// This script is invoked via `npm run postbuild` with cwd = apps/web.
const BUILD_DIR = path.resolve(process.cwd(), '../../dist/apps/web');

// Editorial / indexable routes that actually exist and are wired in
// apps/web/src/App.jsx today. Hidden-but-indexable routes are included so
// they stay fully crawlable while remaining out of visible navigation.
const ROUTES = [
  '/',
  '/about',
  '/our-mission',
  '/philosophy',
  '/culture',
  '/arts',
  '/science',
  '/creations',
  '/archive',
  '/network',
  '/gontani',
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function startStaticServer(rootDir) {
  const indexHtmlPath = path.join(rootDir, 'index.html');

  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      let pathname = decodeURIComponent(url.pathname);
      let filePath = path.join(rootDir, pathname);

      const ext = path.extname(filePath);
      const hasRealFile = ext && (await fileExists(filePath));

      if (!hasRealFile) {
        // SPA fallback — mirrors public/.htaccess RewriteCond !-f !-d behaviour.
        filePath = indexHtmlPath;
      }

      const contentType = MIME_TYPES[path.extname(filePath)] || 'application/octet-stream';
      const body = await readFile(filePath);
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(body);
    } catch (err) {
      res.writeHead(500);
      res.end(`Prerender static server error: ${err.message}`);
    }
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return { server, port };
}

async function main() {
  if (process.env.SKIP_PRERENDER === 'true') {
    console.log('[prerender] SKIP_PRERENDER=true — skipping build-time pre-rendering.');
    return;
  }

  if (!(await fileExists(path.join(BUILD_DIR, 'index.html')))) {
    console.warn(`[prerender] No build output found at ${BUILD_DIR}. Run "npm run build" first. Skipping.`);
    return;
  }

  let puppeteer;
  try {
    ({ default: puppeteer } = await import('puppeteer'));
  } catch (err) {
    console.warn('[prerender] puppeteer is not installed — skipping pre-rendering for this build.');
    console.warn('[prerender] Install it with: npm install puppeteer --workspace apps/web --save-dev');
    return;
  }

  const { server, port } = await startStaticServer(BUILD_DIR);
  const baseUrl = `http://127.0.0.1:${port}`;

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
  } catch (err) {
    console.warn('[prerender] Could not launch headless Chromium — skipping pre-rendering for this build.');
    console.warn(`[prerender] Reason: ${err.message}`);
    console.warn('[prerender] This is expected in the sandbox preview environment; the production build');
    console.warn('[prerender] host must have a Chromium binary available to npm-installed puppeteer.');
    server.close();
    return;
  }

  const results = [];

  try {
    const page = await browser.newPage();

    // Signal to the app that this is a build-time pre-render pass, so it never
    // blocks on a live PocketBase health check (see AppContent in App.jsx).
    await page.evaluateOnNewDocument(() => {
      window.__PRERENDERING__ = true;
    });

    for (const route of ROUTES) {
      try {
        await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle0', timeout: 30000 });
        await page.waitForSelector('h1', { timeout: 10000 }).catch(() => {});
        // Give react-helmet-async a beat to flush head tags after mount.
        await new Promise((resolve) => setTimeout(resolve, 400));

        const html = await page.evaluate(() => `<!doctype html>\n${document.documentElement.outerHTML}`);
        results.push({ route, html });
        console.log(`[prerender] Captured ${route}`);
      } catch (err) {
        console.warn(`[prerender] Failed to pre-render ${route}: ${err.message}`);
      }
    }
  } finally {
    await browser.close();
    server.close();
  }

  for (const { route, html } of results) {
    const outDir = route === '/' ? BUILD_DIR : path.join(BUILD_DIR, route);
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, 'index.html'), html, 'utf-8');
  }

  console.log(`[prerender] Wrote ${results.length}/${ROUTES.length} static route(s) to ${BUILD_DIR}`);
}

main().catch((err) => {
  // Never fail the production build because of a pre-render issue —
  // the SPA fallback (dist/index.html) still serves a fully working app.
  console.warn(`[prerender] Unexpected error, continuing without pre-rendering: ${err.message}`);
});
