const { chromium } = require('playwright');
const OUT = '/tmp/claude-0/-home-user-Baraka-Events/2f962043-3fb1-51a6-a5db-ec156a40f7a2/scratchpad/cta';
const BASE = process.env.BASE || 'http://localhost:4180';
const sizes = [[360, 640], [375, 667], [390, 844], [414, 896], [430, 932]];
const pages = ['/', '/services/wedding-planning', '/blog/event-planning-cost-lahore', '/contact'];
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const block = (ctx) => ctx.route(/googletagmanager|google-analytics|tiktok|metricool|doubleclick|facebook|clarity/, (r) => r.abort());
const WA = '[data-lead-placement=floating_mobile] a[href^="https://wa.me"]';
const TEL = '[data-lead-placement=floating_mobile] a[href^="tel:"]';
const DESK = 'button[aria-label="Chat with Baraka Events on WhatsApp"]';

(async () => {
  const b = await chromium.launch();

  // 1. Layout: 5 phone sizes x 4 pages
  for (const [w, h] of sizes) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    await block(ctx);
    for (const p of pages) {
      const pg = await ctx.newPage();
      await pg.goto(BASE + p, { waitUntil: 'domcontentloaded' });
      await pg.waitForTimeout(300);
      const r = await pg.evaluate(([WA, TEL, DESK]) => {
        const box = (sel) => {
          const e = document.querySelector(sel); if (!e) return null;
          const r = e.getBoundingClientRect(); const s = getComputedStyle(e);
          return { x: r.x, y: r.y, w: r.width, h: r.height, vis: s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.9 };
        };
        return { wa: box(WA), tel: box(TEL), desk: box(DESK), hscroll: document.documentElement.scrollWidth > innerWidth, vw: innerWidth, vh: innerHeight };
      }, [WA, TEL, DESK]);
      const inView = (bx) => bx && bx.vis && bx.x >= 0 && bx.x + bx.w <= r.vw && bx.y >= 0 && bx.y + bx.h <= r.vh;
      const deskHidden = !r.desk || !r.desk.vis || r.desk.w === 0;
      ok(inView(r.wa) && inView(r.tel) && r.wa.w >= 44 && r.tel.w >= 44 && deskHidden && !r.hscroll,
        `${w}x${h} ${p}: WhatsApp ${r.wa && r.wa.w}px, call ${r.tel && r.tel.w}px, in viewport 300 ms after load; desktop button hidden; no horizontal scroll`);
      if (w === 390 || w === 360) await pg.screenshot({ path: `${OUT}/m${w}-${p.replace(/\W+/g, '_').replace(/^_|_$/g, '') || 'home'}.png` });
      await pg.close();
    }
    await ctx.close();
  }

  // 2. JS disabled: links visible from the prerendered HTML alone
  {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, javaScriptEnabled: false });
    const pg = await ctx.newPage();
    await pg.goto(BASE + '/services/event-management');
    const r = await pg.evaluate(() => [...document.querySelectorAll('[data-lead-placement=floating_mobile] a')].map((a) => {
      const b = a.getBoundingClientRect(); return [a.getAttribute('href').slice(0, 24), Math.round(b.width), Math.round(b.y), getComputedStyle(a).opacity];
    }));
    ok(r.length === 2 && r.every((x) => x[1] >= 44 && x[2] > 0 && x[3] === '1'), `JavaScript disabled: both links visible from prerendered HTML ${JSON.stringify(r)}`);
    await ctx.close();
  }

  // 3. Desktop unchanged
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
    await block(ctx);
    const pg = await ctx.newPage();
    await pg.goto(BASE + '/');
    await pg.waitForTimeout(3600);
    const r = await pg.evaluate((DESK) => ({
      mob: getComputedStyle(document.querySelector('[data-lead-placement=floating_mobile]')).display,
      desk: getComputedStyle(document.querySelector(DESK)).display,
    }), DESK);
    ok(r.mob === 'none' && r.desk !== 'none', `desktop 1280: mobile buttons hidden, original panel button shown ${JSON.stringify(r)}`);
    await pg.click(DESK);
    await pg.waitForTimeout(700);
    ok(await pg.isVisible('text=WhatsApp Us'), 'desktop: panel opens with its "WhatsApp Us" link as before');
    await pg.screenshot({ path: `${OUT}/desktop-panel.png` });
    await ctx.close();
  }

  // 4. Tracking on the real tag loader (network to Google blocked; events read from dataLayer)
  {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await block(ctx);
    // Simulate a slow phone: gtag appears 600 ms after index.html defines it, so the first
    // tap lands while window.gtag is still undefined.
    await ctx.addInitScript(() => {
      Object.defineProperty(window, 'gtag', {
        configurable: true,
        get() { return undefined; },
        set(v) { setTimeout(() => Object.defineProperty(window, 'gtag', { value: v, writable: true, configurable: true }), 600); },
      });
    });
    await ctx.route(/wa\.me/, (r) => r.fulfill({ status: 200, body: 'wa' }));
    const popups = [];
    ctx.on('page', (p) => popups.push(p.url()));
    const pg = await ctx.newPage();
    await pg.goto(BASE + '/services/wedding-planning', { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(400);
    const pre = await pg.evaluate(() => typeof window.gtag);
    const href = await pg.getAttribute(WA, 'href');
    ok(/^https:\/\/wa\.me\/923139999039\?text=/.test(href), `WhatsApp link: ${href.slice(0, 48)}…`);
    ok((await pg.getAttribute(TEL, 'href')) === 'tel:+923139999039', 'call link: tel:+923139999039 (published number)');
    ok(pre === 'undefined', `gtag not available at the moment of the first tap (simulated slow load): ${pre}`);
    const popup = ctx.waitForEvent('page');
    await pg.tap(WA);
    await pg.tap(WA); // double tap
    await pg.waitForTimeout(1500);
    const ev = () => pg.evaluate(() => (window.dataLayer || []).filter((a) => a && a[0] === 'event').map((a) => [a[1], a[2] && (a[2].method || a[2].send_to), a[2] && a[2].link_section, a[2] && a[2].page_path]));
    let e = await ev();
    ok(e.filter((x) => x[0] === 'generate_lead' && x[1] === 'whatsapp').length === 1, `double tap on WhatsApp = one generate_lead(whatsapp), even as the first interaction: ${JSON.stringify(e.filter((x) => x[0] === 'generate_lead'))}`);
    ok(e.some((x) => x[0] === 'generate_lead' && x[2] === 'floating_mobile' && x[3] === '/services/wedding-planning'), 'payload: method=whatsapp, link_section=floating_mobile, page_path=/services/wedding-planning');
    ok(e.filter((x) => x[0] === 'conversion' && x[1] === 'AW-669423654/zjY6CMLNpMwZEKawmr8C').length === 1, `existing Google Ads WhatsApp conversion sent once for the double tap (same label): x${e.filter((x) => x[0] === 'conversion').length}`);
    const pp = await popup; await pp.waitForLoadState().catch(() => {});
    ok(pp.url().includes('wa.me/923139999039'), `one tap opened WhatsApp: ${pp.url().slice(0, 40)}…`);
    await pg.tap(TEL).catch(() => {});
    await pg.waitForTimeout(500);
    e = await ev();
    ok(e.filter((x) => x[0] === 'generate_lead' && x[1] === 'phone').length === 1, `call tap = one generate_lead(phone): ${JSON.stringify(e.filter((x) => x[1] === 'phone'))}`);
    const leads = () => e.filter((x) => x[0] === 'generate_lead').length;
    const n = leads();
    await pg.mouse.wheel(0, 900);
    await pg.evaluate(() => { const a = document.querySelector('a[href="/services"]'); if (a) a.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); });
    await pg.waitForTimeout(600);
    e = await ev();
    ok(leads() === n, `scrolling and non-contact links send no lead (${leads()} = ${n})`);
    ok(!e.some((x) => x[0] === 'generate_lead' && x[1] === undefined), 'no generate_lead without a method');
    await ctx.close();
  }

  // 5. Contact form: success counts once (double submit), failure counts zero
  for (const [status, want] of [[200, 1], [500, 0]]) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await block(ctx);
    await ctx.route(/formspree\.io/, (r) => r.fulfill({ status, contentType: 'application/json', body: '{"ok":true}' }));
    const pg = await ctx.newPage();
    await pg.goto(BASE + '/contact');
    await pg.waitForTimeout(1000);
    for (const el of await pg.$$('form input[required], form select[required], form textarea[required]')) {
      const [tag, type] = await el.evaluate((e) => [e.tagName, e.type]);
      if (tag === 'SELECT') await el.selectOption({ index: 1 });
      else await el.fill(type === 'email' ? 'test@example.com' : type === 'date' ? '2027-01-15' : type === 'number' ? '200' : type === 'tel' ? '03001234567' : 'Test');
    }
    await pg.evaluate(() => { const f = document.querySelector('form'); f.requestSubmit(); f.requestSubmit(); });
    await pg.waitForTimeout(6500);
    const e = await pg.evaluate(() => (window.dataLayer || []).filter((a) => a && a[0] === 'event' && a[1] === 'generate_lead').map((a) => a[2]));
    ok(e.length === want, `form, Formspree HTTP ${status}, submitted twice: generate_lead(contact_form) x${e.length} (expected ${want}) ${JSON.stringify(e)}`);
    await ctx.close();
  }

  await b.close();
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  process.exit(fails ? 1 : 0);
})();
