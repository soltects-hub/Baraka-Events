# Technical SEO issue log

Every issue has evidence, a status and an owner. Status: ✅ verified OK · 🔧 fix prepared (PR) · ⛔ blocked on owner · 📋 backlog. Last full check: 30 Nov 2026.

| # | Check | Result (evidence) | Status | Owner / next step |
|---|---|---|---|---|
| T1 | **Bare domain `barakaevents.com` returns HTTP 503** | See "T1 root cause" below. In every site audit from 26 to 30 Nov (`data/site-audit/*`), the apex returned 503. | ⛔ | Owner: the 2 DNS steps below |
| T2 | www / non-www and http → https | `http://www.` → 308 → `https://www.` (Vercel). `http://barakaevents.com` → 308 → `https://barakaevents.com` (Framer, then 503). It will be correct once T1 is fixed | ⛔ via T1 | — |
| T3 | Canonical URLs | All 53 sitemap pages carry a self-referencing canonical on `https://www.barakaevents.com` (site-audit 30 Nov: 0 canonical issues) | ✅ | — |
| T4 | XML sitemap | `seo:verify-sitemap`: 53 URLs live, 54 on PR #90+ branches (catering page); all current, no duplicates | ✅ | — |
| T5 | robots.txt | HTTP 200, allows crawling, references the sitemap (site-audit) | ✅ | — |
| T6 | Indexing | Search Console URL Inspection (daily report): 0 problems among inspected URLs (`data/seo/2026-11-30.md`) | ✅ | — |
| T7 | Soft-404s / non-200 pages | 0 non-200 across 53 sitemap URLs. Unknown paths return the NotFound page | ✅ | — |
| T8 | Redirect chains | 54 redirects in `vercel.json`; no chains seen in the crawl (every sitemap URL answers 200 directly) | ✅ | — |
| T9 | Titles and meta descriptions | 4 length issues (homepage title 61; two venue titles 61 and 67; Sumbal Chak description 167) | 🔧 PR #96 | Owner approval |
| T10 | Schema | JSON-LD parses on every page. FAQPage on 16 pages; LocalBusiness, Service and BreadcrumbList on service pages. Blog FAQs render as paragraphs, so posts had no FAQPage. Fixed: 12 posts emit FAQPage from their visible FAQ sections | 🔧 PR #100 (B7) | Owner approval |
| T11 | Mobile responsiveness | Catering page at 390 px: no horizontal scroll. Lighthouse mobile layout shift 0 on `/` and `/services/wedding-planning` | ✅ | — |
| T12 | Broken internal and external links | Internal: every link target in the crawl is a sitemap URL that returns 200. External (2 Dec, new weekly check in `site-audit.mjs`): 14 unique URLs, **0 broken**. Blocked by a bot check (not counted as broken): `aqi.punjab.gov.pk/lahore` 403 (4 blog posts link it, also 403 to curl from the cloud) and Instagram 429. Unverified: YouTube profile (a Node header-size limit; curl returns 200) | ✅ | Weekly on Sundays. Owner: open the Punjab AQI link once from Pakistan to confirm it loads for visitors |
| T13 | Performance / Core Web Vitals | Lighthouse 12.6 mobile (lab, 30 Nov): `/` perf 66, LCP 5.6 s, FCP 4.5 s, CLS 0, TBT 60 ms; `/services/wedding-planning` perf 72, LCP 5.0 s, FCP 4.0 s, CLS 0, TBT 0. LCP element is the hero image. Render-blocking CSS ~0.3 s, ~48 KiB unused JS, two web fonts ~88 KiB. Server response 30 ms. PageSpeed API (field data) quota exhausted. **Diagnosis (1 Dec, Lighthouse 12.6 mobile on the local build):** LCP 5.2 s = TTFB 0.46 s + load delay 0 + load 0.07 s + **render delay 4.7 s**. The hero image is already optimised (srcset, `fetchpriority`, no animation). With all JS removed: FCP 3.2 s, LCP 4.4 s, so ~0.8 s is caused by `createRoot` re-rendering the prerendered page; the rest is first-paint CPU (2,076 DOM nodes, 100 KB CSS → 937 ms style/layout at 4× throttle). Unthrottled observed LCP: 0.74 s | 📋 B6 (owner decision) | Options in backlog B6: each is structural and could change rendering, so approval is needed |
| T14 | Commercial pages internally linked | All 11 service pages are linked from the navbar, footer and /services. Catering had 0 blog links and birthday 1 | 🔧 PR #96 | Owner approval |
| T15 | Duplicate / thin content | No duplicate titles found. Service pages run ~500–660 words; venue pages are the thinnest (public facts only, by design) | ✅ | — |
| T17 | `/index.html` duplicate of the homepage | `https://www.barakaevents.com/index.html` returned 200 (30 Nov) | 🔧 PR #96 (`3b55cd0`, 301 → `/`) | Owner approval |
| T18 | Google shows the bare domain as a result | Search Console 31 Oct–27 Nov: `http://barakaevents.com/` with 1 impression at position 4. The click lands on the Framer error | ⛔ via T1 | Owner DNS |
| T19 | **Vercel security checkpoint on the live site** | From about 09:50 UTC on 3 Dec, after the #106 release, every path (`/`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/services/catering-services`) returns **HTTP 403 "Vercel Security Checkpoint"** to curl from the cloud (`x-vercel-mitigated: challenge`). The 04:00 UTC audit that morning got 200 on all 53 pages. Another session's live release checks passed at about 09:48 UTC, so the challenge was switched on shortly after or is specific to this cloud IP. Verified search bots (Googlebot, Bingbot) normally pass Vercel challenges. AI crawlers and fetchers (ClaudeBot, GPTBot, PerplexityBot, ChatGPT browsing) may not, which would undo the GEO/LLMO work, `/llms.txt` included. The routine's own site audit will also fail | ✅ cleared 4 Dec | Owner: Vercel → Project → Firewall. Check whether Attack Challenge Mode or a bot-protection or challenge rule was switched on (possibly in response to O19). If it was, either turn it off or add a bypass for known AI crawlers and keep robots.txt, sitemap.xml and llms.txt reachable. Then check Search Console URL inspection (live test) for `/` — **4 Dec 04:00 UTC: `/`, `/robots.txt`, `/llms.txt` and the catering page all return 200 again; the site audit crawled 54 pages, 0 non-200.** Cause not identified (it may have been temporary mitigation after the deploy). The routine re-checks daily |
| T16 | Cannibalisation | 12 of 25 tracked commercial keywords are answered by `/` instead of their service page (`data/keyword-tracker/2026-11-30.md`) | 🔧 PR #96 (anchors), 📋 B1 | — |

## T1 root cause and the exact fix

**Evidence (30 Nov 2026):**
- `barakaevents.com` A records: `31.43.160.6` and `31.43.161.6`. RIPE RDAP shows that range (`31.43.160.0–31.43.161.255`) belongs to **Framer B.V.**
- `www.barakaevents.com` is a CNAME to `506f5e271cdd4107.vercel-dns-017.com`, which is correct and serves the site.
- Nameservers: `ns1.greengeeks.net` and `ns2.greengeeks.net`, so DNS is edited in GreenGeeks.

The apex still points at an old Framer site, so Framer answers and returns 503.

**Fix (owner; about 10 minutes, no code):**
1. **Vercel:** open Project `baraka-events`, then Settings → Domains. Add `barakaevents.com` and choose "Redirect to `www.barakaevents.com`" (308). Vercel then shows the exact A record value to use for the apex. Copy it; Vercel's long-standing apex IP is `76.76.21.21`, but use whatever the page shows.
2. **GreenGeeks DNS** (cPanel → Zone Editor → barakaevents.com):
   - Delete the two A records for `barakaevents.com` that point to `31.43.160.6` and `31.43.161.6`.
   - Add one A record: name `barakaevents.com` (`@`), value = the IP from step 1, TTL 14400.
   - Do **not** change the `www` CNAME, MX, TXT or any other record.
3. Wait for DNS (up to the 4-hour TTL), then check: `curl -I https://barakaevents.com/` should return 308 to `https://www.barakaevents.com/`. The daily site audit reports the result automatically.

## T20 — Competitor collector loses sitemaps behind bot checks (29 Dec 2026)
- Since 27 Dec, `tools/competitors.mjs` returns no sitemap for Tulips (HTTP 429), a2z and Peony (homepage bot check "One moment, please…"). That produced a false "a2z 5 new / 1,567 removed" on 27 Dec.
- a2z's `sitemap_index.xml` still returns 200 when fetched directly.
- Proposed fix (not done; the routine doesn't rebuild collectors): try `sitemap_index.xml` before parsing the homepage, and mark a competitor UNTESTED instead of "removed" when the fetch is blocked.
- Status: open.

## T21: Walima guide dropped from the index (31 Dec 2026)
- URL Inspection in `seo-report/2026-12-30` shows `/blog/walima-reception-planning-guide` as **"Crawled – currently not indexed"** (last crawl 7 Nov). It was "Submitted and indexed" on 20, 27 and 29 Dec, and it has 0 impressions in the 30 Nov–27 Dec window.
- The same snapshot's "null" verdict for `/blog/top-wedding-venues-lahore-2025` is an API error (HTTP 500), not an indexing problem: that page has 39 impressions.
- Inspection results have fluctuated before (the catering page, 10–12 Dec), so re-check on the next snapshots.
- Owner action if it persists: Search Console → URL Inspection → Request indexing (same step as O28).
- Status: open.
