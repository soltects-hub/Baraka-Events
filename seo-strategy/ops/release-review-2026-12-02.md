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
