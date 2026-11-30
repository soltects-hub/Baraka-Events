/**
 * GA4 lead events (prepared 2026-11-30, needs owner approval before release).
 *
 * Why: in GA4 property 544826662, WhatsApp clicks only appear as generic
 * enhanced-measurement outbound clicks, phone calls are not measured at all, and a
 * successful contact form only fires the Google Ads conversion. That makes "which
 * page produces leads" unanswerable.
 *
 * What: one delegated click listener sends a single GA4 recommended event,
 * `generate_lead`, with `method` = whatsapp | phone | email and the page path and
 * the link's on-page section. It does not touch the WhatsApp button, the contact
 * form or any existing Ads conversion, and it sends nothing if gtag is absent.
 * The contact form's successful submission sends the same event with
 * method = contact_form (one line in Contact.tsx).
 *
 * After release, mark `generate_lead` as a key event in GA4 (owner action).
 */
type LeadMethod = 'whatsapp' | 'phone' | 'email' | 'contact_form';

export function trackLead(method: LeadMethod, extra: Record<string, string> = {}) {
  const params = { method, page_path: window.location.pathname, ...extra };
  // index.html loads gtag on the first interaction, so the click that triggers the load
  // can arrive before window.gtag exists, and a queued event would land before gtag's
  // 'config' and have no destination. Wait for gtag (up to 5 s), then send.
  let tries = 0;
  const send = () => {
    if (window.gtag) {
      window.gtag('event', 'generate_lead', params);
    } else if (tries++ < 20) {
      window.setTimeout(send, 250);
    }
  };
  send();
}

function methodFor(href: string): LeadMethod | null {
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(href) || /^whatsapp:/i.test(href)) return 'whatsapp';
  if (/^tel:/i.test(href)) return 'phone';
  if (/^mailto:/i.test(href)) return 'email';
  return null;
}

let installed = false;

export function installLeadTracking() {
  if (installed || typeof document === 'undefined') return;
  installed = true;
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const method = methodFor(a.getAttribute('href') || '');
      if (!method) return;
      const section = a.closest('section[id], header, footer, nav')?.getAttribute('id') || a.closest('header, footer, nav')?.tagName.toLowerCase() || 'page';
      trackLead(method, { link_section: section });
    },
    { capture: true, passive: true },
  );
}
