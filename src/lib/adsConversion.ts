import { whenGtag } from './leadTracking';

/**
 * Google Ads WhatsApp conversion (label unchanged since PR #101). Used by the floating
 * WhatsApp button and, approved by the owner on 3 Dec 2026, the campaign page's
 * WhatsApp links. The send waits for gtag, because on phones the tap that opens
 * WhatsApp can be the visitor's first interaction, which is what makes index.html load
 * the tags. wa.me opens in a new tab or the app, so the page stays alive long enough.
 * One shared 2 s dedupe across every caller, matching the GA4 lead dedupe: a double tap
 * counts once.
 */
let lastAdsConversion = 0;
export function sendWhatsAppAdsConversion() {
  const now = Date.now();
  if (now - lastAdsConversion < 2000) return;
  lastAdsConversion = now;
  whenGtag((gtag) =>
    gtag('event', 'conversion', {
      send_to: 'AW-669423654/zjY6CMLNpMwZEKawmr8C',
      value: 1.0,
      currency: 'PKR',
      transaction_id: '',
    }),
  );
}
