# Release review: SEO chain #90 → #93 → #96 → #99 → #100 → #105 (2 Dec 2026)

Method:
- Built current `main` (`61aea24`) and main plus the whole chain (#105 head `5c50785` merged with main) separately, each from a clean server.
- Compared the metadata of every prerendered page (`evidence/release-review-2026-12-02/metadiff.txt`).
- Ran the 35-check lead, contact and mobile-button suite on the combined build (`cta-tests.txt`).

| PR | Branch | Preview | What it changes |
|---|---|---|---|
| #90 | `seo/content-2026-11-26` | [preview](https://baraka-events-git-seo-content-20-24f7bc-soltects-5111s-projects.vercel.app) | Sprint 1 (cost guide refresh, wedding page relevance, consistent booking answers, 1 old-URL 301) + AEO pass on 8 service pages (keyword H1s, answer-first intros, FAQs) + new **/services/catering-services** page |
| #93 | `seo/content-2026-11-28` | [preview](https://baraka-events-git-seo-content-20-d39e93-soltects-5111s-projects.vercel.app) | Venues article: answer-first intro + capacity FAQ |
| #96 | `seo/content-2026-11-30` | [preview](https://baraka-events-git-seo-content-20-13e464-soltects-5111s-projects.vercel.app) | Homepage title → "Event Planner in Lahore for Luxury Weddings \| Baraka Events"; descriptive About anchors; catering/birthday blog links; 2 venue title lengths; seminar + party-planner FAQs; `/index.html` 301 → `/` |
| #99 | `seo/content-2026-12-01` | [preview](https://baraka-events-git-seo-content-20-fe2d09-soltects-5111s-projects.vercel.app) | 4 in-content blog links to wedding-planning / event-management |
| #100 | `seo/aeo-2026-12-01` | [preview](https://baraka-events-git-seo-aeo-2026-12-01-soltects-5111s-projects.vercel.app) | FAQPage schema on 12 blog posts (from visible FAQs); event-management "price list" + "contact number" FAQs |
| #105 | `seo/entity-llmo-2026-12-02` | [preview](https://baraka-events-git-seo-entity-llm-7c2b29-soltects-5111s-projects.vercel.app) | Entity markup (alternateName, services catalog, Valencia + Lake City), `/llms.txt` |

## Verified on the combined build
- Lint ✅; build ✅ (56 routes; +1 = the catering page); sitemap ✅ (54 URLs).
- **Unchanged on every page:** canonical, robots and og:url. No page removed, and no JSON-LD is invalid.
- **Changed, as intended:**
  - titles on 4 pages: home, cost guide, 2 venues;
  - descriptions on 4 pages;
  - H1s on 9 service pages;
  - schema on 13 pages: FAQPage on blog posts, plus the catering and event-management FAQs.
- **Lead tracking, contact form and mobile buttons:** 35/35 checks pass. One `generate_lead` per WhatsApp, phone or form; none for scroll or page views. The Google Ads WhatsApp conversion fires once. The form counts a lead only on a 2xx response.
- **No changes to** Contact, leadTracking, WhatsAppButton, Navbar, Footer or main.tsx. In `index.html`, only the title tags change; the analytics scripts are untouched.
- **Redirects:** +2 (`/index.html` → `/`, an old blog slug → its live post). Both destinations are in the sitemap, there are no chains, and no sitemap URL is redirected.

## Risks and how to merge
1. **Stacked PRs.** Each targets the previous branch. Merge them in order with "Create a merge commit". Squash merging would make every later PR conflict with its rewritten base. After #90 merges, retarget #93 to `main`, and so on.
2. **Catering page (#90)** shows the menu range Rs. 2,200–6,700 per person. It comes from the same `foodMenu` data the live homepage food menu already shows, but O10 (reconfirm prices) is still open.
3. **Homepage title (#96):** the brand stays in the title, so a short-term wobble for "baraka events" (position 3.0) is possible but unlikely.
4. **`/index.html` 301:** standard for Vercel (redirects only match the request path). Check `curl -I https://www.barakaevents.com/index.html` after deploy.
5. **Independent of the chain:** the contact form will not deliver enquiries until production is redeployed with the Formspree variable (O25).

## Release candidate (prepared 2 Dec, awaiting owner deployment approval)
- **Branch:** `release/seo-2026-12-02` @ `3430750` = `main` @ `61aea24` (contains #97 `ad80363` and #101 `61aea24`) plus six merge commits:
  - #90 `5e773e3`
  - #93 `710dd36`
  - #96 `5beac04`
  - #99 `af3be23`
  - #100 `55b0d9c`
  - #105 `3430750`
- **Draft PR #106** (do not merge), used for the preview: https://baraka-events-git-release-seo-20-da743b-soltects-5111s-projects.vercel.app. Vercel deployment 8233663119 (Preview, success, built from `3430750`).
- **Checks after every merge:** lint ✅, build ✅ (56 routes), sitemap ✅ (54 URLs) (`release-steps.txt`).
- **Final build:**
  - Metadata diff vs `main`: canonical, robots and og:url unchanged; +1 page (`/services/catering-services`).
  - Lead and form suite 35/35 (`cta-release.txt`).
  - Each PR head included once (11 unique commits). Tree identical to the combined build reviewed earlier.
- **Production is unchanged:** `61aea24`, deployed 1 Dec 10:11 UTC.
- **Live contact form:** cannot be delivery-tested yet. Production still has no Formspree endpoint in its build ("VITE_FORMSPREE_ENDPOINT is not set"). Deploying this release rebuilds production with the current Vercel variables; a real labelled test submission follows, for the owner to confirm in Formspree.

## Final independent review (3 Dec 2026)
Run on a fresh checkout of `origin/release/seo-2026-12-02` @ `3430750`.
- **Nothing moved:** `main` and production are still `61aea24`. All 6 PR heads are unchanged from review and included. #106 status ✅; preview deployment 8233663119 success.
- **Scope:**
  - 21 files.
  - No contact, leadTracking, WhatsApp, Navbar, Footer, main.tsx or App.tsx changes.
  - 0 diff lines touching wa.me, tel:, mailto:, Formspree, gtag, generate_lead or conversion code.
  - `index.html` changes only the title, og:title and twitter:title.
  - `vercel.json` is valid.
- **Checks:**
  - lint ✅; clean build ✅ (56 routes); the regenerated sitemap and llms.txt are byte-identical to the committed ones; sitemap ✅ (54 URLs).
  - Metadata diff vs `main` is identical to the earlier check (canonical, robots and og:url unchanged).
  - 35/35 lead, form and button checks pass (`cta-final.txt`).
  - 56/56 pages have exactly one LocalBusiness. FAQPage is on 12 posts. The catering page has Service and FAQPage markup and shows Rs. 2,200–6,700. `llms.txt` has 0 prices.
- **Verdict:** technically approved, ready for production deployment, pending explicit owner authorisation.
