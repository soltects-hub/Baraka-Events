/**
 * Build-time static prerendering.
 *
 * This app is a client-only Vite SPA (no SSR/SSG) — `dist/index.html`
 * ships as an empty `<div id="root">`, and every heading, service
 * description, meta tag and JSON-LD block is written in by React after
 * the bundle loads. Search engines that render JavaScript eventually see
 * everything, but crawlers that don't (most AI crawlers, most link
 * unfurlers used by WhatsApp/Facebook/LinkedIn/iMessage) see nothing at
 * all, and even Google's own JS-rendering pass is a slower "second wave".
 *
 * Rather than rewriting the app onto an SSR framework — which would mean
 * making every WebGL/Three.js/animation component (GoldEmblem3D,
 * DepthFlythrough, SmokeCursor, TeamCarousel3D, DollyZoom...) safe to
 * run in Node, a large and risky change for a site whose whole identity
 * is those animations — this script does the same thing tools like
 * react-snap do: boot the already-working, already-tested client app in
 * a real (headless) browser after `vite build`, let it render each
 * route exactly as a visitor's browser would, then save the resulting
 * HTML as that route's static file. Real visitors still get the full
 * interactive client app (main.tsx keeps using createRoot, so it just
 * re-renders on top on load) — only crawlers and link-preview bots
 * benefit from the snapshot.
 *
 * Any single route failing to prerender must never fail the production
 * build, so each route is isolated in its own try/catch; a failed route
 * simply falls back to the existing plain SPA shell + client rendering,
 * i.e. exactly today's behavior for that one route.
 */
import { spawn, type ChildProcess } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { posts } from '../src/lib/posts';
import { services } from '../src/lib/services';
import { publishedVenues } from '../src/lib/venues';
import { vendors } from '../src/lib/vendors';
import { routes } from '../src/seo';

const PORT = 4319;
const ORIGIN = `http://localhost:${PORT}`;
const DIST = resolve(process.cwd(), 'dist');

// Vercel's build container is a minimal image missing the shared libraries
// (libnspr4, libnss3, ...) puppeteer's own downloaded Chrome needs, so its
// binary fails to launch there ("error while loading shared libraries").
// @sparticuz/chromium ships a Chromium build compiled specifically to run
// in that kind of minimal serverless environment; use it (via puppeteer-core)
// there, and the full local `puppeteer` package everywhere else (i.e. a
// developer running `npm run build` on their own machine).
async function launchBrowser() {
  const commonArgs = ['--disable-setuid-sandbox', '--no-sandbox'];
  if (process.env.VERCEL) {
    const [{ default: puppeteerCore }, { default: chromium }] = await Promise.all([
      import('puppeteer-core'),
      import('@sparticuz/chromium'),
    ]);
    return puppeteerCore.launch({
      args: [...chromium.args, ...commonArgs],
      executablePath: await chromium.executablePath(),
      headless: true,
    });
  }
  const { default: puppeteer } = await import('puppeteer');
  return puppeteer.launch({
    headless: true,
    args: [...commonArgs, '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
}

// Static file name each route is written to, resolved against `vercel.json`'s
// explicit rewrites (so `/about` <-> `dist/about.html`, `/blog/x` <->
// `dist/blog/x.html`). Home is handled separately at the very end so every
// other route's navigation is served the plain, unmodified vite-built shell
// while it's being captured, not a half-finished prerender pass.
// Any path matching no real route falls through React Router's `*` case to
// NotFound. Vercel serves `dist/404.html` with an actual 404 status for paths
// that match no file, so capturing that route here is what stops a wrong URL
// (or one of the thousands of dead URLs left over from the domain's previous
// WordPress site) from returning HTTP 200 and a full copy of the homepage.
const NOT_FOUND_ROUTE = '/__not-found';

function outputPathFor(path: string): string {
  if (path === '/') return resolve(DIST, 'index.html');
  if (path === NOT_FOUND_ROUTE) return resolve(DIST, '404.html');
  const clean = path.replace(/^\/|\/$/g, '');
  return resolve(DIST, `${clean}.html`);
}

const routePaths: string[] = [
  NOT_FOUND_ROUTE,
  routes.about,
  routes.experiences,
  routes.portfolio,
  routes.gallery,
  routes.team,
  routes.contact,
  routes.blog,
  routes.services,
  // Foundation-phase routes (architecture proposal approved 2026-09-29,
  // Phase 1): the index pages always prerender; the dynamic spreads below
  // produce zero paths today since venues/vendors ship empty until Phase 2.
  routes.venues,
  routes.vendors,
  ...posts.map((p) => routes.blogPost(p.slug)),
  ...services.map((s) => routes.servicePage(s.slug)),
  ...publishedVenues.map((v) => routes.venuePage(v.slug)),
  ...vendors.map((v) => routes.vendorPage(v.slug)),
  routes.home, // last — see outputPathFor note above
];

function waitForServer(url: string, timeoutMs = 20000): Promise<void> {
  const start = Date.now();
  return new Promise((resolvePromise, reject) => {
    const attempt = () => {
      fetch(url)
        .then(() => resolvePromise())
        .catch(() => {
          if (Date.now() - start > timeoutMs) reject(new Error(`Static server did not start within ${timeoutMs}ms`));
          else setTimeout(attempt, 250);
        });
    };
    attempt();
  });
}

async function scrollThroughPage(page: import('puppeteer').Page) {
  // LazyMount (src/lib/lazyMountRegistry.ts) mounts its children only once
  // an IntersectionObserver reports them near-viewport — without scrolling,
  // entire below-the-fold sections would be genuinely absent from the
  // captured HTML, not just unanimated.
  await page.evaluate(async () => {
    const height = document.body.scrollHeight;
    const steps = 6;
    for (let i = 1; i <= steps; i++) {
      window.scrollTo(0, Math.round((height * i) / steps));
      await new Promise((r) => setTimeout(r, 250));
    }
    window.scrollTo(0, 0);
  });
}

/**
 * index.html defers GTM, GA4, Google Ads, Metricool and the TikTok pixel until
 * the visitor's first interaction (or a 10s fallback), to keep them off the
 * critical path. scrollThroughPage() above dispatches real scroll events, which
 * trips exactly that listener — so the tags get injected into the DOM mid-capture
 * and then baked into every prerendered file.
 *
 * That had two effects on the live site: the deferral was defeated (every page
 * shipped the tag scripts in its static HTML and loaded them during first paint),
 * and each tag then loaded a second time when the runtime IIFE fired, putting two
 * Metricool pixels and two TikTok SDK copies on the page and double-counting hits.
 *
 * Removing the injected nodes before capture leaves the inline loader untouched,
 * so the tags load once, at runtime, the way they were designed to.
 */
async function stripInjectedTagScripts(page: import('puppeteer').Page) {
  const removed = await page.evaluate(() => {
    const selector = [
      'script[src*="googletagmanager.com"]',
      'script[src*="google-analytics.com"]',
      'script[src*="googleadservices.com"]',
      'script[src*="analytics.tiktok.com"]',
      'script[src*="doubleclick.net"]',
      'img[src*="tracker.metricool.com"]',
    ].join(',');
    const nodes = Array.from(document.querySelectorAll(selector));
    nodes.forEach((n) => n.remove());
    return nodes.length;
  });
  if (removed > 0) console.log(`    stripped ${removed} injected tag node(s) before capture`);
}

/**
 * LoopRail renders its slides twice so the drift can wrap seamlessly, and marks
 * the second copy `data-loop-clone`. It is purely visual (and aria-hidden), yet
 * leaving it in the snapshot put every card caption and catering-menu line in
 * the static HTML twice — about a third of the homepage's text. Drop it from the
 * static page only: the client render recreates it at runtime, so the loop looks
 * and behaves exactly as before.
 */
async function stripLoopClones(page: import('puppeteer').Page) {
  const removed = await page.evaluate(() => {
    const nodes = Array.from(document.querySelectorAll('[data-loop-clone]'));
    nodes.forEach((n) => n.remove());
    return nodes.length;
  });
  if (removed > 0) console.log(`    removed ${removed} loop-copy node(s) from the static snapshot`);
}

/**
 * The reconstruction's motion is progressive: html.js hides [data-reveal]
 * blocks until they scroll in, html[data-intro] runs the first-visit shutters,
 * and the pinned process dial / work orbit switch on with .is-dial / .is-orbit.
 * None of that may reach the static file, or a visitor without JavaScript (and
 * any crawler that reads the HTML) would get hidden blocks and empty pinned
 * tracks. The static page is the plain, fully visible layout; the client
 * render adds the motion back.
 */
async function stripRuntimeState(page: import('puppeteer').Page) {
  await page.evaluate(() => {
    const root = document.documentElement;
    root.classList.remove('js');
    root.removeAttribute('data-intro');
    root.removeAttribute('data-scroll');
    const runtime = ['is-in', 'is-lit', 'is-dial', 'is-orbit', 'is-empty', 'is-switch', 'is-dotted', 'is-rolled', 'is-pointing', 'is-dragging', 'is-offscreen'];
    document.querySelectorAll(runtime.map((c) => '.' + c).join(',')).forEach((el) => el.classList.remove(...runtime));
    document.querySelectorAll('[data-runtime-only]').forEach((el) => el.remove());
    document.querySelectorAll('[data-runtime-style]').forEach((el) => el.removeAttribute('style'));
  });
}

async function prerenderRoute(browser: import('puppeteer').Browser, path: string): Promise<void> {
  const page = await browser.newPage();
  try {
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${ORIGIN}${path}`, { waitUntil: 'networkidle0', timeout: 30000 });
    // Past the ~2.4s homepage preloader and any lazy chunk fetches, so the
    // useSEO()/applyStructuredData() effects have committed their tags.
    await new Promise((r) => setTimeout(r, 2800));
    await scrollThroughPage(page);
    await new Promise((r) => setTimeout(r, 400));

    await stripInjectedTagScripts(page);
    await stripLoopClones(page);
    await stripRuntimeState(page);

    const html = await page.evaluate(() => '<!doctype html>\n' + document.documentElement.outerHTML);

    const outPath = outputPathFor(path);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, html, 'utf8');
    console.log(`  prerendered ${path} -> ${outPath.replace(DIST, 'dist')}`);
  } finally {
    await page.close();
  }
}

async function main() {
  const shellPath = resolve(DIST, 'index.html');
  if (!existsSync(shellPath)) {
    console.error('dist/index.html not found — run `vite build` before prerendering.');
    process.exit(1);
  }
  // Captured before anything is overwritten. `vercel.json` rewrites every
  // route (including dynamic /blog/:slug ones) straight to its .html file —
  // if a route's prerender ever fails, writing this plain shell there
  // instead means the rewrite destination still exists and that route just
  // falls back to today's normal client-rendered behavior, never a 404.
  const plainShell = readFileSync(shellPath, 'utf8');

  console.log(`Starting static server for dist/ on port ${PORT}...`);
  const server: ChildProcess = spawn('npx', ['--yes', 'serve', '-s', 'dist', '-l', String(PORT)], {
    stdio: 'ignore',
    shell: true,
  });

  let browser: import('puppeteer').Browser | undefined;
  let succeeded = 0;
  let failed = 0;

  try {
    await waitForServer(ORIGIN);

    browser = (await launchBrowser()) as import('puppeteer').Browser;

    for (const path of routePaths) {
      try {
        await prerenderRoute(browser, path);
        succeeded++;
      } catch (err) {
        failed++;
        console.warn(`  ! skipped ${path} (falls back to plain client rendering): ${(err as Error).message}`);
      }
    }
  } catch (err) {
    console.warn(`Prerendering skipped entirely (falls back to plain client rendering for every route): ${(err as Error).message}`);
  } finally {
    if (browser) await browser.close();
    server.kill();
  }

  // Final safety net: `vercel.json` rewrites every one of these paths
  // straight to its .html file, so each one must exist no matter what went
  // wrong above (a route-level failure, or the whole browser/server never
  // starting) — otherwise that route would 404 instead of falling back.
  for (const path of routePaths) {
    const outPath = outputPathFor(path);
    if (!existsSync(outPath)) {
      mkdirSync(dirname(outPath), { recursive: true });
      writeFileSync(outPath, plainShell, 'utf8');
    }
  }

  console.log(`Prerender done: ${succeeded} route(s) prerendered, ${failed} skipped.`);
}

main();
