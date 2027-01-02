# Task board

Updated: 2 Jan 2027. Status: ✅ done · 🔄 in progress · ⏳ waiting on owner · 🟠 blocked · 📋 ready for approval

## Waiting on the owner

| # | Item | Why it matters | Status |
|---|---|---|---|
| O1 | Confirm true **business hours** | Blocks every directory listing and the Profile fix; conflicts today | ⏳ |
| O2 | Start the **review routine** (`execution/review-system.md`) | ChatGPT ranks by review count; Baraka 40 vs 63–199 | ⏳ |
| O3 | Add **Search Console TXT** record, then Verify | Business ownership of Search Console | ⏳ |
| O4 | **Fix the bare domain**: the apex A records point to **Framer** (31.43.160.6 / .161.6). Add `barakaevents.com` in Vercel (redirect to www), then replace the 2 A records in GreenGeeks with Vercel's apex IP | Every audit since 26 Nov: HTTP 503. AI and old links hit a dead site | ⏳ exact steps: `ops/technical-issues.md` T1 |
| O5 | Review and **approve the Sprint 1 branch** for release | Cost guide + wedding page + booking wording + 404 fix | 📋 `seo/sprint-1-2026-11-24` |
| O6 | Review the **AEO branch** (builds on Sprint 1) | 8 service pages: H1s, answer-first intros, owner FAQs | 📋 `seo/aeo-2026-11-25` |
| O7 | Approve **directory listings** (Shadiyana Décor + Catering, Bing, Apple, Clutch) | Citations AI already reads | 📋 `sprint-2/1-directory-listings.md` |
| O8 | Approve **outreach** #1–#10, one at a time | Third-party mentions | 📋 `sprint-2/3-authority-outreach.md` |
| O9 | Answer the **7 case-study questions** (mehndi set) | Proof content | ⏳ `sprint-2/4-case-studies.md` |
| O10 | ~~Reconfirm menu prices Rs. 2,200–6,700 per person~~ | **Owner confirmed accurate and approved for publication, 2 Dec 2026** | ✅ |
| O11 | Apply the **Business Profile package** | Category, services, description, photos, posts | 📋 `sprint-2/5-gbp-package.md` |
| O12 | Re-authorise **Vercel** (Gmail sending is optional now: the Sunday email notification carries the report) | Preview testing | ⏳ |
| O13 | Manual AI tests from Lahore: Gemini, Perplexity, AI Overviews | Untestable from the cloud | ⏳ `sprint-2/6-ai-visibility-method.md` |
| O14 | ~~Attach repo + connectors to the routine~~ | Solved 25 Nov: the routine now runs in a home session that has both (end-to-end test passed) | ✅ |
| O15 | Check your inbox for the **TEST** weekly-report email sent 25 Nov (subject starts "TEST — Baraka Events") | Confirms the email path; nothing else can confirm delivery | ⏳ |
| O16 | **Do not archive** the session "Baraka Events — Daily Growth Routine (home session)" | It holds the routine's repo and connector access | ℹ️ |
| O17 | Approve the **catering page** release candidate (then PR #93, the venues article, which stacks on it) (PR #90: Sprint 1 + AEO + `/services/catering-services`) and confirm the menu prices (O10) | "catering services lahore": 1,000 searches/mo, 0 impressions today | ✅ released 3 Dec via #106 |
| O18 | GA4 lead tracking | Released 1 Dec: PR #97 → `ad80363`, verified live (`generate_lead` with method/link_section; no duplicates) | ✅ |
| O29 | **Vercel security checkpoint on automated visitors.** From about 09:50 UTC on 3 Dec, this cloud session gets HTTP 403 "Vercel Security Checkpoint" on every path, robots.txt, sitemap.xml and llms.txt included. Check Vercel → Firewall for Attack Challenge Mode or a bot or challenge rule. If one is on, allow verified bots and AI crawlers (or turn it off) | AI assistants and the routine's audit may be blocked right after the GEO/LLMO release (`ops/technical-issues.md` T19). It may be specific to this IP: the live checks at about 09:48 UTC passed | ✅ cleared by 4 Dec 04:00 UTC (all 200 again); still worth a look at the Vercel Firewall log |
| O28 | **Search Console after release:** resubmit `sitemap.xml`; URL Inspection → Request indexing for `/`, `/services/catering-services`, `/services/event-management`, `/services/wedding-planning`, `/services/corporate-events` | Starts the 14/28-day measurement of release #106 | ⏳ |
| O27 | Review **PR #105** (entity markup + `/llms.txt`; stacked on #100). Release order: #90 → #93 → #96 → #99 → #100 → #105 | Brand collision with "Al Baraka Events"; AI assistants get a factual summary | ✅ released 3 Dec via #106 |
| O26 | **GA4 settings** (property 544826662): (1) Admin → Events (or Key events) → mark `generate_lead` as a key event; (2) Admin → Custom definitions → create event-scoped dimensions `method` and `link_section`; (3) **unmark** `page_view`, `session_start`, `first_visit` and `user_engagement` as key events (they make every visit a conversion) | The connector can read GA4 but has no write permission | ⏳ |
| O25 | **Contact form still sends nothing (urgent).** The 3 Dec production build (fresh) has no Formspree endpoint, so the Vercel variable is not reaching Production. In Vercel → baraka-events → Settings → Environment Variables, check the name is exactly `VITE_FORMSPREE_ENDPOINT` (with underscores) and that **Production** is ticked, then Deployments → latest → Redeploy | Live console: "VITE_FORMSPREE_ENDPOINT is not set" | ⏳ **urgent** |
| O24 | Mobile conversion (one-tap WhatsApp + call on phones) | Released 1 Dec: PR #101 → `61aea24`, verified live | ✅ |
| O23 | Confirm which **event types** Baraka has actually run: pop-up, cultural, exhibition, networking, virtual, sports, bridal shower, school/university, charity, Eid. Reply yes/no for each (a past example helps) | Search Console (1 Dec) shows "best [type] event planner in lahore" with 90 impressions in total and no page naming these types: pop-up 31 (position 24.5), **cultural 15 (position 6.1)**, exhibition 7, networking 7, virtual 5, sports 4. Only confirmed types will be added (one FAQ plus a line on the event-management or corporate page) | ⏳ (`data/aeo/2026-12-01.md`) |
| O22 | Review **PR #100**: FAQPage schema on 12 blog posts + event-management price-list and contact FAQs (stacked on #99) | Blog FAQs gain rich-result eligibility; the page answers the price-list and contact searches it gets | ✅ released 3 Dec via #106 |
| O21 | Review **PR #99** (contextual blog links to the wedding-planning and event-management pages; stacked on #96) | 12 of 25 commercial keywords ranked by the homepage | ✅ released 3 Dec via #106 |
| O20 | Review **PR #96**: homepage title, descriptive anchors, money-page links, 2 FAQs, title lengths (stacked on #93) | 12 of 25 commercial keywords ranked by the homepage | ✅ released 3 Dec via #106 |
| O19 | **GA4 bot traffic:** about 97% of recorded sessions are bot-pattern "Direct" (worldwide, no engagement). Consider a GA4 data filter or Vercel bot protection | Inflated traffic hides real performance; reports exclude Direct for now | 📋 owner decision |

## Prepared on working branches (not live)

- **PR #109 · Raleway + EB Garamond typography**: owner to review preview and approve. Next (separate PR, after fonts): align colour tokens to the charter palette (#000000, #171717, #777777, #FFFFFF, #FF960B).

- **PR #108 · The 2027 Celebration Edit (campaign)**: owner to approve or change the 3 privileges, 8 eligible services, 4 terms and the 31 Jan 2027 deadline (`src/campaign/config.ts`), then set `ownerApproved: true`. Evidence: `seo-strategy/evidence/campaign-2027-12-03/`.

| Branch | Contents | Verified |
|---|---|---|
| `seo/sprint-1-2026-11-24` | Cost guide refresh · wedding page H1/intro/owner facts · booking wording in 15 places · 404 → 301 | lint, build, sitemap, SEO parity vs main, render check |
| `seo/content-2026-11-28` (on top of content-2026-11-26) | Venues article: answer-first intro and a capacity FAQ from venues.ts figures; updatedISO 2026-11-28 | lint, build (56 routes), sitemap (54 URLs), dist render check, tracking guard · draft PR #93 |
| `seo/content-2026-11-26` (on top of AEO) | New `/services/catering-services` from foodMenu.ts facts; walima related link | lint, build (56 routes), sitemap (54 URLs), render + schema check, 390 px check, tracking guard · draft PR #90 |
| `seo/aeo-2026-11-25` (on top of Sprint 1) | 8 service pages: keyword H1s, answer-first intros, owner booking/catering FAQs, 2 unverifiable walima claims removed | lint, build (55 routes), sitemap, H1 render check, tracking guard |

## Next for the routine

- ✅ Thu 26 Nov (GEO): done. Baraka 0/5 in Claude. The brand query does not return barakaevents.com. Shadiyana is still missing Baraka (see the daily log).
- ✅ Fri 27 Nov (LLMO): done. Claude 0/20. ChatGPT Q04 absent, **Q05 #4 of 7**, Q06 absent; wall on the 4th query. The brand query still does not return barakaevents.com.
- ✅ Sat 28 Nov (content): venues article answer-first intro + capacity FAQ on `seo/content-2026-11-28` (draft PR #93, stacked on #90).
- ✅ Sun 29 Nov: first weekly report `ops/weekly-reports/2026-11-29.md` (email not sent: no Gmail tool). Scores: SEO 32, GEO 23 (see score-history.csv).
- ✅ Mon 30 Nov (SEO): done. "event planner lahore" 17.8; "event planner in lahore" fell to 12.1; `/` beats `/services/event-management` on 3 event-management queries.
- ✅ Tue 1 Dec (competitors): 0 new competitor pages; Keyword Planner refreshed; B1 part 2 → draft PR #99.
- ✅ Wed 2 Dec (AEO): 0 new questions; every question with impressions is answered or waits on O23 (no content invented). B8 external-link check done.
- ✅ Thu 3 Dec (GEO): Baraka 0/5 (Q02, Q04, Q05, Q13, Q16). The brand query still does not return barakaevents.com. Peony is named in 5/5. 2 unverified directory prospects (Sortlist, Bridebook) for the owner to check.
- ✅ Fri 4 Dec (LLMO): Claude 0/20 (same as 27 Nov); the brand query now finds no Baraka source at all. ChatGPT UNTESTED (Cloudflare human check).
- ✅ Sat 5 Dec (content): measurement-only. The event-management focus was already shipped in #106, and every candidate page changed in the 3–4 Dec releases (#106, #109, #112, #113), so a new edit would muddy the 17 Dec reading.
- ⚠️ Sun 6 – Tue 8 Dec: missed (scheduled task did not wake the home session; triggers arrived together on 9 Dec).
- ✅ Wed 9 Dec: AEO (0 actionable new questions) + late weekly report `ops/weekly-reports/2026-12-09.md` + B14 scan 3.
- ✅ Thu 10 Dec (GEO): Baraka 0/5 (Q07, Q08, Q14, Q15, Q17); the brand query still finds no Baraka page. The catering page moved to "Discovered – currently not indexed". 3 probable real lead events on 9 Dec.
- ✅ Fri 11 Dec (LLMO): Claude 0/20 (unchanged); ChatGPT UNTESTED (Cloudflare). Search Console: "event planner lahore" 11.5, average position 19.5, 5/38 keywords in the top 10.
- ✅ Sat 12 Dec (content): measurement-only (every candidate page was in the 3–8 Dec releases; reading due 17 Dec). "event planner lahore" 11.3, "event management company in lahore" 36.4.
- ✅ Sun 13 Dec: weekly report `ops/weekly-reports/2026-12-13.md` ("event planner in lahore" 9.4, page 1). PR #120 (interactive session) awaiting owner.
- ✅ Mon 14 Dec (SEO): all movers improving, 0 pages with falling clicks; first AI-assistant lead event (13 Dec). Catering page "Discovered – not indexed".
- ✅ Tue 15 Dec (competitors): 0 new competitor pages (a2z sitemap partly fetched again); no new media. Gap still catering. Avg position 18.9 (better than the 19.2 baseline for the first time).
- ✅ Wed 16 Dec (AEO): 0 new questions (no branch); B14 scan 4 done.
- ✅ Thu 17 Dec: GEO (0/5; rotation complete, 0/20) + 14-day release reading recorded in the backlog: "event planner in lahore" 9.9 (top 10), avg position 19.0, clicks 38; the catering page is still not indexed (O28); the homepage still outranks the service pages. 28-day reading 31 Dec.
- ✅ Fri 18 Dec (LLMO): Claude 0/20 (unchanged since 24 Nov); ChatGPT UNTESTED (Cloudflare). "event planner in lahore" 9.9 → 11.4 (watch until 31 Dec).
- ✅ Sat 19 Dec (content): one FAQ added to the birthday guide on `seo/content-2026-12-19` (**draft PR #132**). It answers the "party planner price/packages/rates in lahore" searches (positions 14.5–15.3) using only published, owner-confirmed facts (O10 menu range, 200-guest minimum) and links the unindexed catering page. No overlap with draft PR #130 (another session, 17 Dec), which touches a different post.
- ✅ Sun 20 Dec: weekly report `ops/weekly-reports/2026-12-20.md` (scores unchanged: SEO 32, GEO 23). **Google Ads: the only enabled campaign is Not eligible (ad groups paused), 0 impressions in 30 days. Owner decision.** a2z "569 new pages" is a sitemap artefact (3 real new portfolio posts).
- ✅ Mon 21 Dec (SEO): event-management queries improving (companies 20.0 → 12.5), event-planner group slipping ("event planner in lahore" 9.3 → 12.1, "best" 12.6 → 16.0) with the homepage title unchanged. No page with falling clicks; only the catering page is unindexed (O28). Hold edits until 31 Dec.
- ✅ Tue 22 Dec (competitors): 0 new pages across all 5 (full sitemaps); no new media. Gap still catering (O28). "event planner lahore" back in the top 10 (9.9). One form start on 21 Dec without a lead event (O25).
- ✅ Wed 23 Dec (AEO): 8 new questions, 0 actionable (nikkah definitions with no impressions; the rest covered, off-market or waiting on O28); no branch. B14 scan 5: 0 mentions, 0 prospects. **New probable lead from Google search on 22 Dec** (9 since 2 Dec).
- ✅ Thu 24 Dec (GEO, rotation 2): Baraka 0/5 (Q01, Q03, Q06, Q12, Q20). Anayat now leads the AI "in-house catering" answer through a Carats & Cake profile (added to outreach for an owner check). Avg position 18.1 (best so far).
- ✅ Fri 25 Dec (LLMO): Claude 0/20 (unchanged); ChatGPT UNTESTED (Cloudflare). Anayat now in 4 Claude answers via Carats & Cake. **Search Console: avg position 16.4, 7/38 in the top 10, "event planner in lahore" 9.0.**
- ✅ Sat 26 Dec (content): measurement-only (all money pages are in the 31 Dec reading). Evidence for the B1 decision recorded: the corporate page ranks 64–93 for corporate-planner queries that `/` answers at 15.7–20; its title lacks "planner". Search Console: position 15.9, 9/38 in the top 10.
- ✅ Sun 27 Dec: weekly report `ops/weekly-reports/2026-12-27.md`. **SEO score 32 → 35** (S2 band ≤10; S5 42/43); GEO 23. 12/38 keywords in the top 10; 3 organic lead events this week (11 since 2 Dec). Competitor fetch blocked by bot checks (untested).
- ✅ Mon 28 Dec (SEO): position 15.9; "event management companies" 5.7, "wedding event planner" 6.0, "event planner in lahore" 8.8. **Rankings up, clicks down (`/` 28 → 23); page-1 CTR gaps ("event management companies" 5.7 with 0 clicks)**: evidence for the 31 Dec B1 decision.
- ⚠️ Tue 29 Dec (competitors, PARTIAL): a2z diffed manually (1 new portfolio post, no service pages); Tulips HTTP 429 and Peony bot check → untested. The collector needs a `sitemap_index.xml` fallback (note for the owner/next session).
- ✅ Wed 30 Dec (AEO): 2 new questions, 0 actionable; no branch. B14 scan 6: 0 mentions, 0 prospects. Position 15.7 (best yet).
- ✅ Thu 31 Dec: GEO 0/5 (Q02, Q04, Q05, Q13, Q16; brand query still finds no Baraka page). **28-day reading of #106 recorded** (B2 "event planner in lahore" 8.9 ✅; B5 28.8; B1 wrong-page 11; B3 not indexed). **B1 step 1 → draft PR #146** (corporate page title + homepage anchor, planner wording). New: walima guide "Crawled – not indexed" (T21). 1 new AI-assistant lead (12 since 2 Dec).
- ✅ Fri 1 Jan (LLMO + Keyword Planner): Claude 0/20; ChatGPT UNTESTED (Cloudflare). **Keyword Planner refreshed** (`data/keywords/2027-01-01.json`): "event planner in lahore" 880 → 1,000/mo, "event management company in lahore" 140 → 170, "best event planner in lahore" 110 → 140. Position 15.0 (best yet). Walima guide still not indexed (T21).
- ✅ Sat 2 Jan (content): measurement-only. "event organizer in lahore" is rising on `/` by itself (21.4 → 16.1, 38 impressions); the "best event planner" blog post gets 0 impressions (its "best" claim needs review evidence, O2); `/index.html` already 301s to `/`. **2 new Google-search leads on 1 Jan (14 since 2 Dec).** Position 14.8 (best yet).
- Next: Sun 3 Jan weekly report.
