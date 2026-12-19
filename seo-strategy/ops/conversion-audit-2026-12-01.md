# Mobile conversion audit — 1 Dec 2026

Method: Playwright with iPhone 13 emulation on the production build (branch `seo/aeo-2026-12-01`). Pages checked: `/`, `/services/wedding-planning`, `/services/event-management`, `/services/corporate-events`, `/services/catering-services`, `/contact` and `/blog/event-planning-cost-lahore`. For each page, the audit recorded every link or button visible in the first screen (390×664) and at mid-scroll. Nothing on the site was changed.

## Findings (measured)

| # | Finding | Evidence | Effect |
|---|---|---|---|
| C1 | WhatsApp needs **two taps** on every page: the floating button opens a panel, then "WhatsApp Us" opens WhatsApp | `WhatsAppButton.tsx`: the button toggles `open`; the `wa.me` link is inside the panel | Each extra step loses some visitors. The Google Ads conversion fires only on the second tap |
| C2 | The floating button appears **2.6 s after load** | `transition={{ delay: 2.6 }}` | On a slow phone, the first screen has no contact action for the first few seconds |
| C3 | **No tap-to-call** in the first screen of any money page, and none that stays on screen | First-screen actions on service pages: logo, menu, "All services", the WhatsApp button. Phone links exist only lower on the page and in the footer | People searching "event planner in lahore contact number" (event-management queries) have to scroll to find the number |
| C4 | Lead events are not measured in GA4 | GA4 records WhatsApp as outbound clicks only; calls are not recorded | Any CTA change can't be judged until PR #97 is live |

Already good: every money page has WhatsApp and phone links (2 + 2) further down, and a contact form exists.

## Proposal (needs owner approval: it touches the WhatsApp component and how the site looks)

Order matters. Measure first, then change one thing at a time.

1. **Approve PR #97** (GA4 `generate_lead` for WhatsApp, phone, email and form). Collect a 2-week baseline of leads per 100 mobile sessions on the money pages.
2. **C1:** on phones only, the floating button opens WhatsApp directly with one tap. Desktop keeps the panel. Same button and same look; only the tap behaviour changes. Both the Google Ads conversion and the GA4 lead keep firing.
3. **C3:** add a small "Call" icon next to the floating WhatsApp button on phones, using the same `tel:+923139999039` link already published on the site. This is a visual addition, so a screenshot will be shown before release.
4. **C2:** shorten the delay from 2.6 s to about 1 s on phones.
5. After each release, compare the next 2 weeks with the baseline. Keep a change only if leads per 100 sessions do not fall.

Expected impact: not estimated. There is no lead baseline to estimate from (C4). The point of step 1 is to make the result measurable.
