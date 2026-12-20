# Changelog

Newest first. One line per shipped or prepared change: date · what · where (branch/PR) · status.

- 2026-12-20 · Weekly report `ops/weekly-reports/2026-12-20.md` (incl. read-only Google Ads status check) · docs branch · delivered
- 2026-12-19 · Birthday guide price FAQ (published catering range, link to catering page) · `seo/content-2026-12-19` · draft PR #132 · awaiting approval
- 2026-12-17 · 14-day reading of release #106 recorded (B1/B2/B3/B5/B7/B15) · `ops/execution-backlog.md` · measure (28-day 31 Dec)
- 2026-12-13 · Weekly report `ops/weekly-reports/2026-12-13.md` · docs branch · delivered
- 2026-12-09 · Weekly report `ops/weekly-reports/2026-12-09.md` (late: 6–8 Dec runs missed) · docs branch · delivered
- 2026-12-04 · **RELEASED** Typography Raleway + EB Garamond (owner-approved 4 Dec): PR #109 squash-merged `adf04c7`, Vercel production success 09:41 UTC. Live: fonts 60/60 (5 pages × desktop/mobile: H1 EB Garamond, body Raleway, only those 2 faces load, no h-scroll, no JS errors), SEO 27/27, leads 23/23, identical to the pre-merge baseline. Contact form still has no Formspree endpoint (O25, owner Vercel variable). Campaign #108 paused by owner; #103/#104 untouched · main · live
- 2026-12-03 · Typography Raleway + EB Garamond (owner choice); 216 layout checks, leads 36/36, SEO diff 0, fonts 175→137 kB · `design/typography-2027` · draft PR #109 · awaiting owner approval. Palette alignment next, separate PR
- 2026-12-03 · Owner operating charter 2027 recorded (Raleway + Garamond, palette, production protection, workflow) · `ops/operating-charter-2027.md` · standing rules
- 2026-12-03 · Seasonal campaign "The 2027 Celebration Edit": announcement bar, festive layer, /celebration-edit-2027 (noindex). Off in production until `ownerApproved`; all offers/terms/deadline proposed. QA 231/231, lead regression 36/36, SEO diff 0 · `campaign/celebration-edit-2027` · draft PR #108 · awaiting owner approval
- 2026-12-03 · **RELEASED** SEO chain #90/#93/#96/#99/#100/#105 via #106 (merge `0648f2f`, prod deploy 09:48 UTC). Live: SEO 27/27, leads 24/24. #93–#105 closed as shipped. Contact form still without Formspree endpoint (owner Vercel variable) · main · live, measuring from 3 Dec
- 2026-12-03 · B14 scan 2 + GEO citations (Q02/Q04/Q05/Q13/Q16 + brand): 2 unverified directory prospects (Sortlist, Bridebook PK) added to the outreach list · docs branch · research only
- 2026-12-02 · O10 closed: owner confirmed catering range Rs. 2,200–6,700 per person for publication · — · confirmed
- 2026-12-02 · GEO/LLMO entity markup (alternateName, services OfferCatalog, Valencia and Lake City) + build-generated /llms.txt · `seo/entity-llmo-2026-12-02` · draft PR #105 (stacked on #100) · awaiting approval
- 2026-12-02 · Keyword tracker: +9 owner-priority keywords (wedding event management, mehndi/barat/walima planner, DHA/Bahria Town); baseline 0 impressions each · `tools/keyword-tracker.mjs` · live in the routine
- 2026-12-02 · Owner paused design work: logo PR #103 (and its comparison branch) and navbar PR #104 left as drafts; light-theme branch not pushed · —
- 2026-12-02 · Weekly external-link check in `tools/site-audit.mjs` (B8): first run 14 URLs, 0 broken, 2 bot-blocked, 1 unverified · docs branch · live in the routine (Sundays)
- 2026-12-01 · **RELEASED** GA4 lead tracking (PR #97 → `ad80363`) and mobile one-tap WhatsApp + call button (PR #101 → `61aea24`); production deploy success 10:11 UTC; 23/23 live checks · main · live, measuring
- 2026-12-01 · Found during release: contact form has no Formspree endpoint in production (pre-existing, O25); GA4 counts page_view/session_start/first_visit/user_engagement as key events (O26) · owner
- 2026-12-01 · Owner approved O18 + O24: tracking hardened (dedupe, placement, docs) in PR #97 `8423e51`; mobile one-tap WhatsApp + call button in draft PR #101 (stacked on #97); 35/35 Playwright checks · awaiting merge by owner
- 2026-12-01 · Mobile conversion audit (2-tap WhatsApp, no tap-to-call above the fold); proposal waits on owner (O24) · `ops/conversion-audit-2026-12-01.md` · proposal
- 2026-12-01 · AEO matcher: synonyms, plural folding, off-market filter (`tools/aeo-questions.mjs`); fresh snapshot `data/aeo/2026-12-01.*` · docs branch · live in the routine
- 2026-12-01 · B6 mobile LCP diagnosed (render delay 4.7 s; createRoot re-render ~0.8 s; first-paint CPU) · `ops/technical-issues.md` T13 · owner decision on options
- 2026-12-01 · B7 FAQPage schema on 12 blog posts (from visible FAQ sections) + B5 event-management price-list and contact FAQs · `seo/aeo-2026-12-01` · draft PR #100 (stacked on #99) · awaiting approval
- 2026-12-01 · B1 part 2: contextual blog links (farmhouse, venue guide, budget → wedding-planning; venue booking → event-management) · `seo/content-2026-12-01` · draft PR #99 (stacked on #96) · awaiting approval
- 2026-12-01 · Keyword Planner monthly refresh (`data/keywords/2026-12-01.json`; volumes unchanged) · docs branch · data
- 2026-11-30 · Commercial keyword tracker (`tools/keyword-tracker.mjs`, daily; `data/keyword-tracker/`, `data/keyword-history.csv`) · docs branch · live in the routine
- 2026-11-30 · AEO intent categories in `tools/aeo-questions.mjs` · docs branch · live in the routine
- 2026-11-30 · Keyword pass: homepage title, descriptive service anchors, catering and birthday money-page links, 4 title/meta lengths · `seo/content-2026-11-30` · draft PR #96 · awaiting approval
- 2026-11-30 · AEO: seminar/conference FAQ (corporate) and party-planner FAQ (birthday) · `seo/content-2026-11-30` · PR #96 · awaiting approval
- 2026-11-30 · GA4 `generate_lead` (WhatsApp, phone, email, contact form) · `tracking/ga4-lead-events-2026-11-30` · draft PR #97 · awaiting approval (tracking)
- 2026-11-30 · Bare-domain 503 root cause found (apex A records → Framer) and the exact fix written · `ops/technical-issues.md` T1 · owner DNS action
- 2026-11-28 · Venues article: answer-first intro and capacity FAQ · `seo/content-2026-11-28` · draft PR #93 · awaiting approval
- 2026-11-26 · Catering services page · `seo/content-2026-11-26` · draft PR #90 · awaiting approval
- 2026-11-26 · Growth collectors and runner · docs branch · live in the routine
- 2026-11-25 · AEO pass on 8 service pages · `seo/aeo-2026-11-25` · in PR #90 chain · awaiting approval
- 2026-11-24 · Sprint 1 (cost guide, wedding page, booking wording, 404 → 301) · `seo/sprint-1-2026-11-24` · in PR #90 chain · awaiting approval
