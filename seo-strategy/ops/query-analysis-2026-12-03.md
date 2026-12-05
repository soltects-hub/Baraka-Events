# Search Console query analysis: 7 click-earning queries (3 Dec 2026)

**Source:** Search Console, via the growth engine's daily snapshots.
- **Current window**, 3–30 Nov 2026: `seo-report/2026-12-03`.
- **Previous window**, 6 Oct–2 Nov 2026: `seo-report/2026-11-05`, whose window is exactly the previous 28 days.
- **Trend:** from 9 snapshots, 20 Oct to 3 Dec.
- **Direct API:** the AdvisorPPC connector returned 403 (no permission on `sc-domain:barakaevents.com`), so the snapshots are the source.

## The 7 queries (all clicks land on the homepage `/`)
| Query | Clicks (cur / prev) | Impressions (cur / prev) | CTR (cur) | Position (cur / prev) | Landing page for clicks | Other pages Google shows |
|---|---|---|---|---|---|---|
| event planner in lahore | 2 / 1 | 71 / 42 | 2.8% | **12.4 / 6.8** ↓ | `/` | /venues (1 impr) |
| best event planner in lahore | 1 / 1 | 66 / 56 | 1.5% | 11.9 / 13.6 ↑ | `/` | — |
| event management companies in lahore | 1 / 1 | 48 / 22 | 2.1% | **26.3 / 12.8** ↓ | `/` (pos 15.5) | /services/event-management (9 impr, pos 55.7), /experiences, /services |
| event management company lahore | 1 / 0 | 18 / 5 | 5.6% | 19.2 / 38.2 ↑ | `/` (pos 17.4) | /services/event-management (pos 49.5) |
| event organizers near me | 1 / — | 1 / — | 100% | 8.0 / — | `/` | — |
| event planner lahore | 1 / 0 | 91 / 120 | 1.1% | 16.9 / 15.9 | `/` | /venues |
| lahore event planner | 1 / 0 | 4 / 3 | 25% | 4.0 / 15.0 ↑ | `/` | — |

- **Site:** clicks 39 → 33; impressions 2,165 → 3,989.
- **Homepage average position:** 8.6 → 14.2.

## Findings
1. **Cannibalisation, confirmed.** Every click goes to `/`. For "event management company/companies" Google ranks the homepage at 15–17 and `/services/event-management` at 45–85. The service page isn't competitive for these head terms.
2. **A step drop happened between 7 and 12 Nov**, measured on rolling windows:
   - Homepage average position: 8.7 (window ending 7 Nov) → 12.6 (window ending 12 Nov).
   - "event planner in lahore": 8.0 → 11.3. It had been 6.1–8.0 since October.

   The only homepage change near that date (`9779577`, deployed 2 Nov) added missing word spaces to headings and shortened one walima title, which is not a plausible cause. **The cause is not established from this data.** Possibilities, unconfirmed: competitor movement, a Google ranking update, the averages diluted by new lower-position impressions.
3. **Page 2 with demand:** "event planner lahore" (91 impressions, 16.9), "event planner in lahore" (71, 12.4), "best event planner in lahore" (66, 11.9) and "event management companies in lahore" (48, 26.3). Page 2 gets almost no clicks, so CTR work won't help until these reach page 1.
4. **On page 1 with 0 clicks:**
   - "best event planners in lahore" (29 impressions, position 7.1);
   - "event planner lahore reviews" (10, position 6.8);
   - "book event planning company in lahore" (25, position 9.8).

   The snippet and reviews matter here.
5. **Vocabulary gap.** The homepage never says "event organizer/organiser", yet "event organizer in lahore" has 26 impressions at position 27, plus a cluster of organizer variants at positions 16–28.

## Prioritised plan (no website change made)
1. **Deploy release #106** (approval pending). It targets these queries directly:
   - homepage title leading with "Event Planner in Lahore" (#96);
   - descriptive internal anchors (#96, #99);
   - event-management H1 "Event Management Company in Lahore" and FAQs (#90, #100).

   After deploy, request indexing for `/` and `/services/event-management`. Measure at +14 and +28 days.
2. **Remap intent to match Google's preference.** Make the homepage the primary page for the head terms ("event planner / event management company in Lahore"). Point `/services/event-management` at the service-level long tail: day-of coordination, management-only, price list. This is a tracker and strategy change, already applied for the 3 new queries.
3. **Homepage relevance, after #106 is measured.** Add "event organiser" and "event management company" naturally in one existing paragraph, and an FAQ answering "How do I choose an event planner in Lahore?". This is a small PR, needing approval.
4. **Snippet and reviews, for the page-1/0-click queries.** A meta description with a concrete offer (free consultation, WhatsApp) and a link to genuine reviews. Google review volume (O2, review link needed) feeds "reviews" queries and the local pack ("near me").
5. **Authority for the page-2 head terms.** Directory listings (O7) and outreach (O8). These need the owner.

**Tracker:** the 3 untracked queries were added ("event management company lahore", "event organizers near me", "lahore event planner"), so the tracker now covers 37 keywords.

## Reconciliation with the owner's Search Console screenshot ("Queries leading to your site", 3 Dec)
- **Every click count and change matches** the snapshot data above:

  | Query | Clicks |
  |---|---|
  | baraka events | 3 |
  | event planner in lahore | 2 (↑100% from 1) |
  | best event planner in lahore | 1 |
  | event management companies in lahore | 1 |
  | event management company lahore | 1 (previously 0) |
  | event organizers near me | 1 (previously 0) |
  | event planner lahore | 1 (previously 0) |
  | lahore event planner | 1 (previously 0) |

- **Also in the screenshot: "event management companies"** (no "Lahore"): 1 click (previously 0).
  - Current: 4 impressions, position 24.5. The homepage ranks 1.5; the event-management page ranks 47.5.
  - Previous: 8 impressions, position 1.5, 0 clicks.
  - Added to the tracker (now 38 keywords).
- **Brand "baraka events":** 3 clicks, 32 impressions, position 2.8 (previous 4 clicks, position 2.7). One brand click landed on `/services/event-management`.
