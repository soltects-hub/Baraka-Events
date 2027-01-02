# Daily log (append-only; newest at the bottom)

## 2026-11-25 (Wed) — setup + AEO

- **Check:**
  - The latest Search Console report is `seo-report/2026-11-24` (25 Oct – 21 Nov): 31 clicks, 3,180 impressions, average position 19.2.
  - Day-over-day target movement is small and within noise: "event planner in lahore" 10.2 → 10.6, "wedding planner in lahore" 11.7 → 13.0, "best event planner in lahore" 12.7 → 12.6.
  - Production is unchanged (main `9779577`).
  - The Search Console TXT record is still not added, and the bare domain still fails.
- **Research:**
  - Integrations inventory: Search Console via the repo automation ✅, GA4 and Keyword Planner via AdvisorPPC ✅, scheduler ✅.
  - Missing: Gmail ❌ (no connector), Vercel ❌ (sign-in refused), Business Profile ❌.
- **Finding:** owner-confirmed service content from 6 Nov (release candidate `428ec07`) was still unreleased for 8 of the 10 service pages. These pages rank 50–80 for their own terms. Keyword-aligned H1s and answer-first intros are the clearest on-page AEO lever.
- **Actions:**
  - Created branch `seo/aeo-2026-11-25` from Sprint 1.
  - Ported the owner-confirmed H1s, answer-first intros and booking/catering FAQs to the 8 service pages.
  - Replaced `/catering` links with `/#menu`.
  - Removed 2 unverifiable walima guest-count claims.
  - Set honest lastmod dates.
- **Files:** `src/lib/services.ts`, `scripts/generate-sitemap.ts`, `public/sitemap.xml` (branch `seo/aeo-2026-11-25` @ `fa9801f`).
- **Verified:**
  - lint ✅, build ✅ (55 routes), sitemap ✅;
  - all 8 H1s render;
  - FAQPage still present;
  - `/#menu` links resolve;
  - no tracking, WhatsApp or form lines touched.
- **Ops set-up:** created `ops/` (README, task board, weekly template, this log, routine prompt).
- **Blockers:** owner items O1–O13 (task board).
- **Next:** Thu GEO.

## 2026-11-25 — scheduler tests (2 manual firings of the daily routine)

- **Test 1 (session `cse_01CuZivyV52QzAkAKa1vhbpQ`): ❌ setup.** The fired session looked for `add_repo` with ToolSearch, found nothing, and stopped as instructed. There was no repo, so no access checks ran.
- **Fix applied:** the prompt now names the exact tool and says AdvisorPPC being absent is not fatal (commit `3a1a6ec`; scheduled task prompt updated).
- **Test 2 (session `cse_01CuZivxr7HcGk7w3uGiHLHA`): ❌ push.**
  - `mcp__claude-code-remote__add_repo` was still not callable in the fired session.
  - A public read-only clone and checkout worked (it saw commit `3a1a6ec`).
  - The push was refused: `access denied by the git proxy: soltects-hub/Baraka-Events is not in this session's authorized repository set` (HTTP 403).
  - One web search ran. No AdvisorPPC tool and no Gmail tool were present. Push notifications ✅ (both runs sent one).
- **Conclusion:** scheduling ✅ fires on demand, and the session starts and notifies. Data access ⚠️: the repo and public web are readable, but GA4 and Keyword Planner are not. Reporting ❌: the routine cannot save its log or push branches.
- **Fix needs the owner:** in claude.ai → Routines → "Baraka Events Daily Growth Routine", add `soltects-hub/Baraka-Events` as the repository (with push) and add the AdvisorPPC connector. The tools available to this session cannot attach a repo or connectors to a routine.
- **The routine is NOT operational yet.** Until it is fixed, each 08:58 PKT run will stop at setup and send a push notification. Nothing will be changed.

## 2026-11-25 — end-to-end scheduled test (home session)

Fired by the one-shot scheduled task "Baraka Events — scheduled E2E test" at 14:17 UTC into the home session. The daily mission was not run.

1. ✅ Repo sync: fetched, checked out `claude/busy-tesla-7dnqam`, fast-forwarded with `--ff-only`. HEAD = `e5b8156`. The first line of `routine-instructions.md` begins "You are the growth agent for Baraka Events (premium event planner, Gulberg III, Lahore; …)".
2. Data checks
   - (a) ✅ Newest report branch: `origin/seo-report/2026-11-25`. `reports/seo/data-2026-11-25.json` → `current.totals` (2026-10-26 to 2026-11-22): clicks **31**, impressions **3,295**, avg position **20.04**. The totals sit under `current.totals`, not at the top of `current`.
   - (b) ✅ AdvisorPPC `advisor_read` (read-only; `advisor_write` not used):
     - `ga4_list_properties_tool` → 1 property: `baraka-events` (ID 544826662, account "Default Account for Firebase").
     - `sc_list_sites_tool` → 1 site: `sc-domain:barakaevents.com`, permission **siteUnverifiedUser**. ⚠️ Search Console data through AdvisorPPC will likely be refused until the connected Google account is a verified owner or full user.
   - (c) ✅ WebSearch "event planner Lahore". Top 3 domains: brandsynario.com, medium.com, tribune.com.pk.
   - (d) ❌ ToolSearch "gmail": no Gmail send tool exists. Only monday.com integration helpers (connect widget, connection status) matched.
3. ✅ This entry was committed on `automation/e2e-2026-11-25` and pushed.
4. The commit was cherry-picked onto `claude/busy-tesla-7dnqam` and pushed. Hashes are reported in the push notification and the session reply.

## 2026-11-25 — automation fixed and verified (interactive session)

- **Scheduler test #3 (fresh session, after GitHub was reconnected): ❌.** `add_repo` reported "No such tool available". The push dry-run was refused (403, "not in this session's authorized repository set"). Conclusion: fresh-session scheduled tasks cannot get repo credentials or connectors.
- **Fix:**
  - Created the home session `session_01CuZiw22smVqG1onXUgyX67`, with this repo attached (push access) and AdvisorPPC.
  - Created the daily task `trig_01PLPz1DgaFVcxiQsHP62ZMT` (`CRON_TZ=Asia/Karachi 58 8 * * *`, every day, next run 2026-11-26 03:58 UTC = 08:58 PKT), bound to that session.
  - Disabled the old fresh-session task `trig_01DUP8Dx9kVCiVcr1FjWkyes`.
- **Finding:** "Run now" on a session-bound task starts a new fresh session (test session `session_01CuZivx52PGy6EJiaNnF2UD`, which had no repo). Only timed firings reach the home session.
- **End-to-end scheduled test ✅:** a one-shot task timed for 14:17 UTC, bound to the home session, did the following (entry above):
  - repo sync ✅, instructions read ✅;
  - Search Console report ✅ (31 clicks / 3,295 impressions / position 20.04, 26 Oct–22 Nov);
  - GA4 via AdvisorPPC ✅; AdvisorPPC Search Console ⚠️ siteUnverifiedUser;
  - WebSearch ✅; Gmail ❌;
  - pushed `automation/e2e-2026-11-25` @ `0196f09` ✅ (remote = local), cherry-picked to the docs branch @ `b925b1f` ✅ (verified here with `git ls-remote`);
  - push notification sent ✅ (receipt on the phone not verifiable from here).
- **Email path:** created the Sunday task `trig_01EYLZiPimYdmKUQTja1rG2s` (10:47 PKT, fresh session, email + push notifications on; it clones the public repo read-only). A test firing (`cse_01CuZiw14TjqfzqP26GhNTTe`) produced an accurate "NOT AVAILABLE — no weekly report yet" summary. **Delivery to the inbox is unconfirmed** (owner item O15).
- **AEO branch `seo/aeo-2026-11-25` @ `fa9801f` re-verified:**
  - lint ✅, build ✅ (55 routes), sitemap ✅ (53 URLs);
  - all 8 service H1s render; FAQPage present;
  - diff vs Sprint 1 touches only `src/lib/services.ts`, `scripts/generate-sitemap.ts`, `public/sitemap.xml`;
  - no tracking, WhatsApp or form lines.
  - Not merged, not deployed.
- **Files:**
  - renamed `weekly-report-template.md` → `weekly-report.md` and `daily-routine-prompt.md` → `routine-instructions.md`;
  - `routine-instructions.md` now has the home-session setup, failure handling and the Gmail/email rule;
  - README access table, task board, `weekly-reports/README.md`.
- **Blockers:**
  - Gmail send tool: none (email goes via the notification instead);
  - Search Console ownership TXT (O3);
  - Vercel re-auth;
  - Perplexity, Gemini and AI Overviews untestable;
  - Business Profile no access.
- **Next:** Thu 26 Nov 08:58 PKT, first real scheduled GEO run.


## 2026-11-26 (Thu) — GEO: AI citation sources (scheduled run)

- **Task:** Thursday GEO mission. Ran in the home session from the 08:58 PKT scheduled task. Docs branch at start: `9dd8d1b`.
- **Research:**
  - Claude web search for 5 of the 20 tracker queries (Q01, Q03, Q06, Q12, Q20), plus a brand query `"Baraka Events" Lahore`.
  - Direct checks of the newly cited pages with curl, and of the Shadiyana Lahore décor and catering listings with headless Chromium.
  - Evidence: `sprint-2/evidence/geo-2026-11-26-claude-citations.md`.
- **Findings (measured):**
  - **Baraka appears in 0 of 5 Claude answers.** This matches the 24 Nov baseline (0 of 20). Score item G4 is still 0 of 8 cited domains carrying Baraka.
  - **Brand query gap:** for `"Baraka Events" Lahore`, Claude did not return barakaevents.com. Its only source was d7leadfinder (5.0, 40 reviews), and it said "I found no official website". Baraka's own entity is not reaching this search index, so it is the most important GEO problem found today. The site itself returns HTTP 200.
  - Still the most-cited sources: brandsynario.com (4 of 5 queries), tribune.com.pk (5 of 5), wezoree.com, shadiyana.pk, peonyeventsplanner.com.pk, medium.com.
  - **New third-party pages naming competitors, not in the baseline:**
    - Serene Event Complex, via a Medium article and a cvent.com supplier listing. It claims "only company in Lahore offering exclusive in-house premium private catering" (their claim).
    - Parfaire Events, via a Tribune "The Planner" feature.
    - Encore by Zafar Group and Qasar e Noor, on Shadiyana venue pages.
    - Darbar Catering, on hirespace.com.
    - The Friday Times feature on Topline PR (a Karachi firm, so not a direct competitor).
  - **Shadiyana gap still open:**
    - Lahore décor shows 256 results and Lahore catering shows 68.
    - Baraka is not on the rendered first pages. That is expected, since it has not been submitted (O7).
    - The Grazers (Gulberg III, same area as Baraka) is cited for Q06 from its Shadiyana caterer page.
  - Q12 (pricing): no AI source had Lahore planner prices. Once Sprint 1 is live, its cost guide could fill this gap (hypothesis, not measured).
- **Actions:**
  - Wrote the evidence file.
  - Made **no change** to `sprint-2/3-authority-outreach.md`. None of the new sources had a verified contact route that fits (venue listings, a Karachi feature, international directories), and the rule allows only verified URLs and contacts.
- **Recommendations (not done; owner decisions):**
  1. Approve the Shadiyana Décor and Catering listings (O7). Shadiyana is cited in 3 of 5 answers today.
  2. Fixing the bare domain (O4) and Bing Places (O7) may help the brand query surface barakaevents.com. Re-test on Friday.
- **Files and branches:**
  - new `sprint-2/evidence/geo-2026-11-26-claude-citations.md`;
  - this log;
  - `ops/task-board.md` "Next" section.
  - Docs branch only. No website change.
- **Verification:** every cited URL in the evidence table was fetched today (HTTP codes recorded there).
- **Blockers:**
  - Bing / Bing Places is UNTESTED (bot-degraded from the cloud).
  - d7leadfinder returned 403.
  - ChatGPT, Perplexity and Gemini were not part of today's mission.
  - GA4 and Keyword Planner were not needed today.
- **Next:** Fri 27 Nov LLMO: all 20 queries in Claude, plus logged-out ChatGPT Q04–Q06. Add the brand query `"Baraka Events" Lahore` as an extra check.


## 2026-11-26 — collectors scheduled test (home session)

- **Trigger:** the one-shot scheduled task "collectors E2E test", 06:30 UTC. The GEO mission was not repeated. Docs branch at start: `a676ff3`.
- **Step 1, GA4 (AdvisorPPC `advisor_read` `ga4_run_report_tool`, 28daysAgo..yesterday):** ✅ all 3 reports returned. I overwrote `data/analytics/raw-2026-11-26.json` with the 06:31Z numbers:
  - Channels and events are identical to the 06:08Z fetch.
  - `whatsappClicksByChannel` is now complete: Referral 27, Paid Search 9, Organic Search 5, AI Assistant 2, Organic Social 2, Direct 1 (total 46). Before, only 2 channels were listed.
  - Keyword Planner was not called, because this is not the month's first run. AdvisorPPC also reports that the Google Ads API allowance is unavailable this month.
- **Step 2, `node seo-strategy/tools/run.mjs auto`:** overall **OK**.
  - seo **OK**: 31 clicks, 3,295 impressions, position 20.0; 14 page-1 opportunities; 0 indexing problems; 3 cannibalised queries.
  - site-audit **OK**: 53 pages, 0 non-200, 4 with SEO issues, 0 without a lead path. ⚠️ **The apex `https://barakaevents.com/` returned HTTP 503** (owner item O4).
  - analytics **OK**: **162 human sessions** of 5,930 (bot-pattern Direct excluded); **46 WhatsApp clicks**; 3 form starts; 5 high-demand keywords with a visibility gap (catering services lahore: 1,000/mo, not visible).
  - The runner ran twice (the second time only to read its status lines), so `data/run-log.jsonl` has 2 entries for this test.
- **Blockers:** none for the collectors. The apex 503 is still the owner's to fix (O4).

## 2026-11-26 — growth engine completion (interactive session)

- **Audit:**
  - Already working: the scheduler (home session, daily 08:58 PKT), the repo Action's daily Search Console pull (keyword history, query analysis, indexing, decisions), the daily log, the task board and push notifications.
  - Docs only until today: competitors, AEO question research, technical/conversion/NAP checks, leads, keyword demand, weekly data.
- **Built (`seo-strategy/tools/`, docs branch `a676ff3`):** `seo-insights`, `site-audit`, `competitors`, `aeo-questions`, `analytics-summary`, `weekly-pack`, and `run.mjs` (per-module failure isolation plus `data/run-log.jsonl`). `routine-instructions.md` gained the COLLECTORS step, and `weekly-report.md` now has the 12 sections the owner asked for.
- **Tested:**
  - Every module ran here (`run.mjs all` → OK).
  - Failure isolation tested: an unknown module was recorded as FAILED and the next module still ran.
  - Scheduled home-session run at 06:30 UTC → all OK, committed as `17de693`.
- **Measured findings:**
  - GA4: 162 human sessions of 5,930 (Direct is bot-pattern); 46 WhatsApp clicks; 3 form starts; calls are not measured.
  - Keyword Planner (Pakistan): "catering services lahore" 1,000/mo and "event planner in lahore" 880/mo.
  - Search Console: catering 0 impressions; "event planner in lahore" at position 10.5.
  - Live site: 53 pages all 200, NAP consistent, 4 title/description length issues, bare domain 503.
  - Competitors: 1,561 sitemap URLs saved as the diff baseline.
  - AEO: 161 buyer questions, 50 unanswered.
- **Content:**
  - New branch `seo/content-2026-11-26` @ `0591c91` adds `/services/catering-services`, with every fact imported from `foodMenu.ts`.
  - Checks: lint ✅, build ✅ (56 routes), sitemap ✅ (54 URLs), render and schema ✅, 390 px ✅, tracking guard ✅.
  - Draft PR #90 previews Sprint 1 + AEO + catering together. The Vercel preview needs the owner's Vercel login. Not merged, not deployed.
- **Email:** still no Gmail send tool. The Sunday email task now falls back to the data pack if the written report is missing.
- **Blockers / owner:** O4 (bare domain 503), O10/O17 (approve PR #90, confirm menu prices), O18 (tracking proposal), O19 (bot traffic), O3 (Search Console ownership), Business Profile access, Perplexity/Gemini manual tests.
- **Next:** Fri 27 Nov LLMO run (collectors run first automatically).


## 2026-11-27 (Fri) — LLMO tests (scheduled run)

- **Task:** Friday LLMO mission. Ran in the home session from the 08:58 PKT scheduled task. Docs branch at start: `859d65f`.
- **Collectors: OK.**
  - GA4 via `advisor_read`: 3 reports, saved to `data/analytics/raw-2026-11-27.json`.
  - `run.mjs auto`: seo OK, site-audit OK, analytics OK.
  - Search Console (`seo-report/2026-11-26`): 29 clicks, 3,459 impressions, position 21.3. Previous report: 31 / 3,295 / 20.0. That's -2 clicks, +164 impressions and 1.3 positions lower over the rolling 28 days. Also: 14 page-1 opportunities, 4 cannibalised queries (was 3), 0 indexing problems.
  - Site audit: 53 pages all 200; **the bare domain still returns 503** (O4).
  - GA4: 163 human sessions of 5,933. **38 WhatsApp clicks** (46 yesterday): the rolling window dropped older Referral clicks, with Referral wa.me going 27 → 19. 3 form starts.
  - Keyword Planner was not called (not the month's first run).
- **Research:**
  - Claude web search for all 20 tracker queries, plus the brand query `"Baraka Events" Lahore`.
  - Logged-out ChatGPT (headless, `chatgpt.com/?q=…&hints=search`, 45 s wait) for Q04, Q05 and Q06, then Q01. Q01 hit the login wall.
- **Results (measured):**
  - **Claude: Baraka in 0 of 20 answers** (24 Nov: 0 of 20). The brand query again did not return barakaevents.com; its only source was d7leadfinder (5.0 · 40 reviews). The most-returned domains were wezoree, tribune, brandsynario, a2zeventssolutionz, peonyeventsplanner, shadiyana and olx. Evidence: `sprint-2/evidence/ai-2026-11-27-claude-web-search.md`.
  - **ChatGPT, 3 queries tested before the wall** (on 24 Nov these 3 were UNTESTED):
    - Q04 corporate: Baraka absent. Listed: Evenement, a2z, The Event Circles, Exact Expo, Winninggo, UV-Impressions, PRO Exhibitions.
    - **Q05 birthday: Baraka #4 of 7** (map pin plus list: "5.0 · 40 reviews · Gulberg III, Liberty · Premium décor, lighting and complete event management"). The planners ahead of it have 175, 199 and 58 reviews.
    - Q06 catering: Baraka absent. Listed: AL-Tuaam, Lahore Catering & Decor, G.N Caterers, Black Tie, Sadiq Sons, Wazir Royal, Anayat.
    - Q01: login wall (4th query in the session, same as 24 Nov).
  - Across the 6 ChatGPT queries tested so far (24 + 27 Nov), Baraka is listed in 3 (Q01 #7, Q03 #3, Q05 #4), map-only in 1 (Q02), and absent in 2 (Q04, Q06).
  - ChatGPT ranks from map/review data and Claude from web pages. Baraka shows up only where map data is used.
- **Files:**
  - `sprint-2/6-ai-visibility-tracker.csv`: +24 rows (20 Claude, 4 ChatGPT).
  - `sprint-2/evidence/ai-2026-11-27-claude-web-search.md`.
  - `sprint-2/evidence/ai-2026-11-27-chatgpt-Q01/Q04/Q05/Q06.{txt,png}`.
  - `data/*/2026-11-27.*`, this log, the task board.
  - Docs branch only. No website change.
- **Verification:** every ChatGPT row has a text capture and a screenshot. Claude rows reference the evidence table (answer text and returned domains as captured).
- **Recommendations (not done; owner decisions):**
  - The catering gap shows on both platforms (ChatGPT Q06 absent; Claude Q06/Q13 cite Shadiyana caterers). That supports O17 (the catering page, PR #90) and the Shadiyana catering listing (O7).
  - The review gap (O2) is the clearest lever for ChatGPT: Baraka has 40 reviews against 58–199 for the planners ranked above it.
- **Blockers:**
  - ChatGPT login wall after 3 queries.
  - Perplexity, Gemini, AI Overviews and Copilot are untestable (O13).
  - d7leadfinder is still the only third-party source Claude finds for Baraka.
- **Next:** Sat 28 Nov content: the venues-article refresh (`/blog/top-wedding-venues-lahore-2025`) on a working branch.


## 2026-11-28 (Sat) — content: venues article refresh (scheduled run)

- **Task:** Saturday content mission. This was the item listed under "Next for the routine": `/blog/top-wedding-venues-lahore-2025`. Ran in the home session from the 08:58 PKT scheduled task.
- **Collectors: OK.**
  - GA4: `data/analytics/raw-2026-11-28.json`.
  - seo OK: Search Console `seo-report/2026-11-27` shows 31 clicks, 3,578 impressions, position 21.5; 15 page-1 opportunities; 5 cannibalised queries (was 4); 0 indexing problems.
  - site-audit OK: 53 pages all 200; **the bare domain still returns 503**.
  - analytics OK: 159 human sessions of 6,170; 34 WhatsApp clicks (38 yesterday, again older Referral clicks leaving the rolling window, 19 → 15); 3 form starts.
  - Keyword Planner was not called.
- **Research (Search Console to 27 Nov):**
  - The article has 83 impressions, position 28.0, 0 clicks.
  - Its queries: "wedding venues in lahore" 12 impressions at 23.5, "wedding locations near me" 9, "best venue booking in lahore" 8 at 23, "best wedding halls in lahore" 4 at 71, "top 10 wedding halls in lahore" 2 at 32.5, plus several "near me" variants.
  - `/venues` has 125 impressions at 21.8.
- **Opportunity and intent:** informational and commercial ("which venue / which area"). The page opened with general prose and had no direct answer or capacity comparison, which is what "best/top wedding halls" searchers and AI answers look for (Claude cites Bloom Pakistan for this on Q16).
- **Actions (working branch `seo/content-2026-11-28` @ `98323a6`, stacked on `seo/content-2026-11-26`; draft PR #93):**
  1. An answer-first opening paragraph: the five venue types by area and what each suits. It is a summary of the article's own sections and FAQ.
  2. A new FAQ, "Which Lahore wedding halls state the largest capacity?". It gives Nishat Gulberg (1,200 at round tables / 1,600 theatre-style), Avari (up to 1,200) and Royal Palm Silverbells (up to 1,000), all from `src/lib/venues.ts`, labelled as the venues' own figures, with links to each venue page.
  3. `updatedISO` set to 2026-11-28; the sitemap lastmod was regenerated.
  - Title and H1 are unchanged. No prices, rankings or claims were added.
- **Verification:**
  - `npm run lint` ✅, `npm run build` ✅ (56 routes), `npm run seo:verify-sitemap` ✅ (54 URLs).
  - In `dist/`, the title and H1 are unchanged, the intro and FAQ render, the 4 venue links are present, and `dateModified` is 2026-11-28.
  - Tracking guard: no gtag, onClick, WhatsApp or form lines.
  - Not merged, not deployed.
- **Note:** the post's FAQ is rendered as paragraphs, so no FAQPage schema is emitted for this post. That was already true before this change, and adding schema would need a template change (owner decision).
- **Files:** `src/lib/posts.ts`, `public/sitemap.xml` (working branch); `data/*/2026-11-28.*`, this log, the task board (docs branch).
- **Blockers:**
  - Bare domain 503 (O4).
  - The release chain now waits on the owner: PR #90 → #93.
  - The Vercel preview needs the owner's login (O12).
- **Next:** Sun 29 Nov, the first weekly report (`weekly-reports/2026-11-29.md` from the data pack).


## 2026-11-29 (Sun) — weekly review (scheduled run)

- **Task:** Sunday weekly review. Ran in the home session from the 08:58 PKT scheduled task. Docs branch at start: `ee0b093`.
- **Collectors: OK.** All 6 modules OK.
  - GA4: `data/analytics/raw-2026-11-29.json`.
  - seo: Search Console `seo-report/2026-11-28` shows 31 clicks, 3,623 impressions, position 21.5; 18 page-1 opportunities; 5 cannibalised queries.
  - site-audit: 53 pages all 200; 4 length issues; **bare domain 503**.
  - analytics: 152 human sessions, 24 WhatsApp clicks, 1 form start, 0 Maps clicks.
  - competitors: 1,564 URLs, 3 new since 26 Nov (Tulips 2, a2z 1).
  - aeo: 168 questions, 51 unanswered, 8 new.
  - weekly: data pack `data/weekly/2026-11-29.md`.
- **Report:** `ops/weekly-reports/2026-11-29.md`, all 12 sections, built from the pack and this week's log.
  - **Email: not sent (no Gmail tool)**, checked with ToolSearch "gmail".
  - The report was delivered with SendUserFile and the push notification.
- **Scores (`scoring/score-history.csv`, live evidence only):**
  - SEO 29 → **32**: S2 "event planner lahore" 21.4 → 18.8.
  - GEO 30 → **23**: G1 now measured on all 6 test-set queries, average 4.0; this is fuller coverage, not a measured decline.
  - Other categories unchanged (no new live evidence; nothing deployed).
- **Measured week (vs 24 Nov baseline):** clicks 31 (31); impressions 3,623 (3,180); position 21.5 (19.2).
- **Blockers:**
  - O4 bare domain.
  - The release chain waits on the owner: O5/O6/O17, then PR #90 → #93.
  - O10 prices.
  - O2 reviews.
  - O13 manual AI tests.
  - Perplexity, Gemini and AI Overviews untestable.
  - No Gmail tool.
- **Next:** Mon 30 Nov, SEO intelligence. Use the 5 cannibalised queries and "event planner lahore" (priority 2) for the page-ownership plan.


## 2026-11-30 (Mon) — SEO intelligence (scheduled run)

- **Task:** Monday SEO intelligence. Ran in the home session from the 08:58 PKT scheduled task. Docs branch at start: `fe78d87`.
- **Collectors: OK.**
  - GA4: `data/analytics/raw-2026-11-30.json`.
  - seo, site-audit, analytics all OK.
  - Search Console `seo-report/2026-11-29` (window 30 Oct–26 Nov) compared with the `seo-report/2026-11-22` snapshot.
- **Movement (week over week, measured):**
  - Totals: clicks 28 → 31; impressions 3,115 → 3,665 (+18%); position 19.4 → 21.3; CTR 0.9% → 0.8%.
  - Up:
    - "event planner lahore" 21.6 → **17.8** (96 impressions)
    - "event planners in lahore" 16.7 → 13.6 (74)
    - "wedding planner lahore" 18.4 → 15.3
    - "event management lahore" 16.9 → 14.2
    - "event planner lahore reviews" 30 → 6.8
  - Down:
    - "event planner in lahore" 9.8 → 12.1 (70 impressions; it dropped off page 1)
    - "wedding planner in lahore" 10.6 → 13.6
    - "wedding event planner in lahore" 24.8 → 32.2
    - "event management company in lahore" 44.1 → 49.2
  - No impressions: "wedding decorators lahore", "corporate event planner lahore", "catering services lahore".
- **Pages (topPages, same windows):**
  - `/` 24 → 25 clicks (2,564 impressions, position 13.5).
  - **Falling clicks:** only `/blog/birthday-party-planning-lahore-guide`, 2 → 1 (impressions 91 → 123, position 35.7).
  - `/services/event-management` 129 impressions but position 46.7.
  - `/blog/top-wedding-venues-lahore-2025` 89 impressions at 27.5 (its refresh is on PR #93, not live).
- **Opportunities (positions 4–20, ≥10 impressions; 20 queries in `data/seo/2026-11-30.md`):**
  - event planner lahore 17.8 / 96
  - best event planner in lahore 12.3 / 80
  - event planners in lahore 13.6 / 74
  - event planner in lahore 12.1 / 70
  - best event planners in lahore 7.7 / 29 (0 clicks)
  - book event planning company in lahore 9.3 / 22
  - corporate event planner in lahore 12.5 / 11
- **CTR gaps (position ≤10, 0 clicks):**
  - Relevant: "best event planners in lahore" 7.7, "event planning agency" 9.8, "book event planning company in lahore" 9.3, "al baraka events" 7.1.
  - Ignore (wrong intent): "event planning classes near me" and "wedding planning classes near me".
- **Problems:**
  1. **Cannibalisation: 5 queries.** In 3 of them the homepage beats `/services/event-management`:
     - "event management companies in lahore": `/` 13.0 vs service page 60.4.
     - "best event management company in lahore": `/` 19.0 vs 68.2.
     - "event management company in lahore": `/` 42.9 vs 63.1.
     - "barat events lahore": `/` 31.8 vs `/experiences` 62.9.
     - The brand query is spread across 6 pages (expected).
  2. **The homepage owns every target query.** No service page ranks for its own intent (S4 = 0).
  3. **Bare domain 503**, and `http://barakaevents.com/` itself appears in Search Console (1 impression). This is O4.
  4. **4 title/description length issues**, including the homepage title at 61 characters.
  5. **Indexing:** none of the 42 inspected URLs has a problem.
- **This week's priorities:**
  1. Owner: release PR #90 → #93 (catering and venues) after confirming prices (O10/O17). Nothing measured will move until something deploys.
  2. Sat 5 Dec content: give `/services/event-management` a clear "event management company in Lahore" focus. That means the H1, an answer-first intro, and internal links from the homepage and blog posts using that anchor, so it can take over from the homepage, which ranks at 13–43. Facts only from the site. It goes on a working branch.
  3. Wed 2 Dec AEO: answer "best party planner in lahore" (10 impressions, 22.8) on a working branch.
  4. Watch "event planner in lahore": it fell off page 1 (9.8 → 12.1), so re-check next Monday before changing anything.
- **Files:** `data/*/2026-11-30.*`, this log, `ops/task-board.md`. Docs branch only; no website change.
- **Blockers:** O4 bare domain; the release chain waits on the owner; Keyword Planner allowance resets 1 Dec; Business Profile has no access.
- **Next:** Tue 1 Dec, competitors. It is also the month's first run, so it includes the Keyword Planner refresh.

## 2026-11-30 (Mon) — execution directive (interactive session)

- **Technical (P1):**
  - Bare-domain 503 root cause found. The apex A records `31.43.160.6` / `31.43.161.6` belong to **Framer B.V.** (RIPE RDAP); `www` is correctly CNAMEd to Vercel. The exact owner fix is in `ops/technical-issues.md` T1.
  - Full technical check logged as T1–T16.
  - Lighthouse 12.6 mobile (lab): `/` perf 66, LCP 5.6 s; `/services/wedding-planning` perf 72, LCP 5.0 s; CLS 0 on both. The PageSpeed API quota was exhausted.
- **Keywords (P1):** new `tools/keyword-tracker.mjs`, added to the daily runner. It maps 25 commercial keywords to target pages, with baseline, demand, position, ranking page and status. Result: **1/25 in the top 10, 12 at 11–30, 12 ranked by the homepage instead of their service page.**
- **Implemented on `seo/content-2026-11-30`, draft PR #96 (stacked on #93):**
  - `ad3df94`:
    - homepage title leads with "Event Planner in Lahore" (59 chars);
    - descriptive homepage anchors ("wedding planner in Lahore", "corporate event planner");
    - catering guide → catering page link, birthday guide → birthday page link;
    - venue titles and the Sumbal Chak description shortened.
  - `38cb537`: two AEO FAQs (corporate seminars/conferences; party planner beyond birthdays), using only published facts.
  - Checks: lint ✅, build ✅ (56 routes), sitemap ✅ (54), rendered title/anchors/links/FAQPage verified, tracking guard ✅.
- **Conversion (P1), `tracking/ga4-lead-events-2026-11-30` @ `5b32ede`, draft PR #97:**
  - GA4 `generate_lead` (method: whatsapp/phone/email/contact_form) via one delegated listener; the WhatsApp button and Ads conversions are untouched.
  - The browser test found and fixed a real gap: gtag loads on first interaction, so first clicks were lost; the listener now waits up to 5 s for gtag.
  - Needs owner approval (tracking).
- **AEO:** `aeo-questions.mjs` now assigns the 12 intent categories. Unanswered questions with impressions: pricing 4, corporate 4, birthday 3, venues 2, catering 1. The 26 mehndi/barat/walima questions have no impressions.
- **System:**
  - `ops/execution-backlog.md` (B0–B14), `ops/changelog.md`, `ops/technical-issues.md`.
  - The routine now has an EXECUTION step: each day, the top `ready` backlog item is executed and verified on a branch.
- **Blockers:**
  - O4 DNS (bare domain).
  - Approvals: PRs #90 → #93 → #96, and #97 (tracking).
  - O10 menu prices.
  - O2 reviews, O7 listings.
  - No Business Profile API, no backlink tool, PageSpeed quota.

## 2026-11-30 — Google visibility investigation (interactive)

- **Verdict:**
  - Indexed: Search Console URL Inspection shows 42/42 `PASS · Submitted and indexed`; the sitemap has 0 errors.
  - Brand findable: "baraka events" position 3.0, "baraka events lahore" 1.0.
  - Not deindexing. It's a ranking and authority problem, plus a broken bare domain (apex DNS → Framer) and a brand collision with "Al Baraka Events" (Sheikhupura).
- **Live Google results:** not recordable; google.com returned its CAPTCHA to every automated query (not bypassed). Positions come from Search Console.
- **Fix executed:** `/index.html` → `/` 301 on PR #96 (`3b55cd0`).
- **Write-up:** full evidence and the P0–P3 plan in `ops/google-visibility-investigation-2026-11-30.md`. Technical log gained T17–T18.


## 2026-12-01 (Tue) — competitors + execution B1 part 2 (scheduled run)

- **Task:** Tuesday competitor mission, then the EXECUTION step (new since 30 Nov). Ran in the home session from the 08:58 PKT scheduled task. Docs branch at start: `e7d3b2c` (it included the 30 Nov interactive work: execution backlog, keyword tracker, PRs #96/#97).
- **Collectors: OK** (seo, keywords, site-audit, analytics, competitors).
  - **Keyword Planner monthly refresh** (first run of December; allowance available again): `data/keywords/2026-12-01.json`.
    - The 10 volumes are unchanged: catering services lahore 1,000; event planner in lahore 880; wedding planner in lahore 140; event management company in lahore 140; best event planner in lahore 110; …
    - The 12-month trend is now saved. "best event planner in lahore" peaks at 260–320 in recent months.
  - **GA4** (`raw-2026-12-01.json`): 148 human sessions, 22 WhatsApp clicks (Paid 9, Organic 6, AI Assistant 4, Social 2, Direct 1), 1 form start.
  - **Search Console** `seo-report/2026-11-30`: 33 clicks, 3,630 impressions, position 21.6; 6 cannibalised queries.
  - **Keyword tracker:** 1/25 in the top 10; 12 ranked by the wrong page.
  - **Site audit:** bare domain still 503.
- **Competitors (measured):**
  - Sitemaps: 1,564 URLs, **0 new pages since 29 Nov** (Tulips' haveli page and a2z's bridal-room page were the last additions).
  - Web search (2 queries):
    - No new media coverage for the 7 tracked competitors.
    - Anayat has a Trustpilot profile (trustpilot.com/review/anayatevents.com).
    - HJ Planners runs a self-published blogspot network, including "Top 10 Event Planners in Lahore" (April 2026).
  - Directory review counts seen (lead-list aggregators, unverified): Tulips 4.8 · 199; Black Tie 4.9 · 196; a2z/HJ 4.7 · 173 (truncated name). Baraka 5.0 · 40.
  - **Gap Baraka can realistically win:** still catering. "catering services lahore" gets 1,000 searches a month, Baraka has 0 impressions for it. Peony already has a `catering-services` page (in its sitemap), and Baraka's catering page is ready in PR #90. No new gap appeared this week.
- **Execution, B1 part 2** (P1, top `ready` item):
  - Branch `seo/content-2026-12-01` @ `d298d4d`, **draft PR #99**, stacked on #96.
  - One descriptive in-content link from 4 posts whose text already describes the service:
    - farmhouse → "wedding planning service in Lahore";
    - venue guide and budget post → "Wedding Planner in Lahore";
    - venue booking guide → "Event Management Company in Lahore".
  - No copy or facts changed. Posts were skipped wherever the link would not be genuine (corporate posts already link `/services/corporate-events`).
  - **Checks:** lint ✅, build ✅ (56 routes), sitemap ✅ (54 URLs). Rendered anchors were verified on all 4 pages, with H1s unchanged. Tracking guard clean.
  - **Backlog:** B1 → in PR (#96 + #99). Changelog and task board (O21) updated.
- **Blockers:**
  - O4 bare domain.
  - Release chain waiting on the owner: #90 → #93 → #96 → #99, and #97 (tracking).
  - O10 prices, O2 reviews, O7 listings.
- **Next:** Wed 2 Dec AEO ("best party planner in lahore"; PR #96 already adds a party-planner FAQ, so check it first to avoid duplication). Execution: the next `ready` item is B5 (event-management page).

### 1 Dec 2026 — execution session (owner directive "EXECUTION MODE")
- **B7 + B5 → draft PR #100** (`seo/aeo-2026-12-01`, stacked on #99):
  - FAQPage schema on 12 blog posts, built from their visible FAQ sections. 0 mismatches against rendered text.
  - Event-management FAQs for "price list" and "contact number". The price wording reuses the existing catering range from `foodMenu`.
  - Checks: lint ✅, build ✅ (56 routes), sitemap ✅ (54 URLs).
- **B6 diagnosed, not changed** (Lighthouse 12.6 mobile, local build):
  - LCP 5.2 s, of which render delay is 4.7 s. The image path is already optimised.
  - With no JS: FCP 3.2 s, LCP 4.4 s. Unthrottled observed LCP: 0.74 s.
  - Every fix option is structural, so the owner decides (backlog B6).
- **B9:**
  - AEO matcher fixed: synonyms, plural folding, off-market filter.
  - New snapshot: 140 questions, 45 unanswered. Every pricing, catering, venue, seminar and party question with impressions now maps to an existing answer.
  - Real gap: event types the site never names (pop-up 31 impressions, cultural 15 at position 6.1, etc.) → owner confirmation **O23**. No content was invented.
- **Next:** P2 authority prep (directory and citation research, verified only), then P4 conversion review.


## 2026-12-02 (Wed) — AEO + execution B8 (scheduled run)

- **Task:** Wednesday AEO mission, then EXECUTION. Ran in the home session from the 08:58 PKT scheduled task. Docs branch at start: `438ddfc` (it included the 1 Dec interactive releases: #97 `ad80363` and #101 `61aea24`, now live, plus #100 in draft).
- **Collectors: OK** (seo, keywords, site-audit, analytics, aeo).
  - **GA4** (`raw-2026-12-02.json`):
    - First day with **`generate_lead`: 9 events, all "Direct"**.
    - On the same day, Direct wa.me went 1 → 5 and Direct form_start 0 → 3.
    - `ops/lead-tracking.md` records that the release was verified with live hits on 1 Dec, so **these are likely verification events, not customer leads**. They are not counted. The 2-week lead baseline starts 2 Dec.
    - Otherwise: 145 human sessions, 25 WhatsApp clicks, 4 form starts.
  - **Search Console** `seo-report/2026-12-01`: 33 clicks, 3,677 impressions, position 21.7; 7 cannibalised queries (was 6).
  - **Keyword tracker:** 1/25 in the top 10; 12 ranked by the wrong page (no change; nothing new is live).
  - **Bare domain** still 503.
- **AEO (measured):** 139 real questions (70 autocomplete, 74 Search Console), 45 unanswered, **0 new since 1 Dec**. Checked against the newest branch (`seo/aeo-2026-12-01`):
  - "per head catering price wedding in lahore": already answered ("per head" appears 6× on the service pages and 4× in posts); a matcher miss.
  - "best launch event planner in lahore": launches are already covered on the corporate page (7 mentions); a matcher miss.
  - "best pop-up / cultural / exhibition / networking / virtual / sports … event planner": the site never names these services. Writing them would invent services, so they wait on O23.
  - "best bridal event planner in lahore" (5 impressions, 69.6): "bridal shower" appears nowhere on the site. It needs owner confirmation, and O23 already asks about bridal showers.
  - Mehndi/nikah definition questions have no impressions and are low value for a planner.
  - **Decision:** no `seo/aeo-2026-12-02` branch today. Nothing answerable and valuable is left without new facts (quality first).
- **Execution, B8 external-link check** (P2, top `ready` item that isn't owner-blocked):
  - `tools/site-audit.mjs` now checks every unique external link on Sundays (or with `GROWTH_EXTERNAL_LINKS=1`): HEAD, then GET when HEAD is refused.
  - It separates broken (404/410/5xx/network) from bot-blocked (401/403/429/999) and from unverified (a client-side limit such as a Node header-size overflow).
  - **First run (2 Dec):** 14 URLs, **0 broken**. Blocked: `aqi.punjab.gov.pk/lahore` 403 (linked from 4 blog posts; curl from the cloud also gets 403) and Instagram 429. Unverified: the YouTube profile (curl returns 200).
  - Files: `data/site-audit/2026-12-02.*`, T12 updated, backlog B8 → done, changelog, tools README.
  - This is a docs-branch tool change, not a website change.
- **Blockers:**
  - O4 bare domain.
  - Release chain: #90 → #93 → #96 → #99 → #100.
  - O25: the contact form has no Formspree endpoint, so form enquiries are not delivered (from the 1 Dec release record).
  - O23 event types / bridal.
  - O10 prices, O2 reviews, O7 listings.
- **Next:** Thu 3 Dec GEO (5 tracker queries + brand query; B12 waits for B0). Execution: the next non-owner `ready` item is B14 (authority prospects, weekly).

### 2 Dec 2026 — interactive session (owner: "SEO, AEO, GEO, LLMO priority")
- **Design work paused** at the owner's request: PRs #103 (logo) and #104 (navbar) stay drafts; the light-theme branch was never pushed.
- **Reviewed:** the release chain #90 → #93 → #96 → #99 → #100. All drafts, all mergeable ("clean") on GitHub. None of the SEO work since 24 Nov is live, which is the biggest single blocker.
- **Search Console (28 days):** 33 clicks, 3,677 impressions, position 21.7; 1 of 25 commercial keywords in the top 10.
- **Checked, already done (no rework):**
  - service titles match the target keywords (wedding, event management, mehndi, barat, walima, birthday, catering);
  - areas served (7) are in the schema and in a visible FAQ.
  - Corporate page: "corporate event planner lahore" has 0 searches in Keyword Planner, so its "management company" title stays.
- **Executed, PR #105** (`seo/entity-llmo-2026-12-02`, stacked on #100):
  - entity markup: alternateName, services OfferCatalog;
  - Valencia and Lake City in the schema and the visible FAQ;
  - build-generated `/llms.txt` without prices or hours.
  - Checks: lint ✅, build ✅ (56 routes), sitemap ✅ (54); exactly one LocalBusiness per page.
- **Tracker:** +9 owner-priority keywords. Baseline 2 Dec: 0 impressions each.

## 2026-12-03 (Thu) — GEO + execution B14 scan 2 (scheduled run)

- **Task:** Thursday GEO mission, then EXECUTION. Ran in the home session from the 08:58 PKT scheduled task. Docs branch at start: `0c09872`. It included the 2 Dec interactive work:
  - release review of the chain #90 → #105;
  - release candidate `release/seo-2026-12-02` @ `3430750` (draft PR #106);
  - O10 prices confirmed by the owner;
  - PR #105.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **GA4** (`raw-2026-12-03.json`):
    - 148 human sessions, 26 WhatsApp clicks (Paid 9, Organic 6, Direct 5, AI Assistant 4, Social 2), 4 form starts.
    - `generate_lead` is still 9, all Direct and all from release day. So **0 tracked leads on 2 Dec**, day 1 of the 2-week baseline.
    - Organic wa.me rose 5 → 6 without a matching new `generate_lead`. GA4's latest day is often incomplete, so this is re-checked tomorrow; nothing is concluded yet.
    - Analytics was first run before today's raw file existed, then re-run with it, so `run-log.jsonl` has 2 analytics entries today. The second one is authoritative.
  - **Search Console** `seo-report/2026-12-03` (window 3–30 Nov): 33 clicks, 3,803 impressions (+10% week on week), position 21.9; 7 cannibalised queries.
    - "event planner lahore" 22.0 → 16.9 (91 impressions).
    - "wedding planner in lahore" 13.6 → 23.9, but on only 9 impressions, so the sample is small.
  - **Keyword tracker:** 1/34 in the top 10; 12 ranked by the wrong page (unchanged; nothing new is live).
  - **Bare domain** still 503.
- **GEO (measured):** Claude web search for Q02, Q04, Q05, Q13 and Q16, plus the brand query (`sprint-2/evidence/geo-2026-12-03-claude-citations.md`).
  - **Baraka in 0 of 5.** The brand query still returns no barakaevents.com; d7leadfinder is the only source.
  - **Peony is named in 5 of 5.**
  - **Directories that dominate:** Wezoree (wedding planners), Shadiyana (Q13 catering prices, 9 pages), Clutch and TechBehemoths (corporate), OLX (birthday).
  - **Q13** quotes caterer ranges from Shadiyana (Grazers PKR 2,200–5,800, Chalet PKR 5,900–6,800). Baraka's owner-confirmed range (Rs. 2,200–6,700) is in PR #90 but not live, so AI has nothing of Baraka's to cite.
  - **Sources new since 26 Nov:**
    - sortlist.com and ensun.io (Lahore event-company directories);
    - bridebook.com (PK venues and suppliers);
    - emedevents.com;
    - Clutch's PK event list (BEHEN BHAI, The Garden Spice, iDotCool, Gathering By FS).
- **Execution, B14 scan 2** (top non-owner `ready` item; B12 waits for B0):
  - 0 unlinked Baraka mentions.
  - Sortlist and Bridebook were added to `sprint-2/3-authority-outreach.md` as **unverified**: both return HTTP 403 to automated fetches, and no bot check was bypassed. The owner checks them in a browser.
  - Mustakbil returned 200 but is already in the directory pack. ensun.io (429) is an aggregator, not a listing route.
  - Backlog B14 updated (it stays weekly; next scan around 10 Dec). Changelog updated.
  - No website change today.
- **Blockers:**
  - Owner deploy decision on release candidate #106 (the chain #90 → #105).
  - O4 bare domain.
  - O25 contact form (no Formspree endpoint).
  - O23 event types, O2 reviews, O7 listings, O26 GA4 key-event settings.
- **Next:** Fri 4 Dec LLMO: 20 queries in Claude plus ChatGPT until the login wall. Execution: no non-owner `ready` item except B14 (weekly). If nothing new is ready, record that and skip; don't invent work.

### 3 Dec 2026, afternoon (PR events in the home session)
- **Released by the owner:** #106 (`release/seo-2026-12-02`) merged to main at 09:31 UTC as `0648f2f` ("SEO release: #90, #93, #96, #99, #100, #105"). #90 merged too. #93, #96, #99, #100 and #105 were closed without merging because their content is in #106.
  - Backlog B1, B2, B3, B5, B7 and B15 → `measure`, with readings due 17 Dec (14 days) and 31 Dec (28 days). An interactive session had already recorded the deploy (live SEO 27/27, leads 24/24) and the task board (O28 = Search Console resubmission).
- **New problem (T19, O29):** at about 09:55 UTC, every path on www.barakaevents.com returns HTTP 403 "Vercel Security Checkpoint" (`x-vercel-mitigated: challenge`) to curl from the cloud. That includes `/robots.txt`, `/sitemap.xml` and `/llms.txt`. This morning's audit (04:00 UTC) got 200 everywhere.
  - Not verified from here: whether real visitors or Googlebot are challenged.
  - The owner checks the Vercel Firewall settings. Nothing was changed here.
- **Next:** Fri 4 Dec. The site audit will report the checkpoint as non-200 if it is still on. Confirm the deploy (catering page live, homepage title) once it is reachable.

## 2026-12-04 (Fri) — LLMO tests (scheduled run)

- **Task:** Friday LLMO mission, then EXECUTION. Ran in the home session from the 08:58 PKT scheduled task. Docs branch at start: `067925e`. It included the 3 Dec interactive work:
  - draft PR #108, the campaign "The 2027 Celebration Edit" (off until owner approval);
  - draft PR #109, Raleway + EB Garamond typography;
  - `ops/operating-charter-2027.md`, read and followed.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Site reachable again (T19/O29 cleared):** `/`, `/robots.txt`, `/llms.txt` and `/services/catering-services` all return 200 at 04:00 UTC.
  - **Site audit** of the post-#106 production site: **54 pages** (+1, the catering page), 0 non-200, **0 pages with SEO issues** (down from 4: the title-length fixes are live), and phone and lead path on every page. The bare domain is still 503 (O4).
  - **GA4** (`raw-2026-12-04.json`):
    - 151 human sessions, 27 WhatsApp clicks (Paid 9, Direct 5, Organic 5, AI Assistant 4, Social 2, Unassigned 2), 5 form starts.
    - `generate_lead` rose 9 → 13, all 4 new ones Direct, plus Direct form_start 3 → 4. These fall on 3 Dec, release day for #106, when live lead tests were run (`evidence/release-review-2026-12-02/live-leads.txt`). They are likely test events and are not counted.
    - Customer leads since the baseline started (2 Dec): 0 confirmed.
  - **Search Console:** no new snapshot (`seo-report/2026-12-03` is the newest). The tracker now covers 38 keywords: 3 in the top 10, but only because "lahore event planner" (4.0) and "event organizers near me" (8.0) were added to the tracker, not because anything moved. 12 are ranked by the wrong page. The release's first measurable Search Console window starts about 4–5 Dec.
- **LLMO (measured):** `sprint-2/evidence/ai-2026-12-04-claude-web-search.md`; tracker +21 rows.
  - **Claude web search: Baraka in 0 of 20 answers**, the same as 24 and 27 Nov. Most named: A2Z Events Solutions 10 of 20, Peony 8 of 20. Directories: Shadiyana, Wezoree, OLX, and Clutch/TechBehemoths/Sortlist for corporate queries.
  - Q13 (catering per head) quotes 4 Shadiyana caterer ranges; Baraka's live catering page has not been picked up yet (live for less than 1 day).
  - **Brand query** `"Baraka Events" Lahore`: no Baraka source at all. d7leadfinder, the only previous source, dropped out. barakaevents.com is still not returned (B12; B0/O4 bare-domain fix still pending).
  - **ChatGPT (logged-out): UNTESTED.** Every attempt (Q02, Q03, Q07, Q08) showed only a Cloudflare "Verify you are human" check. It was not bypassed; screenshot saved. From the cloud, ChatGPT can no longer be tested, so it depends on the owner's manual tests (O13).
- **Execution:** no `ready` item can be executed today.
  - B14 is weekly and was scanned on 3 Dec.
  - B12 waits for B0 (DNS).
  - B1, B2, B3, B5, B7 and B15 are in `measure`, with readings due 17 and 31 Dec.
  - Everything else is owner-blocked. Per the charter ("don't open PRs just to look productive") and the routine's quality rule, nothing was invented. No website change.
- **Blockers:**
  - O4 bare domain 503.
  - O25 contact form (Formspree variable not reaching Production).
  - O28 Search Console resubmission.
  - PR #108 and #109 approvals.
  - O23 event types, O2 reviews, O7 listings, O26 GA4 key events, O13 manual AI tests (ChatGPT now blocked from the cloud).
- **Next:** Sat 5 Dec content.
  - The task board's "event management company in Lahore" focus was largely shipped in #106 (B5), and nothing measurable has changed yet, so re-check the newest Search Console snapshot first.
  - Pick a different existing-page improvement only if there is evidence for it; otherwise record a measurement-only day.

## 2026-12-05 (Sat) — content (measurement-only day) (scheduled run)

- **Task:** Saturday content mission, then EXECUTION. Ran in the home session from the 08:58 PKT scheduled task. Docs branch at start: `7169729`.
  - Since the last run, the owner released typography #109 (`adf04c7`, 4 Dec, verified live by the interactive session).
  - Main also gained #112 (design reconstruction) and #113 (menu text links, smoother scrolling) on 4 Dec. Both were released by the owner; their SEO impact was not reviewed by this routine.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Site audit** (post-#113 production): 54 pages, 0 non-200, **0 pages with SEO issues**, lead path and phone on every page. Bare domain still 503 (O4).
  - **Search Console** `seo-report/2026-12-04` (window 4 Nov–1 Dec, so still entirely before the release): 31 clicks, 3,895 impressions (+9% week on week), position 21.9.
    - "event planner lahore" 20.6 → **15.6** (100 impressions).
    - "event management company in lahore" 42.1 → 48.4 (26 impressions).
    - **URL Inspection:** `/services/catering-services` is "URL is unknown to Google". Expected for a page live for 2 days; it is what O28 (sitemap resubmit + Request indexing) fixes.
  - **Keyword tracker:** 3/38 in the top 10; 12 ranked by the wrong page (unchanged).
  - **GA4** (`raw-2026-12-05.json`): 157 human sessions, 32 WhatsApp clicks, 8 form starts.
    - `generate_lead` rose 13 → 21. Direct +7, together with Direct wa.me 5 → 11 and form_start 4 → 6, falls on the #109 release day, when live lead tests were run. Likely tests; not counted.
    - **Organic Search +1 `generate_lead`**, with Organic wa.me 5 → 6 and the first Organic form_start. This is the **first non-Direct lead event: a probable real enquiry** (GA4 cannot confirm it; the owner can check WhatsApp/Formspree for 4 Dec).
- **Content decision (quality first, charter "don't open PRs just to look productive"):**
  - The board's planned item ("event management company in Lahore": H1, intro, internal links) is **already live via #106** (B5: H1 "Event Management Company in Lahore", price-list and contact FAQs, 4 blog links).
  - Page-1 opportunities (positions 4–20, ≥10 impressions) were checked one by one:
    - The event-planner queries all rank with `/`, whose title changed on 3 Dec.
    - "corporate event planner in lahore": the corporate page H1 already says "Corporate Event Planner & Management in Lahore".
    - "party planner packages": answering it needs package prices that are not owner-confirmed.
    - "best cultural event planner" waits on O23.
    - "wedding planning classes near me" and generic "event management" are off-target.
  - Every candidate page changed in the 3–4 Dec releases, and the 14-day reading is due 17 Dec. A new edit now would muddy that reading without new evidence.
  - **No `seo/content-2026-12-05` branch.**
- **Execution:** nothing `ready`. B14 is weekly (next about 10 Dec), B12 waits for B0, six items are in `measure`, and the rest are owner-blocked.
- **Blockers:**
  - O28: request indexing for the catering page (and resubmit the sitemap).
  - O25 contact form.
  - O4 bare domain.
  - O23 event types, O2 reviews, O7 listings, O26 GA4 key events, O13 manual AI tests.
- **Next:** Sun 6 Dec weekly report (external-link check runs; scores move only on live evidence, and the first post-release Search Console data may just start appearing).

## 2026-12-06 → 2026-12-08 — missed runs
- The daily scheduled task fired on 6, 7 and 8 Dec, but the home session was not woken. All three triggers, plus today's, were delivered together at 03:58 UTC on 9 Dec.
- Missed: the Sunday weekly report (written late today), the Monday SEO intelligence run and the Tuesday competitor run (folded into today's collectors).
- No data was lost: GA4 is a rolling window and the Search Console snapshots are on `seo-report/2026-12-05…08`.
- If this repeats, the owner should check the scheduled task's run history (`trig_01PLPz1DgaFVcxiQsHP62ZMT`).

## 2026-12-09 (Wed) — AEO + late weekly report + B14 scan 3 (scheduled run)

- **Task:** Wednesday AEO mission, the missed Sunday weekly report, and the Tuesday competitor module, then EXECUTION. Docs branch at start: `ab27ca7` (no commits since 5 Dec). Main gained `ad683ff`, `16052f8` and `5eb5c1e` (mobile scroll performance, owner-released 5–8 Dec).
- **Collectors: OK** (seo, keywords, site-audit with the external-link check, analytics, competitors, aeo, weekly). Competitors was degraded: see below.
  - **Search Console** `seo-report/2026-12-08` (window 8 Nov–5 Dec, so only 3 post-release days): 33 clicks, 4,259 impressions (+16% week on week), position 22.6.
    - "event planner lahore" **12.3** (was 16.8).
    - Wedding-planner queries fell (21.6 and 28.3) on tiny samples.
    - Cannibalised queries 7 → 15: mostly service pages newly appearing for their own queries (event-management ×4, wedding-planning ×1). `/` still outranks them.
    - **URL Inspection: `/services/catering-services` is still "URL is unknown to Google"** (6 days after release): O28.
  - **Site audit:** 54 pages, 0 non-200, 0 SEO issues. External links: 14 checked, 0 broken, 2 bot-blocked. Bare domain still 503.
  - **GA4** (`raw-2026-12-09.json`):
    - 158 human sessions, 31 WhatsApp clicks, 8 form starts.
    - `generate_lead` still 21 (20 Direct test-day events, plus 1 Organic Search on 4 Dec). **0 new lead events on 5–8 Dec.**
    - A 4th call (generate_lead by date) ignored its filter; discarded.
  - **Competitors:** **degraded data.**
    - Peony and a2z served "One moment, please…" bot challenges, and Tulips returned WordPress HTTP 500.
    - The "removed pages" counts (441, 1,070, 52) are fetch artefacts, not real removals. a2z's 5 "new" URLs come from a partial sitemap and are unverified.
    - HJ Planners and Black Tie unchanged.
- **AEO (measured):** 144 questions, 44 unanswered, **5 new since 2 Dec**:
  - "best product launch planner in lahore": launches are covered on the corporate page (an earlier matcher miss).
  - "event planner price in lahore": answered by the cost guide.
  - "best wedding planner" and "best wedding planners in pakistan": national, off-market.
  - "best event management company for corporate near me": generic "near me"; corporate page exists.
  - **Decision:** no `seo/aeo-2026-12-09` branch. Nothing new is answerable without inventing facts, and the remaining real gaps wait on O23.
- **Weekly report (late):** `ops/weekly-reports/2026-12-09.md`, sent with SendUserFile. Email: not sent (no Gmail tool).
  - **Scores:** re-checked and unchanged (SEO 32, GEO 23), rows added to `score-history.csv`.
  - **Top 3:** (1) catering page indexing (O28); (2) contact form delivery (O25); (3) 14-day release reading on 17 Dec.
- **Execution, B14 scan 3:** 0 unlinked Baraka mentions. The only new listings found are lead aggregators (d7leadfinder, Leadstal), already marked "do not list" in `sprint-2/1-directory-listings.md`. Next scan around 16 Dec. No website change.
- **Blockers:**
  - Missed runs 6–8 Dec (platform).
  - O28 indexing, O25 contact form, O4 bare domain.
  - O23 event types, O2 reviews, O7 listings, O26 GA4 key events, O13 manual AI tests.
  - PR #108 approval.
- **Next:** Thu 10 Dec GEO. Thu 17 Dec: 14-day release reading.

## 2026-12-10 (Thu) — GEO (scheduled run)

- **Task:** Thursday GEO mission, then EXECUTION. Docs branch at start: `7ca6d3a` (no new commits). Main unchanged since `5eb5c1e` (8 Dec).
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Search Console** `seo-report/2026-12-09` (window 9 Nov–6 Dec): 32 clicks, 4,360 impressions, position 22.6; 15 cannibalised queries (unchanged).
  - **URL Inspection: `/services/catering-services` moved from "URL is unknown to Google" to "Discovered – currently not indexed".** Google has now found it, but hasn't crawled it yet. Request indexing (O28) would speed this up.
  - **Keyword tracker:** 3/38 in the top 10, 15 at 11–30 (+1), 12 ranked by the wrong page.
  - **Site audit:** 54 pages, 0 non-200, 0 SEO issues. Bare domain still 503.
  - **GA4** (`raw-2026-12-10.json`):
    - 159 human sessions, 31 WhatsApp clicks, 8 form starts.
    - **`generate_lead` rose 21 → 24 on 9 Dec, a day with no release or test: Organic Search +2 (1 → 3) and Direct +1.** These are probable real enquiries (2 of them from Google search), but GA4 cannot confirm them. The Direct one had no matching WhatsApp or form change, so it was likely a phone or email tap.
    - Probable real lead events since the baseline (2 Dec): **4** (Organic 3, Direct 1).
- **GEO (measured):** `sprint-2/evidence/geo-2026-12-10-claude-citations.md`. Claude web search for Q07, Q08, Q14, Q15 and Q17, plus the brand query.
  - **Baraka in 0 of 5.** The brand query found no Baraka page at all; barakaevents.com is still not returned.
  - **Q14 (Gulberg):** Peony and a2z are named with Gulberg addresses taken from lead-aggregator listings ("do not list" per the directory pack). The legitimate equivalents are the Google Business Profile and the Bing and Apple listings (O7, O11).
  - **Q17:** Qasr-e-Noor's stage décor is "only via an approved panel" (Shadiyana). That is a possible venue-panel referral route, noted for the owner; unverified, so not added to the outreach list.
  - **No new verified source with a contact route**, so `sprint-2/3-authority-outreach.md` is unchanged.
- **Execution:** nothing `ready`. B14 was scanned on 9 Dec (next about 16 Dec), B12 waits for B0, six items are in `measure` (reading 17 Dec), and the rest are owner-blocked. No website change.
- **Blockers:**
  - O28 indexing, O25 contact form, O4 bare domain.
  - O23 event types, O2 reviews, O7 listings, O11 Business Profile, O26 GA4 key events, O13 manual AI tests.
  - PR #108 approval.
- **Next:** Fri 11 Dec LLMO (Claude 20; ChatGPT only if the Cloudflare check is gone).

## 2026-12-11 (Fri) — LLMO tests (scheduled run)

- **Task:** Friday LLMO mission, then EXECUTION. Docs branch at start: `90a0bce` (no new commits). Main unchanged (`5eb5c1e`).
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Search Console** `seo-report/2026-12-10` (window 10 Nov–7 Dec, with 5 post-release days): 32 clicks, 3,955 impressions, **average position 19.5** (was 22.6).
    - **"event planner lahore" 11.5** (week ago 16.9; baseline 22.0).
    - "event planner in lahore" 11.5; "event management company in lahore" 37.9 (was 44.8); "wedding event planner in lahore" 24.5 (was 33.9).
    - "wedding planner lahore" 7.0, but on only 3 impressions.
    - 13 cannibalised queries (was 15).
    - Catering page still "Discovered – currently not indexed".
  - **Keyword tracker:** **5/38 in the top 10** (was 3). New in the top 10: "wedding planner lahore" (3 impressions) and "event organizers near me" (2 impressions); both are small samples. 12 ranked by the wrong page.
  - **Site audit:** 54 pages, 0 non-200, 0 SEO issues. Bare domain still 503.
  - **GA4** (`raw-2026-12-11.json`):
    - 169 human sessions (Organic Search 55 → 60, Organic Social 13 → 17), 30 WhatsApp clicks, 8 form starts.
    - `generate_lead` still 24: 0 new lead events on 10 Dec.
- **LLMO (measured):** `sprint-2/evidence/ai-2026-12-11-claude-web-search.md`; tracker +21 rows.
  - **Claude: Baraka in 0 of 20 answers**, the same as 24 Nov, 27 Nov and 4 Dec. barakaevents.com was not returned for any query.
  - **ChatGPT: UNTESTED.** One attempt hit the Cloudflare check again; it was not bypassed.
  - AI answers still cite directories and competitors' own sites, not the 3 Dec release. Expected, because AI search indexes lag and the catering page isn't indexed yet.
- **Execution:** nothing `ready`. B14 is next due about 16 Dec, B12 waits for B0, six items are in `measure`, and the rest are owner-blocked. No website change.
- **Early release signal (not the formal reading):** the average position and "event planner lahore" are both improving with only 5 post-release days in the window. The 14-day reading on 17 Dec decides whether this holds.
- **Blockers:**
  - O28 indexing, O25 contact form, O4 bare domain.
  - O23 event types, O2 reviews, O7 listings, O11 Business Profile, O26 GA4 key events, O13 manual AI tests.
  - PR #108 approval.
- **Next:** Sat 12 Dec content. Measurement-only unless the evidence supports a change to a page not touched by the 3–8 Dec releases.

## 2026-12-12 (Sat) — content (measurement-only) (scheduled run)

- **Task:** Saturday content mission, then EXECUTION. Docs branch at start: `d651fbc` (no new commits). Main unchanged (`5eb5c1e`).
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Search Console** `seo-report/2026-12-11` (window 11 Nov–8 Dec): 34 clicks, 3,971 impressions, position 19.6.
    - "event planner lahore" **11.3** (week ago 15.6), 109 impressions.
    - "event planner in lahore" 11.0.
    - **"event management company in lahore" 36.4** (week ago 48.4).
    - 13 cannibalised queries.
  - **URL Inspection:** `/services/catering-services` reads "URL is unknown to Google" again, after "Discovered – currently not indexed" on 10–11 Dec. Inspection results fluctuate. Either way the page is **not indexed 9 days after release**, so O28 (Request indexing) is still the fix.
  - **Keyword tracker:** 5/38 in the top 10, 15 at 11–30, 12 ranked by the wrong page.
  - **Site audit:** 54 pages, 0 non-200, 0 SEO issues. Bare domain still 503.
  - **GA4** (`raw-2026-12-12.json`): 170 human sessions, 30 WhatsApp clicks, 8 form starts. `generate_lead` still 24: 0 new lead events on 11 Dec.
- **Content decision: measurement-only, no `seo/content-2026-12-12` branch.** Page-1 opportunities were checked:
  - The event-planner and event-management queries map to pages changed in #106 (3 Dec), and those queries are improving. Editing them now would confound the 17 Dec 14-day reading.
  - "best pop-up event planner" (22 impressions, position 12.5) waits on O23.
  - "book party planner" ranks with the birthday guide; "best seminar planner" is covered by the #106 seminar FAQ.
  - "wedding planning classes near me" and "party planning classes near me" are off-target (Baraka doesn't teach classes).
  - No evidence-backed edit to an untouched page exists today.
- **Execution:** nothing `ready`. B14 is due about 16 Dec, B12 waits for B0, six items are in `measure`, and the rest are owner-blocked.
- **Blockers:**
  - O28 indexing, O25 contact form, O4 bare domain.
  - O23 event types, O2 reviews, O7 listings, O11 Business Profile, O26 GA4 key events, O13 manual AI tests.
  - PR #108 approval.
- **Next:** Sun 13 Dec weekly report (external-link check, scores only on live evidence).

## 2026-12-13 (Sun) — weekly review (scheduled run)

- **Task:** Sunday weekly report, then EXECUTION. Docs branch at start: `f26c55b`. Main unchanged (`5eb5c1e`). New since the last check: draft **PR #120** (`seo/growth-engine-phase1` @ `66b7680`, 9 Dec, interactive session: decoration demand on the mehndi, walima and decor pages, plus a fuller llms.txt), awaiting the owner.
- **Collectors: OK** (seo, keywords, site-audit with external links, analytics, competitors, aeo, weekly; 0 failures).
  - **Search Console** `seo-report/2026-12-12` (window 12 Nov–9 Dec): 36 clicks, 3,935 impressions, **position 19.4**.
    - **"event planner in lahore" 9.4: page 1** (880/mo).
    - "event planner lahore" 11.1.
    - "event management company in lahore" 37.1.
  - **Keyword tracker:** 6/38 in the top 10.
  - **Site audit:** 54 pages, 0 issues; external links 0 broken. Bare domain 503.
  - **Catering page:** "URL is unknown to Google".
  - **GA4:** 171 human sessions, 30 WhatsApp clicks, 8 form starts, `generate_lead` 24 (0 new on 12 Dec).
  - **Competitors:** all reachable again. a2z's "1,071 new" is an artefact of the degraded 9 Dec fetch (its URL count matches 1 Dec), so no real change.
  - **AEO:** 5 new questions, none actionable without new facts:
    - "best corporate event planner" and "event organizer price in lahore" are covered by the corporate page and the cost guide;
    - "best marquee in lahore" is a venue query;
    - "best shadi event organizer" maps to the wedding page;
    - "event planning company near me" is generic.
- **Weekly report:** `ops/weekly-reports/2026-12-13.md`, sent with SendUserFile. Email: not sent (no Gmail tool). Scores re-checked, unchanged (SEO 32, GEO 23).
- **Execution:** nothing `ready`. The 14-day release reading (B1, B2, B3, B5, B7, B15) is due Thu 17 Dec; B14 is due about 16 Dec. No website change.
- **Blockers:** O28, O25, O4, O23, O2, O7, O11, O26, O13; PRs #108 and #120 awaiting approval.
- **Next:** Mon 14 Dec SEO intelligence.

## 2026-12-14 (Mon) — SEO intelligence (scheduled run)

- **Task:** Monday SEO intelligence, then EXECUTION. Docs branch at start: `5c20441` (no new commits). Main unchanged (`5eb5c1e`). PRs #108 and #120 are still drafts.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
- **GA4** (`raw-2026-12-14.json`):
  - **New: 1 `generate_lead` from AI Assistant on 13 Dec.** This is the first lead event from an AI-assistant referral, on a day with no release or test, so it is a probable real enquiry (unconfirmed).
  - Probable real lead events since 2 Dec: **5** (Organic Search 3, Direct 1, AI Assistant 1).
  - Direct sessions fell 6,175 → 4,775 and Referral 20 → 11 only because the 13 Nov bot/referral spike left the 28-day window. This is not a real decline.
  - Human sessions 159, WhatsApp clicks 29, form starts 8.
- **SEO intelligence (measured):** `seo-report/2026-12-13` (window 13 Nov–10 Dec, with 8 post-release days) vs `seo-report/2026-12-06`.
  - **Totals:**
    - Clicks 30 → **36**.
    - Impressions 4,032 → 3,909.
    - CTR 0.7% → 0.9%.
    - **Average position 21.9 → 19.5.**
  - **Target movement (week over week):**
    - **"event planner in lahore" 12.7 → 9.3 (page 1)**.
    - "event planner lahore" 13.7 → 10.7 (106 impressions).
    - "event planners in lahore" 14.2 → 12.8.
    - "event management companies in lahore" 27.1 → 20.0.
    - "event management company in lahore" 45.1 → 37.1.
    - "wedding event planner in lahore" 31.7 → 19.6.
    - "best event planner in lahore" 11.7 → 12.6 (the only target that slipped, by 0.8).
    - "wedding planner in lahore" 21.6 → 23.0 on 7 impressions (too small to read).
    - No impressions yet for: wedding decorators, corporate event planner lahore, catering services lahore.
  - **All 15 movers (±2 positions, ≥10 impressions) improved.** No query fell by 2 or more.
  - **Pages with falling clicks:** none. `/` 24 → 29 clicks, `/about` 2 → 2.
  - **CTR gaps:** "event management" (position 4.1, 45 impressions, 0 clicks) and "event planner" (3.3, 23, 0) are generic and probably not local intent. "al baraka events" (6.4, 26, 0) is a different brand. Nothing worth changing.
  - **Indexing:** `/services/catering-services` is "Discovered – currently not indexed" (O28). No other inspected URL has a problem.
  - **Cannibalisation:** 12 queries, down from 15 on 9 Dec.
    - `/` still owns the event-management queries ("event management companies in lahore": `/` at 9.8 vs `/services/event-management` at 37.5).
    - New: "event management company near me with prices" (`/experiences` vs the event-management page).
    - `/index.html` still has 7 impressions for "al baraka events", fading after the 301.
- **This week's priorities:**
  1. **17 Dec, 14-day release reading:** B1, B2, B3, B5, B7, B15. Specifically: does `/services/event-management` start owning event-management queries, or does `/` keep them? That decides whether a stronger internal-link or title step is needed.
  2. **O28 (owner):** indexing for the catering page, still the biggest single demand gap (1,000/mo).
  3. **O25 (owner):** contact form delivery.
  4. Keep "event planner in lahore" on page 1. No edits to `/` until the reading.
- **Execution:** nothing `ready` (B14 due about 16 Dec; six items in `measure`; the rest are owner-blocked). No website change.
- **Blockers:** O28, O25, O4, O23, O2, O7, O11, O26, O13; PRs #108 and #120.
- **Next:** Tue 15 Dec competitors.

## 2026-12-15 (Tue) — competitors (scheduled run)

- **Task:** Tuesday competitor mission, then EXECUTION. Docs branch at start: `0382c3d` (no new commits). **Main gained `3575fc5`** ("Moments in motion" event reels and reel stills in the Gallery, #125, owner-released 14 Dec). The crawl shows SEO metadata intact (54 pages, 0 SEO issues). PRs #108 and #120 are still drafts.
- **Collectors: OK** (seo, keywords, site-audit, analytics, competitors).
  - **Search Console** `seo-report/2026-12-14` (window 14 Nov–11 Dec):
    - 35 clicks (week ago 31), 3,852 impressions.
    - **Average position 18.9** (week ago 22.3). This is the first time it is better than the 24 Nov baseline of 19.2.
    - "event planner in lahore" **9.0**.
    - Catering page still "Discovered – currently not indexed".
  - **Keyword tracker:** 6/38 in the top 10; 12 ranked by the wrong page.
  - **GA4:** 161 human sessions, 29 WhatsApp clicks, 8 form starts. `generate_lead` 25 (0 new on 14 Dec).
- **Competitors (measured):** `data/competitors/2026-12-15.md`, diff against 13 Dec.
  - Tulips 441 URLs, Peony 52, HJ Planners 1: **0 new, 0 removed**. Black Tie still publishes no sitemap.
  - **a2z: 505 URLs, "566 removed". This is unreliable**: its sitemap index was only partly fetched again (1,071 on 13 Dec, about 1,070 on 1 Dec). No real removal is claimed, and a2z is not diffed until a full fetch.
  - **Web search (2 queries):** no new media coverage for the tracked competitors. Directory names seen again: Behen Bhai, Gathering By FS, Lumineux, Parfaire. One new name: "Prime Event Management" (Lahore, directory listing only).
  - **Public review counts:** no new visible counts this week (lead aggregators only; not re-quoted).
  - **Gap Baraka can realistically win: still catering.** "catering services lahore" gets 1,000 searches a month with 0 impressions, and Peony's catering page still appears in AI answers. Baraka's page is live but not indexed (O28), and the Shadiyana listing is waiting (O7).
- **Execution:** nothing `ready`. B14 scan 4 is due tomorrow (16 Dec); the 14-day release reading is Thu 17 Dec. No website change.
- **Blockers:** O28, O25, O4, O23, O2, O7, O11, O26, O13; PRs #108 and #120.
- **Next:** Wed 16 Dec AEO + B14 scan 4.

## 2026-12-16 (Wed) — AEO + B14 scan 4 (scheduled run)

- **Task:** Wednesday AEO mission, then EXECUTION (B14). Docs branch at start: `8b312a9` (no new commits). Main unchanged (`3575fc5`). PRs #108 and #120 are still drafts.
- **Collectors: OK** (seo, keywords, site-audit, analytics, aeo).
  - **Search Console** `seo-report/2026-12-15`: 36 clicks, 3,862 impressions, position 18.9. Catering page still not indexed.
  - **Keyword tracker:** 6/38 in the top 10.
  - **Site audit:** 54 pages, 0 issues; bare domain 503.
  - **GA4** (`raw-2026-12-16.json`):
    - 153 human sessions. Paid Search 41 → 32 as mid-November paid days leave the window.
    - 29 WhatsApp clicks, 8 form starts.
    - `generate_lead` still 25: 0 new on 15 Dec.
- **AEO (measured):** 147 questions, 44 unanswered, **0 new since 13 Dec**.
  - Remaining questions with impressions are the event types that wait on owner confirmation (O23): cultural 22 impressions, pop-up 16 (position 16.1), hybrid 12, exhibition 10 (position 19.1), networking, bridal, sports, virtual, school, Eid, charity.
  - "best launch event planner" (14) is already covered by the corporate page (a known matcher miss).
  - The autocomplete-only nikah, mehndi and walima definition questions have no impressions and low value for a planner.
  - **No `seo/aeo-2026-12-16` branch:** nothing answerable without inventing services.
- **Execution, B14 scan 4:**
  - 0 unlinked Baraka mentions (d7leadfinder only).
  - 1 low-priority, unverified prospect: **AroosaHub**, a free vendor-listing form (tally.so; contact hello@aroosahub.com). Its market is unclear and it is not cited by AI. Added to `sprint-2/3-authority-outreach.md` for the owner to check; nothing submitted.
  - Backlog B14 updated; next scan about 23 Dec.
- **Blockers:** O23 (now the only route to the remaining AEO gaps), O28, O25, O4, O2, O7, O11, O26, O13; PRs #108 and #120.
- **Next:** Thu 17 Dec GEO **plus the 14-day release reading** (B1, B2, B3, B5, B7, B15 in the backlog).

## 2026-12-17 (Thu) — GEO + 14-day release reading (scheduled run)

- **Task:** Thursday GEO mission, the 14-day reading of release #106 (3 Dec), then EXECUTION. Docs branch at start: `0e8efb9`. Main unchanged (`3575fc5`). PRs #108 and #120 are still drafts.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Search Console** `seo-report/2026-12-16` (window 16 Nov–13 Dec, holding 11 post-release days):
    - **38 clicks** (week ago 32; baseline 31), 3,850 impressions.
    - **CTR 1.0%** (week ago 0.7%).
    - Average position 19.0 (week ago 22.6).
  - **Site audit:** 54 pages, 0 issues; bare domain 503.
  - **GA4** (`raw-2026-12-17.json`):
    - **3 new `generate_lead` events on 16 Dec**, a day with no release: Direct +2 (with WhatsApp 11 → 13 and form_start 6 → 7) and AI Assistant +1.
    - **Probable real lead events since 2 Dec: 8** (Organic Search 3, Direct 3, AI Assistant 2). All unconfirmed.
    - Paid Search fell to 20 sessions and 1 WhatsApp click (was 9) as mid-November paid days left the window. Recent paid volume looks low; owner to check whether the Google Ads campaign is still running.
- **14-day release reading** (rolling 28-day Search Console, so mixed with pre-release days; recorded per item in `ops/execution-backlog.md`):
  - **B2:** "event planner in lahore" **9.9** (12.4 at release). Top 10 reached. "event planner lahore" 10.6 (baseline 22.0).
  - **B5:** "event management company in lahore" 33.6 (baseline 49.2). "event management companies in lahore" 17.3 (week ago 25.5).
  - **B1:** "ranked by the wrong page" is still 12/38. The service pages now appear for their queries but rank below `/`, so this is **not resolved**. Decide the next step (stronger internal links or titles) after the 28-day reading on 31 Dec.
  - **B3:** catering page **not indexed**, 0 impressions. Blocked on O28.
  - **B7:** FAQ rich results are not measurable from the snapshot.
  - **B15:** the brand query in AI still returns no barakaevents.com.
  - Mixed target movement: "best event planner in lahore" 13.2 → 15.4 and "event planners in lahore" 13.8 → 14.6 slipped. The rest improved.
- **GEO (measured):** `sprint-2/evidence/geo-2026-12-17-claude-citations.md`. Q09, Q10, Q11, Q18 and Q19 plus the brand query.
  - **Baraka in 0 of 5**, and the brand query found no Baraka page.
  - **The rotation is complete: all 20 tracker queries have had a GEO check, and Baraka is named in 0 of 20.**
  - A2Z owns the wedding-ceremony queries through its own blog-style pages.
  - No new verified source with a contact route, so the outreach list is unchanged.
- **Execution:** the 14-day readings above were the scheduled item. B14 is next about 23 Dec. No website change.
- **Blockers:** O28 (now the clearest measured blocker: B3 can't move until the page is indexed), O25, O4, O23, O2, O7, O11, O26, O13; PRs #108 and #120.
- **Next:** Fri 18 Dec LLMO (Claude 20; ChatGPT one attempt).

## 2026-12-18 (Fri) — LLMO tests (scheduled run)

- **Task:** Friday LLMO mission, then EXECUTION. Docs branch at start: `2e11bb7`. Main unchanged (`3575fc5`). PRs #108 and #120 are still drafts.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Search Console** `seo-report/2026-12-17`: 39 clicks (highest so far; baseline 31), 3,823 impressions, position 19.1.
  - **"event planner in lahore" slipped 9.9 → 11.4** (43 impressions). The rolling 28-day average still holds pre-release days, so this is a day-to-day wobble, not yet a trend; it is watched until the 31 Dec reading.
  - **Keyword tracker:** 4/38 in the top 10 (was 6), because "event planner in lahore" and one small-sample query left it. 11 ranked by the wrong page (was 12).
  - "best event planner in lahore" 16.3 (was 15.4).
  - Site audit: 54 pages, 0 issues; bare domain 503.
  - **GA4:** 127 human sessions, 23 WhatsApp clicks, 8 form starts. Paid Search down to 16 sessions. `generate_lead` still 28 (0 new on 17 Dec).
- **LLMO (measured):** `sprint-2/evidence/ai-2026-12-18-claude-web-search.md`; tracker +21 rows.
  - **Claude: Baraka in 0 of 20**, unchanged in all five runs since 24 Nov.
  - **ChatGPT: UNTESTED** (Cloudflare, one attempt, not bypassed).
  - Same source set as 11 Dec. New names: Majesty Event Complex (Q13) and OJ Events (Q01).
- **Execution:** nothing `ready` (B14 about 23 Dec; six items in `measure`, 28-day reading 31 Dec; the rest owner-blocked). No website change.
- **Blockers:** O28 (catering indexing), O25, O4, O23, O2, O7, O11, O26, O13; Google Ads volume check; PRs #108 and #120.
- **Next:** Sat 19 Dec content.

## 2026-12-19 (Sat) — content (scheduled run)

- **Task:** Saturday content mission, then EXECUTION. Docs branch at start: `bdbd331`. Main unchanged (`3575fc5`).
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Search Console** `seo-report/2026-12-18` (18 Nov–15 Dec): 37 clicks, 3,765 impressions, position 19.0, 11 cannibalised queries.
  - "event planner in lahore" 11.4, "event planner lahore" 10.7. "event management companies in lahore" 14.2 (was 22.3); "best event planner in lahore" 16.2 (was 12.6).
  - **Keyword tracker:** 4/38 in the top 10; 12 ranked by the wrong page.
  - Catering page still "Discovered – currently not indexed" (O28).
  - **Site audit:** 54 pages, 0 issues; bare domain 503.
  - **GA4** (`raw-2026-12-19.json`): 114 human sessions, 23 WhatsApp clicks, 8 form starts. `generate_lead` still 28 (0 new on 18 Dec). Paid Search 8 sessions (16 yesterday) as mid-November paid days leave the window.
- **Research:** pages changed since 2 Dec on main were excluded so the 31 Dec reading stays clean. `src/lib/posts.ts` last changed 1 Dec, and not in the birthday guide.
  - The birthday guide (`/blog/birthday-party-planning-lahore-guide`, 38 non-brand impressions) ranks for price searches it never answers: "book party planner" 14.5, "party planner price" 14.5, "packages" 15.3, "rates" 15.3 (`pageQueries`, seo-report/2026-12-18).
- **Action:** one FAQ, "How much does a party planner charge in Lahore?", on `seo/content-2026-12-19` → **draft PR #132** (`0a80883`). Facts used:
  - Menus Rs. 2,200–6,700 per person: owner-confirmed (O10) and already published.
  - 200-guest minimum: already published in the catering article.
  - "Quoted line by line": already published in this post.
  - It also adds an internal link to the unindexed catering page.
  - No other page changed.
- **Verification:** lint, build (56 routes prerendered), `seo:verify-sitemap` (54 URLs) all OK. Rendered page: title and H1 unchanged; the catering link is present; the new question is in the FAQPage JSON-LD. No tracking, WhatsApp or form lines in the diff.
- **Noted:** draft PR #130 (`seo/answer-and-discovery-2026-12-17`, another session) edits a different post (cost guide) and the birthday service page title. No conflict with #132. It also touches `WhatsAppButton.tsx` and the contact page; that is for the owner to review.
- **Execution:** nothing `ready` (B14 about 23 Dec; six items in `measure` until 31 Dec; the rest owner-blocked).
- **Blockers:** O28 (catering indexing), O25, O4, O23, O2, O7, O11, O26, O13; draft PRs #108, #120, #130 and #132 await the owner.
- **Next:** Sun 20 Dec weekly report.

## 2026-12-20 (Sun) — weekly review (scheduled run)

- **Task:** Sunday weekly review. Docs branch at start: `cf70182`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130 and #132 are open; #132 is all green.
- **Collectors: OK** (seo, keywords, site-audit with the external-link check, analytics, competitors, aeo, weekly; 0 failures).
  - **Search Console** `seo-report/2026-12-19`: 36 clicks, 3,713 impressions, position 19.1.
  - "event planner lahore" 10.8, "event planner in lahore" 11.3; "event management companies in lahore" 12.8.
  - **GA4** (`raw-2026-12-20.json`): 103 human sessions, 22 WhatsApp clicks, 8 form starts. `generate_lead` still 28 (0 new on 19 Dec). **Paid Search 0 sessions** in the window (8 yesterday).
  - **Competitors:** the pack's "a2z 569 new pages" is a sitemap artefact (the 15 Dec fetch got 505 of about 1,070 URLs). Against 13 Dec (1,071 URLs) there are **3 real new portfolio posts** and no new service pages. Other competitors: 0 new.
  - **AEO:** 1 new question, "best venue for birthday party" (Search Console), already covered by the birthday guide's setting section.
- **Google Ads check** (read-only `ga_run_gaql_tool`, customer 9407463054, prompted by Paid Search falling to 0):
  - 3 campaigns. 2 are REMOVED.
  - The only ENABLED campaign, "Baraka Events — Lead Generation — Search", has primary status **NOT_ELIGIBLE**, reason **AD_GROUPS_PAUSED**.
  - It had **0 impressions in the last 30 days**.
  - This is an owner decision; nothing was changed (advisor_write is never used).
- **Weekly report:** `ops/weekly-reports/2026-12-20.md`, delivered with SendUserFile. Email: not sent (no Gmail tool).
  - Scores unchanged (SEO 32, GEO 23; no band moved). Rows appended to `scoring/score-history.csv`.
  - Top 3 priorities: O28 catering indexing; hold the event-planner pages until the 31 Dec reading; decide on Google Ads.
- **Execution:** nothing `ready` (B14 about 23 Dec; six items in `measure` until 31 Dec). No website change.
- **Blockers:** O28, O25, O4, O23, O2, O7, O11, O26, O13; Google Ads (paused ad groups); draft PRs #108, #120, #130 and #132.
- **Next:** Mon 21 Dec SEO intelligence.

## 2026-12-21 (Mon) — SEO intelligence (scheduled run)

- **Task:** Monday SEO-intelligence mission, then EXECUTION. Docs branch at start: `083d1fa`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130 and #132 are still open.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - Search Console uses `seo-report/2026-12-20` (window 20 Nov–17 Dec). The three numeric `seo-report/325…` branches are stale August runs; the collector correctly ignores them.
  - **GA4** (`raw-2026-12-21.json`):
    - 98 human sessions, 22 WhatsApp clicks, 8 form starts.
    - `generate_lead` still 28 (0 new on 20 Dec).
    - Direct fell from 2,496 to 439 as the mid-November bot spike left the window.
    - Paid Search is still absent: the Google Ads ad groups are paused (20 Dec check).
- **Week-over-week movement** (`data/seo/2026-12-21.md`, vs `seo-report/2026-12-13`):
  - Totals: 36 clicks (36 a week ago), 3,690 impressions, position 19.1 (19.5).
  - **Event-management group improving:**
    - "event management companies in lahore" 20.0 → 12.5 (35 impressions).
    - "event management company in lahore" 37.1 → 28.7.
    - "best event management company in lahore" 24.9 → 16.8.
    - "event management company lahore" 15.1 → 13.0.
  - **Event-planner group slipping:**
    - "event planner in lahore" 9.3 → 12.1 (39 impressions).
    - "best event planner in lahore" 12.6 → 16.0.
    - "event planners in lahore" 12.8 → 14.7.
    - "event planner lahore" flat at 10.8 (114 impressions).
  - **When the slip started:** across the daily snapshots, the decline began in the 15 Dec window ("best": 12.6 → 15.0) and the 16–17 Dec windows ("in lahore": 9.2 → 9.9 → 11.4).
  - **Cause:** not the homepage title, which is unchanged since 30 Nov ("Event Planner in Lahore for Luxury Weddings"). These are rolling 28-day averages, so the daily cause can't be isolated. No edit before the 31 Dec 28-day reading.
- **Opportunities** (positions 4–20, 10+ impressions; 20 found): the event-planner group above.
  - "luxury event planners in lahore" 13.6 and "book event planning company in lahore" 17.7.
  - "best seminar planner in lahore" 18.2: already covered by the #106 seminar FAQ.
  - "book corporate event planner in lahore" 19.0.
  - CTR gaps are brand or off-target only ("event management" 4.6 generic, "baraka events & decor", "al baraka events").
- **Problems:**
  - **Pages with falling clicks:** none. `/` went 29 → 28 clicks; every other page is flat or up.
  - **Indexing:** only `/services/catering-services` ("Discovered – currently not indexed", day 18; O28).
  - **Cannibalisation:** 10 queries. The commercial ones are unchanged: event-management company `/` 16.8 vs the service page 36.7; "wedding organizer" `/` 27.7 vs the service page 66.8.
- **This week's priorities:**
  1. O28 catering indexing (owner).
  2. Hold the released pages until the 31 Dec reading, then decide the B1 step for the event-planner and wedding service pages.
  3. B14 backlink scan around 23 Dec.
  4. Owner decisions: Google Ads ad groups; draft PRs #130 and #132 (both add catering links that would help O28).
- **Execution:** nothing `ready` (B14 due about 23 Dec; six items in `measure`). No website change.
- **Blockers:** O28, O25, O4, O23, O2, O7, O11, O26, O13; Google Ads paused; draft PRs #108, #120, #130 and #132.
- **Next:** Tue 22 Dec competitors.

## 2026-12-22 (Tue) — competitors (scheduled run)

- **Task:** Tuesday competitor mission, then EXECUTION. Docs branch at start: `3cc60e6`. Main unchanged (`3575fc5`). New draft PR #136 (`fix/gallery-a11y-2026-12-21`, another session: GalleryPage + system.css; design and accessibility, outside this routine's scope). Draft PRs #108, #120, #130 and #132 are still open.
- **Collectors: OK** (seo, keywords, site-audit, analytics, competitors).
  - **Search Console** `seo-report/2026-12-21`: 34 clicks, 3,660 impressions, position 19.0.
    - "event planner lahore" **9.9** (115 impressions): back in the top 10.
    - "event planner in lahore" 11.1 (12.1 yesterday). "best event planner in lahore" 16.0.
  - **Keyword tracker:** 5/38 in the top 10 (4 yesterday); 12 ranked by the wrong page. Catering page still not indexed (O28).
  - **Site audit:** 54 pages, 0 issues; bare domain 503.
  - **GA4** (`raw-2026-12-22.json`):
    - 94 human sessions, 21 WhatsApp clicks.
    - **form_start 8 → 9:** one new Direct form start on 21 Dec with no `generate_lead`. The form has no delivery endpoint (O25), so this visitor's enquiry may have been lost.
    - `generate_lead` still 28. Paid Search still absent.
- **Competitors (measured):** `data/competitors/2026-12-22.md`.
  - Every sitemap fetched in full: Tulips 441, a2z 1,074, Peony 52, HJ 1, Black Tie none.
  - **0 new and 0 removed pages since 20 Dec.** Homepage titles unchanged.
  - Web search for new media and directory mentions (Lahore event-management lists 2026): no new competitor coverage.
    - Only the directories already known: Clutch PK (list updated 14 Jul 2026; BEHEN BHAI, Gathering By FS, Torch Media, iDotCool), Sortlist, TechBehemoths, The Manifest, and the older Tribune and Brandsynario features.
    - Nothing actionable that isn't already on the outreach list.
  - Public review counts: not fetched (the directories block automated fetches; not retried).
- **Gap Baraka can realistically win:** still catering. "catering services lahore" gets 1,000 searches a month, Baraka has published per-person menus, and none of the five competitors has a dedicated priced catering page. Blocked only on indexing (O28). PRs #130 and #132 both add internal links to the catering page.
- **Execution:** nothing `ready` (B14 due about 23 Dec, tomorrow with AEO; six items in `measure` until 31 Dec). No website change.
- **Blockers:**
  - O28, O25 (a form start was likely lost on 21 Dec), O4, O23, O2, O7, O11, O26, O13.
  - Google Ads ad groups paused.
  - Draft PRs #108, #120, #130, #132 and #136.
- **Next:** Wed 23 Dec AEO + B14 scan 5.

## 2026-12-23 (Wed) — AEO + B14 scan 5 (scheduled run)

- **Task:** Wednesday AEO mission, then EXECUTION (B14 weekly scan). Docs branch at start: `03df842`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130, #132 and #136 are still open.
- **Collectors: OK** (seo, keywords, site-audit, analytics, aeo).
  - **Search Console** `seo-report/2026-12-22`: 31 clicks (34 yesterday), 3,660 impressions, position 19.0. Keyword tracker: 4/38 in the top 10; 12 ranked by the wrong page. Catering page still not indexed (O28).
  - **Site audit:** 54 pages, 0 issues; bare domain 503.
  - **GA4** (`raw-2026-12-23.json`): **`generate_lead` 28 → 29, a new Organic Search lead event on 22 Dec**, with Organic Search WhatsApp clicks 4 → 5. That makes it a probable real WhatsApp lead from Google, the first since 16 Dec.
    - **Probable real lead events since 2 Dec: 9** (Organic Search 4, Direct 3, AI Assistant 2). All unconfirmed.
    - 96 human sessions, 22 WhatsApp clicks, 9 form starts. Paid Search still absent.
- **AEO (measured):** `data/aeo/2026-12-23.md`. 142 real questions (68 autocomplete, 78 Search Console); 42 unanswered; **8 new**:
  - "what is nikkah ceremony in islam", "what religion is a nikkah ceremony", "what is a nikkah wedding ceremony" (autocomplete, 0 impressions). These ask for religious definitions. The nikkah page already covers planning (setting, timing, small nikkah, cost). A religious explanation is off Baraka's commercial intent and has no owner-confirmed facts, so it's skipped.
  - "best gift for nikah ceremony": off-target. "best event management company in ahmedabad": off-market.
  - "best caterers in lahore" (SC: `/` at 21.5, 2 impressions): the answer is the unindexed catering page (O28).
  - "best party planner" (`/` at 1.0, 1 impression) and "best venues for a wedding" (venues article at 15, 1 impression): already covered.
  - **Decision: 0 actionable questions, so no `seo/aeo-2026-12-23` branch.**
- **Execution: B14 scan 5.**
  - Web search for unlinked "Baraka Events" Lahore mentions, and for lists naming two or more competitors.
  - **0 unlinked mentions** (OLX, allevents and Cvent noise only).
  - **0 new prospects:** Wezoree is already in `sprint-2/1-directory-listings.md`; Krowdbase is an SEO-agency list, not relevant; d7leadfinder is already "do not list".
  - Backlog B14 updated; next scan around 30 Dec.
- **Blockers:** O28, O25, O4, O23, O2, O7, O11, O26, O13; Google Ads ad groups paused; draft PRs #108, #120, #130, #132 and #136.
- **Next:** Thu 24 Dec GEO.

## 2026-12-24 (Thu) — GEO, rotation 2 begins (scheduled run)

- **Task:** Thursday GEO mission, then EXECUTION. Docs branch at start: `dc440cb`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130, #132 and #136 are still open.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Search Console** `seo-report/2026-12-23`: 32 clicks, 3,574 impressions, **average position 18.1, the best reading so far** (19.0 yesterday; baseline 19.2). 8 cannibalised queries (was 10). Keyword tracker: 4/38 in the top 10. Catering page still not indexed (O28).
  - **GA4** (`raw-2026-12-24.json`): 93 human sessions, 22 WhatsApp clicks, 9 form starts. `generate_lead` 29 (0 new on 23 Dec). Paid Search still absent.
- **GEO (measured):** `sprint-2/evidence/geo-2026-12-24-claude-citations.md`. Rotation 2 starts with the 26 Nov set (Q01, Q03, Q06, Q12, Q20) plus the brand query.
  - **Baraka in 0 of 5** (unchanged). The brand query still returns no Baraka page.
  - **New:** Anayat Events & Catering leads Q20 ("in-house catering") and appears in Q03 and Q06, all through one Carats & Cake vendor profile (in-house kitchen, 5.0 Google rating).
  - Q12 pricing still finds no planner price source; Baraka's cost guide was not returned.
- **Authority:** the Carats & Cake profile was checked (HTTP 200, a Lahore vendor). Added to `sprint-2/3-authority-outreach.md` as a verified page with an unconfirmed listing route ("Submit a Wedding" only). Owner check; nothing sent.
- **Execution:** nothing `ready` (B14 next about 30 Dec; six items in `measure` until 31 Dec). No website change.
- **Blockers:** O28 (the catering page is again the gap: a competitor now owns the AI "in-house catering" answer), O25, O4, O23, O2, O7, O11, O26, O13; Google Ads ad groups paused; draft PRs #108, #120, #130, #132 and #136.
- **Next:** Fri 25 Dec LLMO.

## 2026-12-25 (Fri) — LLMO tests (scheduled run)

- **Task:** Friday LLMO mission, then EXECUTION. Docs branch at start: `c6f6be5`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130, #132 and #136 are still open.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Search Console** `seo-report/2026-12-24` (window 24 Nov–21 Dec, now almost all post-release):
    - **Average position 16.4** (a week ago 19.1; baseline 19.2), the best reading so far.
    - 32 clicks (39 a week ago), 3,445 impressions. 7 cannibalised queries.
  - **Keyword tracker: 7/38 in the top 10** (4 yesterday):
    - "event planner in lahore" **9.0** (880/mo; was 11.4 a week ago).
    - "event management companies in lahore" **9.1** (baseline 22.9).
    - "best event management company in lahore" **9.0** (baseline 29.8).
    - "best event planners in lahore" 6.4, "wedding planner lahore" 7.7, "lahore event planner" 3.5.
    - 11 ranked by the wrong page (12). The event-management wins are still ranked by `/`, not the service page.
    - "event planner lahore" 10.6 (116 impressions); "best event planner in lahore" 15.8.
  - **Site audit:** 54 pages, 0 issues; bare domain 503. Catering page still not indexed (O28).
  - **GA4** (`raw-2026-12-25.json`): 93 human sessions; WhatsApp clicks 22 → 19 as late-November clicks left the window. `generate_lead` 29 (0 new on 24 Dec). Paid Search still absent.
- **LLMO (measured):** `sprint-2/evidence/ai-2026-12-25-claude-web-search.md`; tracker +21 rows.
  - **Claude: Baraka in 0 of 20**, unchanged in all six runs since 24 Nov.
  - **ChatGPT: UNTESTED** (Cloudflare, one attempt, not bypassed).
  - **Change since 18 Dec:** Anayat Events & Catering now appears in 4 answers (Q06, Q10, Q14, Q20) and leads Q20, all through its Carats & Cake profile (see the 24 Dec GEO entry).
  - New names: Sana Bhatti Ayra (Q02); Creative Flow, The Garden Spice and Divine Concepts (Q04); Miracle Kreation (Q17); Grand Marquee Defence and Grace Fort (Q13).
- **Execution:** nothing `ready` (B14 about 30 Dec; six items in `measure`; the 28-day reading is on 31 Dec). No website change.
- **Blockers:** O28, O25, O4, O23, O2, O7, O11, O26, O13; Google Ads ad groups paused; draft PRs #108, #120, #130, #132 and #136.
- **Next:** Sat 26 Dec content.

## 2026-12-26 (Sat) — content (measurement-only) (scheduled run)

- **Task:** Saturday content mission, then EXECUTION. Docs branch at start: `48873ad`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130, #132 and #136 are still open.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Search Console** `seo-report/2026-12-25` (window 25 Nov–22 Dec):
    - **Average position 15.9** (a week ago 19.0; baseline 19.2).
    - **Clicks 30** (a week ago 37) and impressions 3,382 (3,765). Positions are improving while volume falls. This is likely the late-December lull, but it isn't proven; watch it.
  - **Keyword tracker: 9/38 in the top 10:**
    - "event planner in lahore" 8.6.
    - "event management companies in lahore" 5.2.
    - "wedding event planner in lahore" 4.2.
    - "event management lahore" 8.0.
    - "best event management company in lahore" 9.0.
    - "best event planners in lahore" 6.2.
    - "wedding planner lahore" 7.7.
    - "lahore event planner" 3.5.
  - 12 ranked by the wrong page. "event planner lahore" 10.5 (114 impressions).
  - **Site audit:** 54 pages, 0 issues; bare domain 503. Catering page still not indexed (O28).
  - **GA4** (`raw-2026-12-26.json`): 93 human sessions, 19 WhatsApp clicks, 9 form starts. `generate_lead` 29 (0 new on 25 Dec). AI Assistant sessions 20 → 21. Paid Search still absent.
- **Content decision: measurement-only, no `seo/content-2026-12-26` branch.**
  - Page-1 opportunities checked against `pageQueries` (seo-report/2026-12-25).
  - The strongest is the corporate cluster: about 45 impressions across "corporate event planner in lahore" and its best/book/hire/rates/organizer variants.
    - Google sends these to `/` (15.7–20.5) or `/services/event-management` (11–17).
    - `/services/corporate-events` ranks only 64–93.
    - Its seoTitle reads "Corporate Event Management Company in Lahore" while the queries say "planner"; its H1 already says "Corporate Event Planner".
  - That page is part of B1 (wrong-page keywords), which is in `measure` until the 31 Dec 28-day reading, and the backlog defers the title/link step to that reading. Editing it now would muddy the reading.
  - Recorded instead as the first candidate for the B1 decision in `ops/execution-backlog.md`.
  - Other opportunities: "barat event" 7.5 on the barat page (already top 10); "best exhibition planner in lahore" 19.1 (waits on O23, exhibitions unconfirmed).
- **Execution:** nothing `ready` (B14 about 30 Dec). No website change.
- **Blockers:** O28, O25, O4, O23, O2, O7, O11, O26, O13; Google Ads ad groups paused; draft PRs #108, #120, #130, #132 and #136.
- **Next:** Sun 27 Dec weekly report.

## 2026-12-27 (Sun) — weekly review (scheduled run)

- **Task:** Sunday weekly review. Docs branch at start: `1a0b2cf`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130, #132 and #136 are still open.
- **Collectors:** seo, keywords, site-audit (with the external-link check), analytics, aeo and weekly all OK.
  - **Competitors: unreliable.** a2z and Peony served bot-check pages ("One moment, please…") and Tulips' sitemap wasn't found. So "a2z 5 new / 1,567 removed" is a fetch artefact, recorded as untested. Not retried.
  - **Search Console** `seo-report/2026-12-26`:
    - Average position **15.8** (19.1 a week ago; baseline 19.2).
    - 28 clicks (36), 3,332 impressions (3,713).
    - **Keyword tracker 12/38 in the top 10** (4 on 21 Dec); 11 ranked by the wrong page.
    - "event planner in lahore" 8.6, "event planner lahore" 9.9, "event management companies in lahore" 4.9, "wedding event planner in lahore" 4.2.
  - **GA4** (`raw-2026-12-27.json`):
    - **`generate_lead` 29 → 31: 2 new Organic Search lead events on 26 Dec**, each with a WhatsApp click (Organic Search wa.me 4 → 6). Organic Search sessions 54 → 60.
    - **Probable real lead events since 2 Dec: 11** (Organic Search 6, Direct 3, AI Assistant 2).
    - Paid Search still absent.
  - **AEO:** 4 new questions (a nikah definition repeat, "best event management company in pakistan", two spam "where to buy … event"). 0 actionable.
- **Weekly report:** `ops/weekly-reports/2026-12-27.md`, delivered with SendUserFile. Email: not sent (no Gmail tool).
  - **SEO score 32 → 35:**
    - S2: "event planner lahore" 9.9, band ≤20 → ≤10 (4 → 6).
    - S5 re-measured: 42/43 indexed, 9.8.
    - S1, S3 and S4 carried to 31 Dec.
  - GEO 23 unchanged. Rows appended to `scoring/score-history.csv`.
- **Execution:** nothing `ready` (B14 about 30 Dec; the 28-day reading is Thu 31 Dec). No website change.
- **Blockers:** O28, O25, O4, O23, O2, O7, O11, O26, O13; Google Ads ad groups paused; draft PRs #108, #120, #130, #132 and #136.
- **Next:** Mon 28 Dec SEO intelligence.

## 2026-12-28 (Mon) — SEO intelligence (scheduled run)

- **Task:** Monday SEO-intelligence mission, then EXECUTION. Docs branch at start: `7f9beb1`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130, #132 and #136 are still open.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **GA4** (`raw-2026-12-28.json`, window 30 Nov–27 Dec): 93 human sessions, 21 WhatsApp clicks, 9 form starts. `generate_lead` 31 (0 new on 27 Dec). Direct 455 → 254 as the 29 Nov–1 Dec bot traffic left the window. Paid Search still absent.
- **Week-over-week movement** (`data/seo/2026-12-28.md`, `seo-report/2026-12-27` vs `2026-12-20`; window 27 Nov–24 Dec):
  - Totals: 28 clicks (36), 3,294 impressions (3,690), **position 15.9 (19.1)**. Keyword tracker 12/38 in the top 10; 11 ranked by the wrong page.
  - Up:
    - "event management companies in lahore" 12.5 → **5.7**.
    - "wedding event planner in lahore" 16.2 → **6.0**.
    - "event management lahore" 13.6 → 8.3.
    - "event planner in lahore" 12.1 → **8.8**.
    - "event planner lahore" 10.8 → **9.7** (119 impressions).
    - "event planners in lahore" 14.7 → 13.9.
    - "corporate event planner in lahore" 18.2 → 15.4.
    - "event organizer in lahore" 24.5 → 20.5.
  - Down: "best event planner in lahore" 16.0 → 16.5; "luxury event organizers" 25.5 → 29.2; "best cultural event planner" 41.5 → 64.5 (waits on O23).
- **New problem: rankings rose while clicks fell.**
  - `/` clicks went 28 → 23. The visible query split shows brand clicks 4 → 3 and non-brand 10 → 7; the rest is anonymised low-volume queries.
  - **CTR gaps on page 1:**
    - "event management companies in lahore": position 5.7, 43 impressions, **0 clicks**.
    - "event planner lahore": 9.7, 119 impressions, 0.8%.
    - "event management lahore": 8.3, 21 impressions, 0 clicks.
  - Every one is answered by `/` (the homepage title says "Event Planner in Lahore for Luxury Weddings"), not by `/services/event-management`.
  - Likely causes: the late-December lull, plus a title and snippet that doesn't match "event management companies". This is evidence for the B1 title/link decision after the 31 Dec reading, not an edit now.
- **Pages with falling clicks:** `/` 28 → 23, `/about` 2 → 1, `/blog/cheap-event-planners-in-lahore` 1 → 0, `/services/event-decoration` 1 → 0. Only `/` is meaningful.
- **Indexing:** only `/services/catering-services` ("Discovered – currently not indexed", day 25; O28).
- **Cannibalisation:** 8 queries (7 last week). The commercial pattern is unchanged: `/` outranks the service pages.
- **This week's priorities:**
  1. Thu 31 Dec 28-day reading → B1 decision. Candidates: the corporate-page title, and the event-management page's ownership of the "companies" queries, where `/` gets impressions but no clicks.
  2. O28 catering indexing (owner).
  3. B14 scan about 30 Dec.
  4. Fri 1 Jan Keyword Planner refresh.
- **Execution:** nothing `ready`. No website change.
- **Blockers:** O28, O25, O4, O23, O2, O7, O11, O26, O13; Google Ads ad groups paused; draft PRs #108, #120, #130, #132 and #136.
- **Next:** Tue 29 Dec competitors (re-check after the 27 Dec bot-check artefact).

## 2026-12-29 (Tue) — competitors (scheduled run)

- **Task:** Tuesday competitor mission, then EXECUTION. Docs branch at start: `d833d63`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130, #132 and #136 are still open.
- **Collectors:** seo, keywords, site-audit and analytics OK. **Competitors PARTIAL:** the collector found no sitemaps for Tulips, a2z or Peony, the second run in a row.
  - Diagnosed with one direct fetch each (no bypass attempted):
    - **Tulips: HTTP 429** (rate-limited).
    - **Peony:** the homepage serves a bot-check page ("One moment, please…") and `/sitemap_index.xml` returns 404.
    - **a2z:** the homepage serves a bot check, but `sitemap_index.xml` returns 200 directly.
  - a2z was diffed manually: 9 child sitemaps, **1,075 URLs vs 1,074 on 20 Dec**. One new portfolio post (a corporate "Glow & Grins" opening ceremony), no service pages, 0 removed.
  - HJ Planners: 1 URL, homepage title shortened to "HJ Planners". Black Tie: no sitemap (as before).
  - **Tulips and Peony: UNTESTED this week.** The 27 Dec "a2z 5 new / 1,567 removed" result is confirmed as an artefact.
  - Tool note: the competitor collector should fall back to `sitemap_index.xml` when the homepage is a bot-check page. Recorded for the owner and next session; not changed here, because the routine doesn't rebuild collectors.
- **Search Console** `seo-report/2026-12-28`: 26 clicks, 3,239 impressions, position 15.9. Keyword tracker 11/38 in the top 10; 11 ranked by the wrong page. Catering page still not indexed (O28).
- **GA4** (`raw-2026-12-29.json`): 91 human sessions, 19 WhatsApp clicks, 9 form starts. `generate_lead` 31 (0 new on 28 Dec). Paid Search still absent.
- **Gap Baraka can realistically win:** still catering, now with the AI-answer angle (Anayat leads "in-house catering" via Carats & Cake). No competitor has a priced catering page. Blocked on O28.
- **Execution:** nothing `ready` (B14 due 30 Dec with tomorrow's AEO run; the 28-day reading is 31 Dec). No website change.
- **Blockers:** competitor fetch (Tulips 429, Peony bot check); O28, O25, O4, O23, O2, O7, O11, O26, O13; Google Ads ad groups paused; draft PRs #108, #120, #130, #132 and #136.
- **Next:** Wed 30 Dec AEO + B14 scan 6.

## 2026-12-30 (Wed) — AEO + B14 scan 6 (scheduled run)

- **Task:** Wednesday AEO mission, then EXECUTION (B14 weekly scan). Docs branch at start: `b93afc8`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130, #132 and #136 are still open.
- **Collectors: OK** (seo, keywords, site-audit, analytics, aeo).
  - **Search Console** `seo-report/2026-12-29`: 26 clicks, 3,184 impressions, **position 15.7 (best so far)**. Keyword tracker 10/38 in the top 10; 11 ranked by the wrong page. Catering page still not indexed (O28).
  - **GA4** (`raw-2026-12-30.json`): 92 human sessions, 19 WhatsApp clicks, 9 form starts. `generate_lead` 31 (0 new on 29 Dec). Paid Search still absent.
- **AEO (measured):** `data/aeo/2026-12-30.md`. 126 real questions; 40 unanswered; **2 new**:
  - "what is nikkah ceremony in islam": a repeat of the 23 Dec religious-definition question; skipped for the same reason.
  - "best wedding venues" (Search Console): covered by `/blog/top-wedding-venues-lahore-2025`.
  - **0 actionable, so no `seo/aeo-2026-12-30` branch.**
- **Execution: B14 scan 6.**
  - Web search for unlinked `"Baraka Events" Lahore` mentions and for `"barakaevents.com"`.
  - **0 unlinked mentions** (allevents, OLX and Cvent noise; the domain search returns only unrelated "Baraka" businesses abroad).
  - **0 new prospects.** Backlog B14 updated; next scan around 6 Jan.
- **Blockers:** O28, O25, O4, O23, O2, O7, O11, O26, O13; Google Ads ad groups paused; competitor collector (T20); draft PRs #108, #120, #130, #132 and #136.
- **Next:** Thu 31 Dec GEO + the **28-day reading of release #106** (B1, B2, B3, B5, B7, B15) and the B1 decision.

## 2026-12-31 (Thu) — GEO + 28-day release reading + B1 step 1 (scheduled run)

- **Task:** Thursday GEO mission, the 28-day reading of release #106 (3 Dec), then EXECUTION (the B1 decision). Docs branch at start: `76f89c8`. Main unchanged (`3575fc5`).
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Search Console** `seo-report/2026-12-30` (window 30 Nov–27 Dec, all post-release): 27 clicks (32 a week ago), 3,127 impressions, **position 15.3 (best so far; baseline 19.2)**. Keyword tracker 10/38 in the top 10; 11 ranked by the wrong page.
  - **Indexing: 3 flagged.**
    - Catering page: "Discovered – not indexed" (O28).
    - **Walima guide: newly "Crawled – currently not indexed"** (indexed on 20–29 Dec; 0 impressions) → T21.
    - Venues article: an API 500 error, not a real problem.
  - **GA4** (`raw-2026-12-31.json`): **`generate_lead` 31 → 32, a new AI Assistant lead event on 30 Dec. Probable real lead events since 2 Dec: 12** (Organic Search 6, Direct 3, AI Assistant 3). 90 human sessions, 18 WhatsApp clicks, 9 form starts. Paid Search still absent.
  - AdvisorPPC reports the Google Ads API allowance exhausted for December (renews 1 Jan, in time for tomorrow's Keyword Planner refresh).
- **28-day reading of #106** (recorded per item in `ops/execution-backlog.md`):
  - **B2 ✅:** "event planner in lahore" **8.9** (12.4 at release); "event planner lahore" 9.5 (baseline 22.0).
  - **B5:** "event management company in lahore" 28.8 (baseline 49.2), ranked by `/`; the plural "companies" is at 5.3.
  - **B1:** wrong-page count 11/38 (12). The winners are still ranked by `/`.
  - **B3:** catering page not indexed (O28).
  - **B7:** not measurable.
  - **B15:** the brand query in AI still returns no Baraka page.
- **B1 decision → step 1, draft PR #146** (`seo/keywords-2026-12-31`, `df586d2`):
  - `/services/corporate-events` seoTitle changes from "Corporate Event Management Company in Lahore" to **"Corporate Event Planner in Lahore | Baraka Events"** (49 chars; a 62-char variant was rejected by the 60-char audit rule).
  - The existing homepage FAQ anchor changes to "Corporate event planner in Lahore".
  - Evidence: the corporate page ranks 64–93 while `/` answers the corporate-planner cluster at 15–20.
  - Checks: lint, build (56 routes), sitemap (54) and render (title, og:title, anchor) all OK. No tracking, WhatsApp, form or layout lines. Watching the PR.
- **GEO (measured):** `sprint-2/evidence/geo-2026-12-31-claude-citations.md`.
  - **Baraka in 0 of 5** (Q02, Q04, Q05, Q13, Q16); the brand query still finds no Baraka page.
  - Q13 (catering price per head) is built entirely from Shadiyana listings. Baraka's published menu range would fit, but the catering page isn't indexed.
  - New corporate names: Topline PR, Events360, ZHK Consulting. Outreach list unchanged.
- **Blockers:** O28 (+ the walima guide, T21), O25, O4, O23, O2, O7, O11, O26, O13; Google Ads ad groups paused; competitor collector (T20); draft PRs #108, #120, #130, #132, #136 and #146.
- **Next:** Fri 1 Jan LLMO + Keyword Planner refresh.

## 2027-01-01 (Fri) — LLMO tests + monthly Keyword Planner refresh (scheduled run)

- **Task:** Friday LLMO mission, the first-run-of-the-month Keyword Planner refresh, then EXECUTION. Docs branch at start: `15e9458`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130, #132, #136 and #146 are still open; #146 is all green.
- **Collectors: OK** (Keyword Planner, seo, keywords, site-audit, analytics).
  - **Keyword Planner** (`data/keywords/2027-01-01.json`; customer 9407463054, Pakistan, English):
    - **"event planner in lahore" 880 → 1,000/mo** (low bid PKR 25.80 – high 326.11).
    - "event management company in lahore" 140 → 170.
    - "best event planner in lahore" 110 → 140.
    - "wedding decorators in lahore" 40 → 50.
    - "catering services lahore" 1,000 (unchanged).
    - "corporate event planner lahore" and "mehndi decoration lahore" 0.
  - **Search Console** `seo-report/2026-12-31`:
    - **Position 15.0 (best so far; baseline 19.2).** 27 clicks, 3,061 impressions.
    - Keyword tracker 10/38 in the top 10; 11 ranked by the wrong page.
    - "event planner in lahore" **8.2**, "event planner lahore" 9.3, "event management companies in lahore" **3.2**.
    - Indexing: catering page (O28) and **walima guide still "Crawled – currently not indexed"** (second snapshot; T21).
  - **GA4** (`raw-2027-01-01.json`, window 4–31 Dec):
    - `generate_lead` 32 → 23 and Direct WhatsApp 12 → 8 because the 1–3 Dec release/test days left the window. Those Direct events were never counted as real leads.
    - 0 new lead events on 31 Dec. Organic Search sessions 61 → 65. Paid Search still absent.
    - Probable real lead events since 2 Dec stay at 12.
- **LLMO (measured):** `sprint-2/evidence/ai-2027-01-01-claude-web-search.md`; tracker +21 rows.
  - **Claude: Baraka in 0 of 20** (seven runs since 24 Nov, all 0).
  - **ChatGPT: UNTESTED** ("Just a moment…" Cloudflare page, one attempt, not bypassed). The test script was rebuilt because the old scratchpad was cleared; it behaves the same way.
  - Anayat still leads Q20 and appears in 5 answers via Carats & Cake.
- **Execution:** nothing `ready` (B14 around 6 Jan; B1 step 1 is in draft PR #146). No website change.
- **Blockers:** O28 (+ walima guide T21), O25, O4, O23, O2, O7, O11, O26, O13; Google Ads ad groups paused; competitor collector (T20); draft PRs #108, #120, #130, #132, #136 and #146.
- **Next:** Sat 2 Jan content.

## 2027-01-02 (Sat) — content (measurement-only) (scheduled run)

- **Task:** Saturday content mission, then EXECUTION. Docs branch at start: `fbe5702`. Main unchanged (`3575fc5`). Draft PRs #108, #120, #130, #132, #136 and #146 are still open.
- **Collectors: OK** (seo, keywords, site-audit, analytics).
  - **Search Console** `seo-report/2027-01-01`:
    - **Position 14.8 (best so far; baseline 19.2).** 29 clicks (27), 2,950 impressions. 4 cannibalised queries (6).
    - Keyword tracker 11/38 in the top 10; 11 ranked by the wrong page.
    - "event planner in lahore" **7.8**, "event management lahore" 4.1, "event management company in lahore" **9.8** (it was 28.8 on 31 Dec).
    - No CTR gaps this week.
    - Indexing: catering page (O28) and walima guide (T21, third snapshot).
  - **GA4** (`raw-2027-01-02.json`):
    - **`generate_lead` 23 → 25: 2 new Organic Search lead events on 1 Jan**, each with a WhatsApp click (Organic Search wa.me 5 → 7).
    - The first `contact_click` in the window (1, Organic Search).
    - **Probable real lead events since 2 Dec: 14** (Organic Search 8, Direct 3, AI Assistant 3).
    - Organic Search sessions 65 → 67; Organic Social 10 → 16. Paid Search still absent.
- **Content decision: measurement-only, no `seo/content-2027-01-02` branch.** Candidates checked (`pageQueries`, seo-report/2027-01-01):
  - "event organizer in lahore" (39 impressions) is answered by `/` and rising without help: 21.4 (13 Dec) → 20.2 → 16.7 → 16.1. The event-management page already has an organizer/planner/company FAQ. Editing the homepage while B1 step 1 (#146) is pending would blur both readings.
  - "best event planner in lahore" (140/mo; `/` 16.8) slipped from the 12.6 baseline. `/blog/best-event-planner-lahore-baraka-events` is indexed but gets **0 impressions for any query**. Its angle ("Why Baraka Events Is the Best…") is a superlative claim that would need review evidence (O2), so it isn't edited without the owner.
  - `/index.html` shows up as a separate URL (14 queries, 29 impressions), but it already 301s to `/`; Google will merge it. No fix needed.
  - The walima guide (T21) never had impressions, so re-indexing it is low value; it stays an owner request-indexing item.
- **Execution:** nothing `ready` (B14 around 6 Jan; B1 step 1 in #146). No website change.
- **Blockers:** O28 (+ T21), O25, O4, O23, O2, O7, O11, O26, O13; Google Ads ad groups paused; T20; draft PRs #108, #120, #130, #132, #136 and #146.
- **Next:** Sun 3 Jan weekly report.
