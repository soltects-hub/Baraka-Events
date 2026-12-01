# Lead tracking: how each event is measured

Status: implemented in branch `tracking/ga4-lead-events-2026-11-30` (PR #97), approved by the owner on 1 Dec 2026 (O18). It is not live until PR #97 is merged and deployed.

## The event

One GA4 recommended event, **`generate_lead`**, sent to the site's GA4 tag `G-3RRJPL2424` (property 544826662) through the existing `window.gtag`. Code: `src/lib/leadTracking.ts`.

| Lead | Exactly when it is sent | `method` | Other parameters |
|---|---|---|---|
| WhatsApp | A click or tap on any link to `wa.me`, `api.whatsapp.com` or `chat.whatsapp.com`, on any page. On phones this includes the floating WhatsApp button (one tap). On desktop it is the "WhatsApp Us" link inside the chat panel. Opening the panel is **not** a lead | `whatsapp` | `page_path`, `link_section` |
| Phone call | A click or tap on any `tel:` link (the floating call button on phones, the footer, contact sections and service pages) | `phone` | `page_path`, `link_section` |
| Email | A click or tap on any `mailto:` link | `email` | `page_path`, `link_section` |
| Contact form | **Only** after Formspree accepts the submission (HTTP 2xx), in the same place the existing Google Ads form conversion fires. Validation errors, network errors and non-2xx responses send nothing | `contact_form` | `page_path` |

`link_section` says where the click came from: `floating_mobile` for the phone buttons, otherwise the `id` of the page section, else `header`/`footer`/`nav`, else `page`.

## What is not a lead
Page views, scrolls, clicks on any non-contact link, opening the desktop chat panel, and failed form submissions. The code adds no `page_view` and no other events.

## Duplicates
- The same method and destination within 2 seconds counts once. This covers double taps and a double form submit; a test confirmed a double tap sends one event.
- The click listener is installed once per page load, so React re-renders can't add a second listener.
- The Google Ads WhatsApp conversion (`AW-669423654/zjY6CMLNpMwZEKawmr8C`, label unchanged) has the same 2-second guard.
- GA4's built-in "outbound click" for wa.me links is a separate, automatic GA4 event. It still exists and is not a lead.

## When the tags aren't loaded yet
`index.html` loads the tags on the visitor's first interaction (or after 10 s). If a tap on WhatsApp or Call is that first interaction, the event waits up to 5 s for gtag and then sends. A test simulated a slow load: gtag arrived 600 ms after the tap, and both the GA4 lead and the Ads conversion were still sent once. If gtag never loads (blocked by the browser), nothing is sent and nothing breaks.

## Consent
The site has no consent banner and no Consent Mode settings today. This code sends only through the existing `gtag`, so it follows exactly the same rules as the tags already on the site. It sets no cookies and stores nothing. If a consent banner is added later, these events follow it automatically, as long as the banner controls `gtag` (Consent Mode).

## Verification (1 Dec 2026, local production build, Playwright)
35/35 checks passed: `evidence/mobile-cta-2026-12-01/test-results.txt` (script `test-mobile-cta.cjs` in the same folder). Network calls to Google were blocked; the events were read from `dataLayer`, which is exactly what gtag sends.

## Owner steps after release
1. GA4 → Admin → Events: mark `generate_lead` as a **key event**.
2. GA4 → Admin → Custom definitions: add event-scoped dimensions `method` and `link_section`, so reports can split leads by channel and placement.
3. Check the live events in GA4 DebugView (one tap on each button), then compare leads per 100 mobile sessions after 2 weeks.
