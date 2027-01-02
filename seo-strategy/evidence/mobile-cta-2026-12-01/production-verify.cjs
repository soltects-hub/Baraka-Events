// Production verification. Google Analytics / Ads hits are captured and then ABORTED, so no
// test lead reaches the owner's GA4 or Google Ads. Formspree is fulfilled locally, so no test
// enquiry is sent. wa.me is fulfilled locally, so WhatsApp is not opened for real.
const { chromium, devices } = require('playwright');
const PHASE = process.argv[2] || 'full'; // 'tracking' (after #97) or 'full' (after #101)
const SITE = 'https://www.barakaevents.com';
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

function decodeHits(url, body) {
  // GA4 /g/collect: one hit in the query string, or several lines in the body.
  const out = [];
  const add = (qs) => { const p = new URLSearchParams(qs); if (p.get('en')) out.push({ en: p.get('en'), method: p.get('ep.method'), section: p.get('ep.link_section'), path: p.get('ep.page_path') || p.get('dp'), tid: p.get('tid') }); };
  const u = new URL(url);
  if (body) for (const line of body.split('\n')) if (line.trim()) add(u.search.slice(1) + '&' + line);
  if (!out.length) add(u.search.slice(1));
  return out;
}

async function newCtx(b, opts) {
  const ctx = await b.newContext(opts);
  const hits = []; const ads = []; const errors = [];
  await ctx.route(/google-analytics\.com\/(g\/)?collect|analytics\.google\.com\/g\/collect|stats\.g\.doubleclick\.net\/g\/collect/, async (r) => {
    hits.push(...decodeHits(r.request().url(), r.request().postData()));
    await r.abort();
  });
  await ctx.route(/googleadservices\.com\/pagead\/conversion|google\.com\/pagead\/1p-conversion|googleads\.g\.doubleclick\.net\/pagead\/viewthroughconversion/, async (r) => {
    const u = r.request().url();
    const label = (u.match(/conversion\/(\d+)\/?\?.*?label=([\w-]+)/) || [])[0] ? `${u.match(/conversion\/(\d+)/)[1]}/${(u.match(/[?&]label=([\w-]+)/) || [])[1]}` : u.slice(0, 90);
    ads.push(new URL(u).host + ' ' + label);
    await r.abort();
  });
  await ctx.route(/tiktok|metricool|facebook\.net|connect\.facebook/, (r) => r.abort());
  await ctx.route(/formspree\.io/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
  await ctx.route(/wa\.me/, (r) => r.fulfill({ status: 200, body: 'wa (test, not opened)' }));
  ctx.on('page', (p) => p.on('pageerror', (e) => errors.push(e.message)));
  return { ctx, hits, ads, errors };
}

async function open(ctx, path) {
  const pg = await ctx.newPage();
  const r = await pg.goto(SITE + path, { waitUntil: 'domcontentloaded', timeout: 60000 });
  for (let i = 0; i < 20 && /Security Checkpoint/i.test(await pg.title()); i++) await pg.waitForTimeout(1500);
  await pg.waitForLoadState('networkidle').catch(() => {});
  return { pg, status: r && r.status() };
}

const leads = (hits) => hits.filter((h) => h.en === 'generate_lead');

(async () => {
  const b = await chromium.launch();

  // A. Pages load without JS errors (mobile + desktop)
  {
    const { ctx, errors } = await newCtx(b, { ...devices['iPhone 13'] });
    for (const p of ['/', '/services/wedding-planning', '/services/event-management', '/contact', '/blog', '/about']) {
      const { pg } = await open(ctx, p);
      const t = await pg.title();
      ok(!/Security Checkpoint|404|not found/i.test(t), `mobile ${p} loads: "${t.slice(0, 60)}"`);
      await pg.close();
    }
    ok(errors.length === 0, `no JavaScript errors on 6 mobile pages ${errors.length ? JSON.stringify(errors.slice(0, 3)) : ''}`);
    await ctx.close();
  }

  // B. Mobile buttons + tracking on a service page
  {
    const { ctx, hits, ads } = await newCtx(b, { ...devices['iPhone 13'] });
    const { pg } = await open(ctx, '/services/wedding-planning');
    const html = await pg.content();
    console.log('bundle', (html.match(/assets\/index-[\w-]+\.js/) || [])[0]);
    const WA = '[data-lead-placement=floating_mobile] a[href^="https://wa.me"]';
    const TEL = '[data-lead-placement=floating_mobile] a[href^="tel:"]';
    if (PHASE === 'full') {
      const vis = await pg.evaluate(([WA, TEL]) => [WA, TEL].map((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { w: Math.round(r.width), y: Math.round(r.y), inView: r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth, href: e.getAttribute('href').slice(0, 40) }; }), [WA, TEL]);
      ok(vis[0] && vis[0].inView && vis[0].w >= 44, `live: WhatsApp button visible on mobile ${JSON.stringify(vis[0])}`);
      ok(vis[1] && vis[1].inView && vis[1].w >= 44 && vis[1].href === 'tel:+923139999039', `live: call button visible, dials +92 313 9999039 ${JSON.stringify(vis[1])}`);
      const popup = ctx.waitForEvent('page');
      await pg.tap(WA); await pg.tap(WA);
      const pp = await popup; await pp.waitForLoadState().catch(() => {});
      ok(pp.url().startsWith('https://wa.me/923139999039?text='), `live: one tap opens WhatsApp ${pp.url().slice(0, 45)}…`);
      await pg.waitForTimeout(3500);
      await pg.tap(TEL).catch(() => {});
      await pg.waitForTimeout(3500);
    } else {
      // Tracking phase: use the existing in-page links.
      await pg.evaluate(() => { for (const sel of ['a[href^="https://wa.me"]', 'a[href^="tel:"]']) { const a = document.querySelector(sel); a.addEventListener('click', (e) => e.preventDefault(), { once: true }); a.click(); a.addEventListener('click', (e) => e.preventDefault(), { once: true }); a.click(); } });
      await pg.waitForTimeout(9000);
    }
    await pg.evaluate(() => { const a = document.querySelector('a[href^="mailto:"]'); if (a) { a.addEventListener('click', (e) => e.preventDefault(), { once: true }); a.click(); } });
    await pg.waitForTimeout(9000);
    const L = leads(hits);
    console.log('GA4 hits captured:', JSON.stringify(hits.map((h) => [h.en, h.method, h.section, h.tid])));
    ok(hits.some((h) => h.tid === 'G-3RRJPL2424'), 'live GA4 tag G-3RRJPL2424 is sending (page_view etc. captured, not delivered)');
    ok(L.filter((h) => h.method === 'whatsapp').length === 1, `WhatsApp → exactly 1 generate_lead (double tap): ${L.filter((h) => h.method === 'whatsapp').length}`);
    ok(L.filter((h) => h.method === 'phone').length === 1, `phone → exactly 1 generate_lead: ${L.filter((h) => h.method === 'phone').length}`);
    const hasMail = L.some((h) => h.method === 'email');
    console.log(hasMail ? 'PASS email → generate_lead(email)' : 'INFO no mailto link on this page (email lead not exercised here)');
    ok(L.every((h) => h.path === '/services/wedding-planning' && h.section), `payloads carry page_path and link_section ${JSON.stringify(L.map((h) => [h.method, h.section, h.path]))}`);
    if (PHASE === 'full') {
      ok(L.some((h) => h.method === 'whatsapp' && h.section === 'floating_mobile'), 'WhatsApp lead tagged link_section=floating_mobile');
      const conv = ads.filter((a) => a.includes('zjY6CMLNpMwZEKawmr8C'));
      console.log('Ads WhatsApp conversion requests:', JSON.stringify(conv));
      const byHost = conv.reduce((m, a) => { const h = a.split(' ')[0]; m[h] = (m[h] || 0) + 1; return m; }, {});
      ok(conv.length > 0 && Object.values(byHost).every((n) => n === 1), `Google Ads WhatsApp conversion sent once per Google endpoint for a double tap ${JSON.stringify(byHost)}`);
    }
    ok(!hits.some((h) => h.en === 'generate_lead' && !h.method), 'no generate_lead without method');
    await ctx.close();
  }

  // C. No lead from page views/scroll alone
  {
    const { ctx, hits } = await newCtx(b, { ...devices['iPhone 13'] });
    const { pg } = await open(ctx, '/');
    await pg.mouse.wheel(0, 1500); await pg.waitForTimeout(4000);
    ok(hits.length > 0 && leads(hits).length === 0, `page view + scroll on / → 0 leads (${hits.length} other GA4 hits)`);
    await ctx.close();
  }

  // D. Contact form (Formspree intercepted locally; nothing sent)
  {
    const { ctx, hits } = await newCtx(b, { ...devices['iPhone 13'] });
    const formErrors = [];
    ctx.on('console', (m) => formErrors.push(m.text()));
    const { pg } = await open(ctx, '/contact');
    for (const el of await pg.$$('form input[required], form select[required], form textarea[required]')) {
      const [tag, type] = await el.evaluate((e) => [e.tagName, e.type]);
      if (tag === 'SELECT') await el.selectOption({ index: 1 });
      else await el.fill(type === 'email' ? 'test@example.com' : 'Release verification (not sent)');
    }
    await pg.evaluate(() => { const f = document.querySelector('form'); f.requestSubmit(); f.requestSubmit(); });
    await pg.waitForTimeout(7000);
    const L = leads(hits).filter((h) => h.method === 'contact_form');
    const unset = formErrors.some((t) => t.includes('VITE_FORMSPREE_ENDPOINT is not set'));
    if (unset) {
      console.log('KNOWN (pre-existing, not from these PRs): production has no VITE_FORMSPREE_ENDPOINT, so the form sends nothing');
      ok(L.length === 0, `form cannot submit in production → correctly 0 contact_form leads (${L.length})`);
    } else {
      ok(L.length === 1, `successful form submit (twice) → exactly 1 generate_lead(contact_form): ${L.length}`);
      ok((await pg.textContent('body')).includes('Request received'), 'form success state shown');
    }
    await ctx.close();
  }

  // E. Desktop unchanged
  {
    const { ctx, errors } = await newCtx(b, { viewport: { width: 1280, height: 800 } });
    const { pg } = await open(ctx, '/');
    await pg.waitForTimeout(3500);
    const r = await pg.evaluate(() => ({
      desk: (() => { const e = document.querySelector('button[aria-label="Chat with Baraka Events on WhatsApp"]'); return e ? getComputedStyle(e).display : 'missing'; })(),
      mob: (() => { const e = document.querySelector('[data-lead-placement=floating_mobile]'); return e ? getComputedStyle(e).display : 'absent'; })(),
    }));
    ok(r.desk !== 'none' && r.desk !== 'missing' && (r.mob === 'none' || r.mob === 'absent'), `desktop: panel button shown, phone buttons hidden ${JSON.stringify(r)}`);
    await pg.click('button[aria-label="Chat with Baraka Events on WhatsApp"]');
    await pg.waitForTimeout(800);
    ok(await pg.isVisible('text=WhatsApp Us'), 'desktop: chat panel opens as before');
    ok(errors.length === 0, `desktop: no JavaScript errors ${errors.join(' | ').slice(0, 200)}`);
    await ctx.close();
  }

  await b.close();
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  process.exit(fails ? 1 : 0);
})();
