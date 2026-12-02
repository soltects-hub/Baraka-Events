/**
 * Build-time sitemap generator.
 * Derives every indexable URL from the same route/data sources the app renders
 * from (src/seo/seoConfig.ts routes + src/lib/posts.ts), so the sitemap never
 * drifts out of sync with what actually exists on the site.
 *
 * Run via `npm run sitemap`, or automatically as part of `npm run build`.
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { posts } from '../src/lib/posts';
import { services } from '../src/lib/services';
import { publishedVenues } from '../src/lib/venues';
// Build-time-only import — generate-sitemap.ts runs via tsx, never bundled,
// so reading verifiedDate here does not put verification data in the client.
import { getVenueVerification } from '../src/data/venuesVerification';
import { vendors } from '../src/lib/vendors';
import { seoConfig, routes } from '../src/seo';

interface SitemapUrl {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  lastmod?: string;
}

// Static pages don't have a natural per-page "last updated" date the way
// posts do (post.publishedISO) — bump this when their content meaningfully
// changes, month precision is enough for a sitemap.
const staticLastmod = '2026-09';

// Day-precision lastmod for the pages actually edited in the page-2 -> page-1
// pass on 2026-09-09: the homepage and /services H1s, and the four service
// pages that absorbed 301 equity from the legacy blog URLs and were expanded
// from ~200 to ~500-650 words. Everything untouched keeps month precision, so
// lastmod stays a real signal rather than a blanket timestamp.
const editedLastmod = '2026-09-09';
// The homepage changed again on 2026-10-06: every FAQ answer is now in the HTML
// (previously only the open one), two query-driven FAQs were added, and the
// body links to /services/event-management and /services/event-decoration.
// /about gained a link to /services/event-management the same day.
// Day precision, and only for pages that actually changed.
//
// 2026-10-08 (UTC; 2026-10-09 in Pakistan): the courtyard-wedding photograph was removed from the homepage "Selected Work" strip
// and archive ring and from the Portfolio page (commits 6e16229 / 364cd9c). Those two pages carried that date until the
// corporate pass below changed their visible content again.
// 2026-10-12: the ranking pass. Pages whose copy, FAQs, links or search snippets changed: /services, /services/event-management
// (description + organizer FAQ), /services/corporate-events (description, scale wording, quote brief, cost FAQ), /services/wedding-planning
// (related link), /services/mehndi-events (outdoor FAQ), /services/nikkah-events (booking-pattern claim removed from an FAQ), /contact (snippet + heading), /about and /experiences (scale wording),
// and /blog (several titles and excerpts shown in the index changed). The posts carry their own updatedISO. UTC date of the last
// content commit, never a predicted one; the venue entries and every page not listed here keep the date they had.
// (No route uses the 2026-10-12 ranking-pass date any more; /services/event-management moved to aeoLastmod.)
// 2026-10-16: the corporate growth pass. /services/corporate-events (rewritten sections, FAQs and enquiry path), the /services hub (renders each
// service intro, so the corporate intro moved it), /experiences (corporate section), /portfolio and the homepage (the two corporate cards and the
// brands-strip caption), and /blog (two corporate post titles and excerpts shown in the index changed). The two corporate posts carry their own
// updatedISO. UTC date of the content commit, never a predicted one.
const corporatePassLastmod = '2026-10-16';
// 2026-10-20: owner-approved photo swaps. The homepage (Weddings panel photo, birthday card and archive ring) and /portfolio (birthday card, whose
// unverified guest count, venue, year and programme details were removed) changed visibly. UTC date of the content commit, never a predicted one.
// (The homepage's lastmod has since moved to sprint1Lastmod, so this date is no longer used by any route.)
// 2026-10-20: unsupported in-house / own-team staffing and equipment claims were reworded to what Baraka designs, plans and manages. Pages whose visible
// text changed: /team, /experiences and /services/event-decoration (the homepage already moved with the photo pass; the two guides carry updatedISO).
const claimsPassLastmod = '2026-10-20';

// 2026-10-22 commercial-copy pass: the pages whose visible text actually changed (luxury wedding planner
// targeting, decor content, contextual copy on portfolio/gallery/team/contact). Title-only blog edits
// are deliberately not bumped; the two posts that gained links carry their own updatedISO.
const seoPassLastmod = '2026-10-22';
// 2026-10-25: the six individual-function service pages gained new sections, FAQs and links to the existing guides,
// and /gallery gained its archive breakdown. The two blog meta descriptions and the /team meta description
// changed only in the head, so they are not bumped.
const functionPassLastmod = '2026-10-25';
// 2026-11-02: /about gained the "at a glance" fact sheet (services, address, founder, hours, how to enquire). UTC date of the
// content commit, never a predicted one. The homepage heading spacing and two title tags are not content changes.
const aboutPassLastmod = '2026-11-02';
// 2026-11-24 SEO sprint 1: owner-confirmed booking wording (homepage FAQ, /services and five service pages),
// wedding-planning H1, answer-first intro and owner facts. Posts carry their own updatedISO.
const sprint1Lastmod = '2026-11-24';
// 2026-11-25 AEO pass: owner-confirmed keyword H1s, answer-first intros and booking/catering FAQs on eight service pages.
const aeoLastmod = '2026-11-25';
// 2026-11-26 content pass: new /services/catering-services page (facts from src/lib/foodMenu.ts) and a walima related-service link.
const contentLastmod = '2026-11-26';
// 2026-11-30 keyword pass: homepage title and descriptive service anchors in the About copy.
const keywordPassLastmod = '2026-11-30';
// 2026-12-01 AEO pass: event-management price-list and contact FAQs.
const aeoDec1Lastmod = '2026-12-01';
const SERVICE_LASTMOD_OVERRIDES: Record<string, string> = {
  'catering-services': contentLastmod,
  'event-management': aeoDec1Lastmod,
  'corporate-events': keywordPassLastmod,
  'wedding-planning': sprint1Lastmod,
  'mehndi-events': aeoLastmod,
  'event-decoration': aeoLastmod,
  'birthday-events': keywordPassLastmod,
  'nikkah-events': aeoLastmod,
  'barat-events': aeoLastmod,
  'walima-events': contentLastmod,
  'engagement-events': functionPassLastmod,
};
// All ten now carry day-precision: the first four were expanded on the
// page-2 pass, the remaining six (the individual wedding functions plus
// birthdays) in the follow-up that took them from ~200 to ~500-660 words.
const EDITED_SERVICE_SLUGS = new Set([
  'wedding-planning',
  'event-management',
  'event-decoration',
  'corporate-events',
  'nikkah-events',
  'mehndi-events',
  'barat-events',
  'walima-events',
  'engagement-events',
  'birthday-events',
]);

const staticRoutes: SitemapUrl[] = [
  { path: routes.home, changefreq: 'weekly', priority: '1.0', lastmod: keywordPassLastmod },
  { path: routes.experiences, changefreq: 'weekly', priority: '0.9', lastmod: claimsPassLastmod },
  { path: routes.about, changefreq: 'monthly', priority: '0.8', lastmod: aboutPassLastmod },
  { path: routes.portfolio, changefreq: 'weekly', priority: '0.8', lastmod: seoPassLastmod },
  { path: routes.gallery, changefreq: 'weekly', priority: '0.7', lastmod: functionPassLastmod },
  { path: routes.team, changefreq: 'monthly', priority: '0.6', lastmod: seoPassLastmod },
  { path: routes.contact, changefreq: 'monthly', priority: '0.8', lastmod: seoPassLastmod },
  { path: routes.blog, changefreq: 'weekly', priority: '0.8', lastmod: corporatePassLastmod },
  { path: routes.services, changefreq: 'weekly', priority: '0.9', lastmod: sprint1Lastmod },
  // /venues and /vendors are deliberately left out while they carry no real
  // listings (both index pages are `noindex` until Phase 2 — see
  // VenuesIndexPage.tsx / VendorsIndexPage.tsx). A sitemap entry for a
  // noindex page is a contradiction worth avoiding. Once either array holds
  // a real, verified entry, its index page belongs here too.
  ...(publishedVenues.length > 0 ? [{ path: routes.venues, changefreq: 'weekly' as const, priority: '0.8', lastmod: staticLastmod }] : []),
  ...(vendors.length > 0 ? [{ path: routes.vendors, changefreq: 'weekly' as const, priority: '0.7', lastmod: staticLastmod }] : []),
];

const postRoutes: SitemapUrl[] = posts.map((post) => ({
  path: routes.blogPost(post.slug),
  changefreq: 'monthly',
  priority: '0.7',
  // updatedISO exists only on posts whose content was genuinely revised after
  // publication; everything else keeps its publish date.
  lastmod: post.updatedISO ?? post.publishedISO,
}));

const serviceRoutes: SitemapUrl[] = services.map((service) => ({
  path: routes.servicePage(service.slug),
  changefreq: 'monthly',
  priority: '0.8',
  lastmod: SERVICE_LASTMOD_OVERRIDES[service.slug] ?? (EDITED_SERVICE_SLUGS.has(service.slug) ? editedLastmod : staticLastmod),
}));

// Empty today (see src/lib/venues.ts / src/lib/vendors.ts) — these produce
// zero URLs until Phase 2 adds real, verified listings, at which point they
// need no further changes here.
const venueRoutes: SitemapUrl[] = publishedVenues.map((venue) => ({
  path: routes.venuePage(venue.slug),
  changefreq: 'monthly',
  priority: '0.7',
  lastmod: getVenueVerification(venue.slug)?.verifiedDate ?? staticLastmod,
}));

const vendorRoutes: SitemapUrl[] = vendors.map((vendor) => ({
  path: routes.vendorPage(vendor.slug),
  changefreq: 'monthly',
  priority: '0.6',
  lastmod: vendor.verifiedDate,
}));

const urls = [...staticRoutes, ...postRoutes, ...serviceRoutes, ...venueRoutes, ...vendorRoutes];

const body = urls
  .map((u) => {
    const loc = `${seoConfig.site.url}${u.path}`;
    const lastmod = u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : '';
    return `  <url>\n    <loc>${loc}</loc>${lastmod}\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`;
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

const outPath = resolve(process.cwd(), 'public/sitemap.xml');
writeFileSync(outPath, xml, 'utf8');
console.log(`sitemap.xml written to ${outPath} (${urls.length} URLs)`);
