# Production deployment checklist: SEO release #106

**Status: DEPLOYED 3 Dec 2026.**
- **Method:** owner chose B; #106 merged as `0648f2f`.
- **Deployment:** production deployment 8252248777, success at 09:48 UTC.
- **Live verification:** SEO 27/27 (`evidence/release-review-2026-12-02/live-seo.txt`); leads and buttons 24/24 (`live-leads.txt`).
- **Open:**
  - Formspree delivery: the new build still has no endpoint (owner's Vercel variable).
  - Indexing requests (owner).

- **Release:** `release/seo-2026-12-02` @ `3430750`. It is `main` @ `61aea24` plus #90 → #93 → #96 → #99 → #100 → #105, with merge commits.
- **Technical approval:** final independent review, 3 Dec (`ops/release-review-2026-12-02.md`).
- **Rollback point:** current production `61aea24` (Vercel deployment 8192451139).

## 0. Before merging
- [ ] Owner authorisation received, and merge method chosen: **A**, six PRs in order with merge commits (six production deploys); or **B**, #106 once (one deploy of exactly the tested tree).
- [ ] `main` is still `61aea24` and the PR heads are unchanged (otherwise re-run the release checks).
- [ ] `VITE_FORMSPREE_ENDPOINT` is set for **Production** in Vercel (owner confirms the value starts with `https://formspree.io/f/`).

## 1. Production deployment
- [ ] Each merge returns `merged: true`; record the merge commit hashes.
- [ ] The GitHub deployment for the final `main` commit reaches `success` (environment Production).
- [ ] The live site serves the new bundle. The homepage `<title>` is "Event Planner in Lahore for Luxury Weddings | Baraka Events".
- [ ] No JavaScript errors on `/`, `/services/wedding-planning`, `/services/event-management`, `/services/catering-services`, `/contact`, `/blog` and one blog post (mobile and desktop).
- [ ] Desktop and mobile layout unchanged: logo, navbar, WhatsApp and call buttons (PRs #103 and #104 are not included).

## 2. Formspree contact-form delivery (real test)
- [ ] The live JS bundle contains a `formspree.io/f/` endpoint, and the console no longer shows "VITE_FORMSPREE_ENDPOINT is not set".
- [ ] Submit **one** clearly labelled test enquiry on `/contact` ("Website test — please ignore", test@example.com). Expect a 2xx response and the "Request received" state.
- [ ] **Owner confirms** the test arrived in the Formspree inbox / email. This is the only proof of delivery.
- [ ] If it fails: report the HTTP status and the console message. No code change; this is a Vercel setting.

## 3. Google lead tracking (live, with Google hits captured and blocked so no fake leads are recorded)
- [ ] WhatsApp tap → exactly one `generate_lead` (method=whatsapp, link_section, page path).
- [ ] Call tap → exactly one `generate_lead` (method=phone).
- [ ] Email link → `generate_lead` (method=email).
- [ ] Page view or scroll → 0 leads.
- [ ] Google Ads WhatsApp conversion `AW-669423654/zjY6CMLNpMwZEKawmr8C` fires once per tap.
- [ ] The test form submission above sends exactly one `generate_lead` (method=contact_form). That real hit is expected once and is noted in the lead log as a test.

## 4. SEO metadata and structured data (live)
- [ ] Titles, descriptions and H1s match the release diff: 4 titles, 4 descriptions, 9 service H1s. Canonical, robots and og:url are unchanged on every page.
- [ ] Exactly one LocalBusiness per page, with alternateName, 11-item OfferCatalog and areaServed including Valencia and Lake City.
- [ ] FAQPage on 12 blog posts, the catering page and event-management (with the "price list" and "contact number" FAQs).
- [ ] The catering page shows Rs. 2,200–6,700 per person (owner-confirmed O10) and has Service and FAQPage markup.
- [ ] `https://www.barakaevents.com/llms.txt` returns 200 text/plain, 0 prices.
- [ ] Rich Results Test (owner, in a browser) on `/`, `/services/catering-services` and one blog post: no errors.

## 5. Sitemap and redirects
- [ ] `https://www.barakaevents.com/sitemap.xml` returns 200 with 54 URLs, including `/services/catering-services`.
- [ ] `/index.html` → 301 → `/` (one hop).
- [ ] `/blog/top-wedding-decoration-trends-in-lahore-for-2026` → 301 → `/blog/viral-pakistani-wedding-trends-2026` (one hop).
- [ ] Every sitemap URL returns 200 directly (site audit, no redirect chains).

## 6. Google indexing requests (owner, in Search Console; 2 minutes)
- [ ] Sitemaps → resubmit `https://www.barakaevents.com/sitemap.xml`.
- [ ] URL Inspection → **Request indexing**, in order: `/`, `/services/catering-services` (new), `/services/event-management`, `/services/wedding-planning`, `/services/corporate-events`.
- [ ] Record the request date. This is the start date for the 14- and 28-day measurement.

## 7. Measurement (automatic, daily routine)
- **38-keyword tracker:** baseline 3 Dec (3/38 in the top 10; 12 ranked by the wrong page). Compare at +14 and +28 days after deploy.
- **Watch:**
  - "event planner in lahore" (baseline 12.4);
  - "event planner lahore" (16.9);
  - "best event planner in lahore" (11.9);
  - "event management companies in lahore" (26.3);
  - "catering services lahore" (not visible).
- **Leads:** `generate_lead` by method and placement, from the release date (lead baseline started 2 Dec).
- **No new SEO implementation PRs** until the release impact is measured (owner instruction, 3 Dec).

## Rollback
If anything in sections 1–5 fails and can't be fixed safely, revert the merge(s) on `main`. This restores `61aea24` and redeploys it. Then report exactly what failed.
