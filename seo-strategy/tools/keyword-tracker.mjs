// Commercial keyword movement tracker. One row per tracked keyword with: cluster,
// target landing page, Keyword Planner demand, the 24 Nov baseline, the latest real
// Search Console position/impressions, which page Google actually ranks, the target
// (top 10), and status. Rebuilt daily from the newest SEO snapshot; also appends a
// dated line per keyword to keyword-history.csv so movement can be charted later.
import fs from 'node:fs';
import path from 'node:path';
import { DATA_DIR, git, todayPKT, writeEvidence, table } from './lib.mjs';

// cluster, keyword, the page that SHOULD rank (the mapping is the plan).
export const PLAN = [
  ['Event planner', 'event planner in lahore', '/'],
  ['Event planner', 'event planner lahore', '/'],
  ['Event planner', 'event planners in lahore', '/'],
  ['Event planner', 'best event planner in lahore', '/'],
  ['Event planner', 'best event planners in lahore', '/'],
  ['Event management', 'event management company in lahore', '/services/event-management'],
  ['Event management', 'event management companies in lahore', '/services/event-management'],
  ['Event management', 'event management lahore', '/services/event-management'],
  ['Event management', 'best event management company in lahore', '/services/event-management'],
  ['Wedding planner', 'wedding planner in lahore', '/services/wedding-planning'],
  ['Wedding planner', 'wedding planner lahore', '/services/wedding-planning'],
  ['Wedding planner', 'wedding event planner in lahore', '/services/wedding-planning'],
  ['Wedding planner', 'best wedding planner in lahore', '/services/wedding-planning'],
  ['Wedding planner', 'luxury wedding planner in lahore', '/services/wedding-planning'],
  ['Wedding planner', 'luxury event planners in lahore', '/services/wedding-planning'],
  ['Corporate', 'corporate event planner in lahore', '/services/corporate-events'],
  ['Corporate', 'corporate event planner lahore', '/services/corporate-events'],
  ['Birthday', 'birthday event planner lahore', '/services/birthday-events'],
  ['Birthday', 'birthday party planner in lahore', '/services/birthday-events'],
  ['Catering', 'catering services lahore', '/services/catering-services'],
  ['Catering', 'catering services in lahore', '/services/catering-services'],
  ['Decor', 'wedding decorators in lahore', '/services/event-decoration'],
  ['Decor', 'event decoration lahore', '/services/event-decoration'],
  ['Venues', 'wedding venues in lahore', '/blog/top-wedding-venues-lahore-2025'],
  ['Venues', 'venues in lahore', '/venues'],
  // Added 2 Dec 2026 (owner's priority list): wedding functions and area searches.
  ['Wedding planner', 'wedding event management lahore', '/services/wedding-planning'],
  ['Wedding functions', 'mehndi event planner lahore', '/services/mehndi-events'],
  ['Wedding functions', 'mehndi planner in lahore', '/services/mehndi-events'],
  ['Wedding functions', 'barat event planner lahore', '/services/barat-events'],
  ['Wedding functions', 'baraat planner in lahore', '/services/barat-events'],
  ['Wedding functions', 'walima event planner lahore', '/services/walima-events'],
  ['Wedding functions', 'walima planner in lahore', '/services/walima-events'],
  ['Areas', 'event planner in dha lahore', '/'],
  ['Areas', 'event planner bahria town lahore', '/'],
  // Added 3 Dec 2026 from the owner's Search Console click list (these queries already earn clicks;
  // Google ranks the homepage for all of them, so the homepage is the target).
  ['Event management', 'event management company lahore', '/'],
  ['Event planner', 'event organizers near me', '/'],
  ['Event planner', 'lahore event planner', '/'],
  ['Event management', 'event management companies', '/'],
];
const BASELINE = '2026-11-24';

function report(date) {
  const raw = git(['show', `origin/seo-report/${date}:reports/seo/data-${date}.json`]);
  return JSON.parse(raw).current;
}

export async function run(date = todayPKT()) {
  try { git(['fetch', '-q', 'origin', '+refs/heads/seo-report/*:refs/remotes/origin/seo-report/*']); } catch { /* offline */ }
  const dates = git(['branch', '-r', '--list', 'origin/seo-report/20*']).split('\n').map((s) => s.trim().replace('origin/seo-report/', '')).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= date).sort();
  const latest = dates[dates.length - 1];
  const cur = report(latest), base = dates.includes(BASELINE) ? report(BASELINE) : null;
  const idx = (c) => new Map((c?.allQueries || []).map((r) => [r.query.toLowerCase(), r]));
  const ci = idx(cur), bi = idx(base);
  const pages = new Map();
  for (const r of cur.pageQueries || []) { const k = r.query.toLowerCase(); (pages.get(k) || pages.set(k, []).get(k)).push(r); }
  const kpFile = fs.readdirSync(path.join(DATA_DIR, 'keywords')).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().pop();
  const kp = new Map((kpFile ? JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'keywords', kpFile), 'utf8')).keywords : []).map((k) => [k.keyword, k.searches]));

  const rows = PLAN.map(([cluster, kw, target]) => {
    const c = ci.get(kw), b = bi.get(kw);
    const ranking = (pages.get(kw) || []).sort((x, y) => y.impressions - x.impressions)[0]?.page?.replace('https://www.barakaevents.com', '') || null;
    const rankingPath = ranking === '' ? '/' : ranking;
    const pos = c ? +c.position.toFixed(1) : null;
    const status = pos == null ? 'not visible' : pos <= 3 ? 'top 3' : pos <= 10 ? 'top 10' : pos <= 20 ? 'page 2 (opportunity)' : pos <= 30 ? 'striking distance' : 'deep';
    return { cluster, keyword: kw, targetPage: target, searchesPerMonth: kp.get(kw) ?? null, baselinePosition: b ? +b.position.toFixed(1) : null,
      position: pos, impressions: c?.impressions ?? 0, clicks: c?.clicks ?? 0, rankingPage: rankingPath,
      mismatch: rankingPath && rankingPath !== target ? `Google ranks ${rankingPath}` : '', target: 'top 10', status };
  });

  // Append history (one line per keyword per day; idempotent for the same date).
  const hist = path.join(DATA_DIR, 'keyword-history.csv');
  const existing = fs.existsSync(hist) ? fs.readFileSync(hist, 'utf8') : 'date,source,keyword,position,impressions,clicks,ranking_page\n';
  const kept = existing.split('\n').filter((l) => l && !l.startsWith(`${date},`));
  const add = rows.map((r) => [date, latest, `"${r.keyword}"`, r.position ?? '', r.impressions, r.clicks, r.rankingPage ?? ''].join(','));
  fs.writeFileSync(hist, [...kept, ...add].join('\n') + '\n');

  const md = `# Commercial keyword tracker — ${date}

Search Console snapshot \`seo-report/${latest}\` (rolling 28 days), baseline \`${BASELINE}\`, Keyword Planner demand from \`data/keywords/${kpFile}\`. Target for every keyword: top 10. "Target page" is the page that should win the query; "Google ranks" shows where Google actually sends it today.

${table(['Cluster', 'Keyword', 'Searches/mo', 'Baseline', 'Now', 'Impr', 'Clicks', 'Status', 'Target page', 'Mismatch'],
    rows.map((r) => [r.cluster, r.keyword, r.searchesPerMonth ?? '—', r.baselinePosition ?? '—', r.position ?? '—', r.impressions, r.clicks, r.status, r.targetPage, r.mismatch]))}

- In the top 10: **${rows.filter((r) => r.position != null && r.position <= 10).length}** of ${rows.length}
- Page 2 / striking distance (11–30): **${rows.filter((r) => r.position > 10 && r.position <= 30).length}**
- Not visible: **${rows.filter((r) => r.position == null).length}**
- Ranked by the wrong page: **${rows.filter((r) => r.mismatch).length}**
`;
  const files = writeEvidence('keyword-tracker', date, { generatedAt: new Date().toISOString(), source: latest, baseline: BASELINE, rows }, md);
  return { ok: true, summary: `${rows.filter((r) => r.position != null && r.position <= 10).length}/${rows.length} keywords top 10; ${rows.filter((r) => r.position > 10 && r.position <= 30).length} at 11-30; ${rows.filter((r) => r.mismatch).length} ranked by the wrong page`, files };
}

if (import.meta.url === `file://${process.argv[1]}`) run().then((r) => console.log(JSON.stringify(r, null, 2))).catch((e) => { console.error(e); process.exit(1); });
