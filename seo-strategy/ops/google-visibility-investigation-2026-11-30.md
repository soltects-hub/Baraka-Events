# Google visibility investigation — 30 Nov 2026

Question: "Why can't I find Baraka Events on Google?"

**Answer: Baraka Events is indexed and findable by name. It is not deindexed. Three things together explain why it can't be found:**
1. The bare domain `barakaevents.com` is broken. It points to an old Framer site and returns an error.
2. Commercial searches ("event planner Lahore" and the like) rank only on page 2, positions 12–17.
3. "Baraka" collides with another business, "Al Baraka Events", a marriage hall in Sheikhupura.

## Evidence

### A. Indexing (Google's own data)
Source: Search Console via the repo's service account (`sc-domain:barakaevents.com`, siteFullUser), report `seo-report/2026-11-30`, window 31 Oct – 27 Nov 2026.

- **URL Inspection:** 42 of 42 inspected URLs are `PASS · Submitted and indexed`. In every one, Google's canonical equals ours (www).
  - Homepage last crawled 2026-11-28; oldest crawl 2026-08-29 (three blog posts).
  - Not in the inspection sample: 11 sitemap URLs (about, experiences, portfolio, gallery, team, contact, venues and 4 venue pages). Nothing suggests they are unindexed; the daily job samples URLs.
- **Sitemap:** `https://www.barakaevents.com/sitemap.xml` has 53 URLs, 0 errors, 0 warnings, last downloaded 23 Nov.
- **Totals (28 days):** 33 clicks, 3,630 impressions, CTR 0.9%, average position 21.6.
- **Manual actions and security issues:** not exposed by the API this job uses. The owner checks them in the Search Console UI (one click; see the owner actions).
- **Verdict:** **not deindexing, not a crawl failure.** It is a ranking and authority problem plus a broken alternate domain.

### B. Where Baraka appears (Search Console, Google's measured average position, 28 days)
Live Google result pages could not be recorded from the cloud: google.com answered every automated query with its "unusual traffic" CAPTCHA, which we do not bypass. The positions below are Google's own averages for the real searches people made.

| Query | Position | Impressions | Clicks | Page shown |
|---|--:|--:|--:|---|
| baraka events | **3.0** | 34 | 3 | `/` |
| baraka events lahore | **1.0** | 1 | 0 | `/` |
| baraka events pakistan, barakaevents.com | — | 0 | 0 | not searched in the window |
| event planner in lahore | 12.3 | 70 | 2 | `/` |
| event planner lahore | 16.6 | 97 | 1 | `/` |
| event planners in lahore | 13.8 | 75 | 2 | `/` |
| best event planner in lahore | 12.4 | 76 | 1 | `/` |
| best event planners in lahore | 7.9 | 28 | 0 | `/` |
| wedding planner in lahore | 13.6 | 8 | 0 | `/` |
| wedding planner lahore | 15.3 | 7 | 0 | `/` |
| best wedding planner in lahore | 38.4 | 13 | 0 | `/` |
| wedding event planner in lahore | 36.0 | 16 | 0 | `/` |
| luxury event planners in lahore | 17.7 | 15 | 0 | `/` |
| corporate event planner in lahore | 11.5 | 12 | 0 | `/` |
| birthday event planner in lahore | 55.3 | 9 | 0 | birthday blog guide |
| catering services lahore | — | 0 | 0 | **not visible** (no page exists live) |
| mehndi / barat / walima planner lahore | — | 0 | 0 | **not visible** |

- **Brand collision:** "al baraka events" (22 impressions), "al baraka event complex", "al baraka marriage hall" and "al baraka events sheikhupura" are a *different* business. Google shows Baraka for some of these, but people searching "Baraka Events" also see that business.
- **Wrong domain in results:** Search Console recorded `http://barakaevents.com/` itself as a result (position 4). Clicking it currently errors (see C).

### C. Domain
| Check | Result (30 Nov) |
|---|---|
| `https://www.barakaevents.com/` (normal, Googlebot and mobile user agents) | 200, no `x-robots-tag`, no bot challenge |
| `http://www.` → `https://www.` | one 308 hop |
| `/about/` → `/about` | one 308 hop (no chains) |
| Unknown URL | real 404 with `noindex, nofollow` |
| robots.txt | `Allow: /` plus sitemap |
| `/index.html` | **200 duplicate of the homepage** → fixed in PR #96 (301 to `/`) |
| **`barakaevents.com` (bare)** | **A records 31.43.160.6 / 31.43.161.6 = Framer B.V. (RIPE). No response or 503. `http://` 308 → `https://barakaevents.com/` (Framer)** |
| `www` DNS | CNAME `506f5e271cdd4107.vercel-dns-017.com` (Vercel), correct |
| Nameservers | `ns1/ns2.greengeeks.net` |
| Site links to the bare domain | none (checked `/`, `/about`, `/contact`, a service page and the repo) |
| Business Profile website field | `https://www.barakaevents.com/` (correct, `sprint-2/5-gbp-package.md`) |
| Schema | LocalBusiness `url` = www; `sameAs` lists Instagram, Facebook, YouTube and LinkedIn |

### D. Technical SEO
Full log: `ops/technical-issues.md` (T1–T17). Nothing on the www site blocks crawling or indexing.
- 0 non-200 pages among 53.
- 0 noindex on real pages.
- Canonicals all self-referencing on www.
- Structured data parses.
- CLS 0.
- **Mobile LCP 5.0–5.6 s (lab)**: a ranking drag, not an indexing blocker.

### E. What Google rewards for "event planner / wedding planner Lahore"
- AI and search results for these queries lean on **directories and editorial lists**: wezoree.com vendor pages, brandsynario.com "Lahore planners" roundups, tribune.com.pk features, shadiyana.pk.
- They also lean on **map listings with many reviews**: ChatGPT ranks by reviews. Baraka has 5.0 from 40 reviews; the planners above it have 58–199.
- Baraka is on none of those third-party pages, so its homepage carries every query alone. The service pages are weak, e.g. `/services/event-management` at position 44.6 despite 141 impressions.

## Root causes, ranked

| Rank | Issue | Evidence | Impact | Fix | Who |
|---|---|---|---|---|---|
| **Critical** | Bare domain points to Framer, so it errors | A records, RIPE, Search Console shows `http://barakaevents.com/` as a result | Anyone typing `barakaevents.com`, old links, and Google results on that URL hit an error. A likely reason the owner "can't find the site" | 2 DNS steps (T1) | **Owner** |
| **High** | Commercial rankings on page 2, homepage-only | Table B: positions 12–17, service pages 36–55 | Little traffic from buyers | PRs #90 → #93 → #96 (catering page, anchors, links, title); reviews and citations | Owner approves; then routine |
| **High** | Weak third-party authority and reviews | Not on wezoree, brandsynario or shadiyana; 40 reviews vs 58–199 | Google and AI prefer the directories and the well-reviewed planners | Review routine (O2), listings (O7), outreach (O8) | **Owner** |
| **Medium** | Brand collision with "Al Baraka Events" | Search Console queries | Brand searches show another business | Consistent name "Baraka Events, Lahore" everywhere; a complete Business Profile; reviews mentioning "Baraka Events" | Owner (profile), routine (monitor) |
| **Medium** | Catering, mehndi, barat and walima invisible | 0 impressions | Missing high-demand searches (catering 1,000/mo) | Catering page in PR #90; service pages already exist for mehndi, barat and walima, with H1s in PR #90 | Owner approves |
| **Low** | Mobile LCP 5–5.6 s | Lighthouse lab | Ranking drag | Backlog B6 | Routine |
| **Low** | `/index.html` duplicate | 200 response | Minor duplicate | PR #96 (301) | Done in branch |

## Recovery plan

| P | Task | Evidence | Action | Expected impact | Status | Verify by |
|---|---|---|---|---|---|---|
| P0 | Fix the bare domain | C | T1 DNS steps | Bare domain works; no error results | owner | Daily site-audit "apex" line shows a 308 to www |
| P0 | Check manual actions and security issues | API can't see them | Search Console UI → Security & Manual Actions | Rules out penalties | owner | Screenshot or "No issues detected" |
| P1 | Release PR #90 → #93 → #96 | B | Merge in order after review | Catering visible; "event planner in lahore" toward the top 10 | in PR | keyword tracker +14/+28 days |
| P1 | Request indexing after release | — | Search Console → URL Inspection → Request indexing for `/`, `/services/catering-services` and the wedding, event-management and corporate pages | Faster recrawl | after release | Inspection shows the new crawl date |
| P2 | Reviews | E | Review routine (O2) | Map and ChatGPT ranking | owner | Weekly review count |
| P2 | Listings: Shadiyana décor and catering, Bing Places, Apple, Wezoree vendor page | E | Submit (O7) | Citations that Google and AI read | owner | URLs live |
| P2 | Outreach #1–#10 | E | Approve one at a time (O8) | Editorial mentions | owner | Referring domains |
| P3 | Answer buyer questions with impressions | AEO data | Backlog B9 | Long-tail visibility | ready (routine) | AEO collector |
| P3 | Mobile LCP pass | T13 | Backlog B6 | Ranking drag removed | ready (routine) | Lighthouse |
