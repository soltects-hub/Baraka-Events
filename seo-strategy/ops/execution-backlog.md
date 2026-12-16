# Execution backlog

The daily routine executes from this list. Each run takes the **highest-priority item marked `ready`** that fits the day's mission (or the top `ready` item if the mission finishes early). It does the work on a working branch, tests it, opens or updates a draft PR, and updates the item's status and evidence here.

An item is `done` only when its work is executed and verified (build, checks, rendered output), or when everything left is explicitly owner-dependent.

Status values:
- `ready`: can be executed now.
- `in PR`: executed and waiting for owner review.
- `owner`: blocked on the owner.
- `measure`: released, measuring impact.
- `done`

Last updated: 16 Dec 2026.

## P1: immediate

| ID | Module | Item | Evidence (baseline) | Next action | Status |
|---|---|---|---|---|---|
| B0 | Technical | Bare domain 503 | Apex A records point to Framer (`ops/technical-issues.md` T1) | Owner: 2 DNS steps | owner (O4) |
| B1 | Keywords | Move 12 cannibalised commercial keywords from `/` to their service pages | `data/keyword-tracker/2026-11-30.md`: 1/25 in the top 10, 12 ranked by `/` | Done so far: descriptive homepage anchors and money-page links (PR #96). Part 2 (1 Dec, PR #99 `d298d4d`): in-content links from 4 posts whose text already describes the service (farmhouse, venue guide, budget → wedding-planning; venue booking → event-management). Measure the "ranked by the wrong page" count (12) at 14/28 days after release | measure (released 3 Dec via #106 → `0648f2f`; read 17 Dec / 31 Dec) |
| B2 | Keywords | "event planner in lahore" (880/mo) back into the top 10 | 9.8 → 12.1 (homepage) | Homepage title now leads with the phrase (PR #96). After release, measure 14/28 days | measure (released 3 Dec via #106; read 17 Dec / 31 Dec) |
| B3 | Content | Catering page for "catering services lahore" (1,000/mo, 0 impressions) | Not visible | PR #90 · needs menu prices confirmed (O10) | measure (released 3 Dec via #106; read 17 Dec / 31 Dec) |
| B4 | Conversion | GA4 `generate_lead` for WhatsApp, phone, email and form + mobile one-tap WhatsApp and call | GA4: calls unmeasured, WhatsApp only as outbound clicks; mobile WhatsApp took 2 taps | Released 1 Dec: #97 → `ad80363`, #101 → `61aea24`; 23/23 live checks. After release: 2-week baseline, then compare leads per 100 mobile sessions | measure |
| B5 | Content | "event management company in lahore" (140/mo): service page at 49.2 | `/services/event-management` has 129 impressions at position 46.7; its queries include price-list/rates and contact-number intents | Done (1 Dec): the page content was already strong, so instead of a rewrite, two FAQs were added for its real query intents (price list → quoted against scope plus the existing catering range; contact number). Internal links from blogs are in #99. Measure the position at 14/28 days after release | measure (released 3 Dec via #106; read 17 Dec / 31 Dec) |
| B15 | GEO/LLMO | Entity clarity for search and AI: brand collision with "Al Baraka Events" (Search Console); the entity didn't list services; no `llms.txt`; Valencia and Lake City missing from service areas | Search Console brand queries; schema review 2 Dec | Done (2 Dec): `alternateName`, `knowsAbout` + OfferCatalog (11 service pages), `areaServed` + visible FAQ now include Valencia and Lake City (owner-confirmed), build-generated `/llms.txt` with prices and hours excluded. Measure: brand-query share vs "al baraka" in Search Console; AI answers in the weekly GEO check | measure (released 3 Dec via #106; read 17 Dec / 31 Dec) |

## P2: growth

| ID | Module | Item | Evidence (baseline) | Next action | Status |
|---|---|---|---|---|---|
| B6 | Technical | Mobile LCP 5.0–5.6 s (lab) | `ops/technical-issues.md` T13 (diagnosis 1 Dec: render delay 4.7 s; JS re-render ~0.8 s; first-paint CPU from 2,076 DOM nodes + 100 KB CSS) | No safe one-line fix: the image path is already optimised. Options, largest first: (a) `hydrateRoot` instead of `createRoot` (~0.8 s lab; needs prerender to match mobile/desktop variants, risk of hydration mismatch); (b) inline critical CSS and defer the rest (FCP); (c) lazy-render below-the-fold homepage sections to cut the initial DOM. Each changes rendering, so the owner decides before work starts. Get field data (CrUX/PSI) first: lab LCP may overstate the real-user problem (unthrottled LCP 0.74 s) | owner (decide) |
| B7 | AEO | FAQPage schema for blog posts that have an FAQ section | Posts rendered FAQs as paragraphs (T10) | Done (1 Dec): `src/lib/postFaqs.ts` + `BlogPost.tsx`. 12 posts emit FAQPage; 0 mismatches against visible text. Measure FAQ rich results in Search Console after release | measure (released 3 Dec via #106; read 17 Dec / 31 Dec) |
| B8 | Technical | External link check | Not crawled before 2 Dec | Done (2 Dec): `site-audit.mjs` checks every unique external link on Sundays (or with `GROWTH_EXTERNAL_LINKS=1`), HEAD then GET, and separates broken (404/410/5xx/network) from bot-blocked (401/403/429/999) and client-limited. First run: 14 URLs, 0 broken, 2 blocked, 1 unverified (`data/site-audit/2026-12-02.md`, T12) | done |
| B9 | AEO | Remaining unanswered questions with impressions | `data/aeo/2026-12-01.md` (improved matcher) | Done (1 Dec): matcher fixed (synonyms cost/charges/price, planner/organizer/company, venue/hall, party/birthday; plural folding; off-market filter for other countries and "start a business" queries). Every pricing, catering, venue, seminar and party question with impressions maps to an existing answer. Real gaps left: "best [type] event planner in lahore" for types the site never names (pop-up 31, cultural 15 at position 6.1, exhibition, networking, virtual, sports). Writing them would invent services, so they wait for owner confirmation (O23). Launch/hybrid already have content on the corporate page | owner (O23) |
| B10 | Local | Review acquisition | ChatGPT shows 5.0 · 40 reviews vs 58–199 for the planners ranked above | `execution/review-system.md` exists. Owner starts the routine (O2); the routine tracks counts weekly | owner (O2) |
| B11 | Local | Citations: Shadiyana décor and catering, Bing Places, Apple Business Connect | Shadiyana cited in 3/5 Claude answers; Baraka not listed | Submission packs are ready (`sprint-2/1-directory-listings.md`). Owner submits (O7) | owner (O7) |
| B12 | GEO | Brand query `"Baraka Events" Lahore` does not return barakaevents.com in Claude | GEO 26 Nov, LLMO 27 Nov | After B0: check `sameAs` and Organization schema coverage, the About fact sheet and that the bare domain resolves. Re-test weekly | ready (after B0) |

## P3: authority

| ID | Module | Item | Evidence | Next action | Status |
|---|---|---|---|---|---|
| B13 | Authority | Outreach #1–#10 | 20 verified opportunities, 10 drafts (`sprint-2/3-authority-outreach.md`) | Owner approves one at a time (O8); the routine tracks replies and links | owner (O8) |
| B14 | Authority | Backlink gap vs competitors | No backlink tool connected (Ahrefs connector needs authorisation) | Scan 1 (1 Dec): 0 unlinked mentions; 2 new prospects (TechBehemoths Lahore directory, unverified because of a 403; The Manifest via Clutch) added to `sprint-2/3-authority-outreach.md`. Repeat weekly: web search for unlinked Baraka mentions and for pages linking to two or more competitors; add verified prospects to the outreach list. Scan 2 (3 Dec, with the GEO run): 0 unlinked mentions. Sortlist (Lahore event companies) and Bridebook PK were returned by Claude for Q04 and Q16; both block automated fetches (403), so they were added as unverified for an owner browser check. Scan 3 (9 Dec): 0 unlinked mentions; only lead-aggregator listings found (d7leadfinder, Leadstal — already 'do not list' in the directory pack). Scan 4 (16 Dec): 0 unlinked mentions (d7leadfinder only); 1 low-priority unverified prospect (AroosaHub free listing, market unclear). Next scan around 23 Dec | ready (weekly) |
