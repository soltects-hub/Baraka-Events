/**
 * GA4 lead events. Approved by the owner on 1 Dec 2026 (O18).
 *
 * Why: in GA4 property 544826662, WhatsApp clicks only appear as generic
 * enhanced-measurement outbound clicks, phone calls are not measured at all, and a
 * successful contact form only fires the Google Ads conversion. That makes "which
 * page produces leads" unanswerable.
 *
 * What is measured (one GA4 recommended event, `generate_lead`):
 *  - method=whatsapp      a click/tap on any link to wa.me / api.whatsapp.com / chat.whatsapp.com
 *  - method=phone         a click/tap on any `tel:` link
 *  - method=email         a click/tap on any `mailto:` link
 *  - method=contact_form  the contact form's successful submission (Formspree answered 2xx),
 *                         sent from Contact.tsx. A failed or invalid submission sends nothing.
 * Parameters: `method`, `page_path`, `link_section` (the `data-lead-placement` attribute
 * if the link has one, else the id of the nearest `<section id>`, else header/footer/nav,
 * else "page").
 *
 * What is NOT a lead: page views, scrolls, opening the desktop WhatsApp panel (a
 * button, not a link), and any click on a non-contact link.
 *
 * Duplicates: the same method + destination within 2 s counts once (double taps, a
 * double form submit). One delegated listener is installed once per page load, so
 * React re-renders cannot attach a second one.
 *
 * Consent: the site has no consent banner or Consent Mode configuration today. This
 * module sends only through `window.gtag`, which index.html defines when it loads the
 * tags, so it follows whatever the existing tag set-up allows and sends nothing if
 * gtag never loads. It sets no cookies and stores nothing itself.
 *
 * After release, mark `generate_lead` as a key event in GA4 (owner action).
 */
type LeadMethod = 'whatsapp' | 'phone' | 'email' | 'contact_form';

type Gtag = (...args: unknown[]) => void;

/**
 * Run `fn` with gtag as soon as it exists. index.html loads gtag on the visitor's first
 * interaction (or a 10 s fallback), so the tap that triggers the load can arrive before
 * window.gtag exists; an event queued before gtag's 'config' would have no destination.
 * Waits up to 5 s, then gives up silently (nothing is sent, nothing breaks).
 */
export function whenGtag(fn: (gtag: Gtag) => void) {
  let tries = 0;
  const attempt = () => {
    const g = window.gtag as Gtag | undefined;
    if (g) fn(g);
    else if (tries++ < 20) window.setTimeout(attempt, 250);
  };
  attempt();
}

const recent = new Map<string, number>();
const DEDUPE_MS = 2000;

export function trackLead(method: LeadMethod, extra: Record<string, string> = {}, dedupeKey = '') {
  const key = `${method}|${dedupeKey}`;
  const now = Date.now();
  const last = recent.get(key);
  if (last !== undefined && now - last < DEDUPE_MS) return;
  recent.set(key, now);
  const params = { method, page_path: window.location.pathname, ...extra };
  whenGtag((gtag) => gtag('event', 'generate_lead', params));
}

export function methodFor(href: string): LeadMethod | null {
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
      const href = a.getAttribute('href') || '';
      const method = methodFor(href);
      if (!method) return;
      const section =
        a.closest('[data-lead-placement]')?.getAttribute('data-lead-placement') ||
        a.closest('section[id]')?.getAttribute('id') ||
        a.closest('header, footer, nav')?.tagName.toLowerCase() ||
        'page';
      // Destination without the prefilled message, so a double tap on WhatsApp links
      // with different texts still counts once.
      trackLead(method, { link_section: section }, href.split('?')[0]);
    },
    { capture: true, passive: true },
  );
}
