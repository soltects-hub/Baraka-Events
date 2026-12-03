# The 2027 Celebration Edit: seasonal campaign

Status: **built, awaiting owner approval. Not published.** A production build shows none of it until `ownerApproved` is `true`.

## What it adds

| Piece | Where | Loaded |
|---|---|---|
| Announcement bar above the navbar | `AnnouncementBar.tsx`, `campaign-bar.css` | Main bundle (it is in the prerendered HTML, so it causes no layout shift) |
| Festive layer: fairy lights, a tree of light, balloons, gold dust | `SeasonalLayer.tsx`, `decor.tsx`, `decor.css` | Lazy chunk, mounted 3 s after page load when the browser is idle |
| Campaign page `/celebration-edit-2027` | `src/pages/CelebrationEditPage.tsx` | Lazy route. Prerendered only when the campaign may show; `noindex`; not in the sitemap |

The only edits outside this folder:

- `App.tsx`: mounts the bar, the layer and the route.
- `Navbar.tsx`: one `translate` style, so the navbar sits below the bar until the visitor scrolls.
- `index.html`: a 1-line pre-paint script so a dismissed bar never flashes.
- `vite.config.ts`: exposes `VERCEL_ENV`.
- `vercel.json`: one rewrite.
- `scripts/prerender.ts`: the campaign route.

## Switching it on and off

All of the following live in `config.ts` unless noted.

| Want | Do |
|---|---|
| Publish after approval | Edit the offers, terms and dates to the approved wording, set `ownerApproved: true`, merge, deploy |
| Remove everything | Set `enabled: false` and redeploy. Or, without a code change, set the Vercel variable `VITE_CAMPAIGN_2027=off` and redeploy |
| Remove with no deploy at all | Nothing: after `endsAt` (1 Feb 2027, 00:00 PKT) every browser hides the bar, layer and page by itself |
| Look at a page without the campaign | Add `?campaign=off` to the URL |

The safety gate is `campaignAllowed()`. The campaign shows only when all of these hold:

- it is enabled;
- it is not switched off;
- `endsAt` has not passed;
- it is owner-approved **or** this is not a production deployment.

## Owner approval checklist

Everything marked `proposed` in `config.ts` needs a yes, a change or a no:

1. Priority Booking: what can be prioritised, what counts as "confirmed", and the capacity.
2. Signature Experience: whether the 3D stage concept is free under the campaign, who qualifies, and how many revisions.
3. Celebration Bonus: what the upgrade is, its cap, and the minimum number of functions.
4. Eligible event types (8 services listed).
5. Terms (4 lines).
6. Booking deadline: 31 January 2027 (proposed).
7. Bar copy and page copy.

## Tracking

- Campaign WhatsApp and call links use the existing lead tracking: GA4 `generate_lead`, with `link_section` set to `campaign_hero` or `campaign_final`.
- The bar's CTA and dismiss button are not leads.
- Campaign WhatsApp links also send the existing Google Ads WhatsApp conversion (same label, owner-approved 3 Dec 2026), sharing one 2 s dedupe with the floating button (`src/lib/adsConversion.ts`). No new GA4 events were added.
