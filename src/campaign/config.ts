/**
 * THE 2027 CELEBRATION EDIT — seasonal campaign configuration.
 *
 * Everything the campaign shows (announcement bar, festive decorations, the
 * /celebration-edit-2027 page) reads from this one file, and nothing outside
 * src/campaign/ and the campaign page depends on it. To remove the campaign:
 *
 *   1. set `enabled: false` below (or set the Vercel variable
 *      VITE_CAMPAIGN_2027=off) and redeploy — no other code changes; or
 *   2. do nothing: after `endsAt` every visitor's browser hides it by itself.
 *
 * PRODUCTION SAFETY: until `ownerApproved` is true, a production build never
 * shows the campaign (bar, decorations and page all stay off and the page
 * URL returns 404). Vercel preview deployments and local builds do show it,
 * so the owner can review it. Every offer below is a PROPOSAL awaiting the
 * owner's confirmation; none of it has been approved for publication.
 */

export type ApprovalState = 'proposed' | 'approved';

export interface Privilege {
  id: 'priority' | 'signature' | 'bonus';
  mechanism: string;
  title: string;
  body: string;
  /** what the owner must confirm before this can be published */
  needs: string;
  approval: ApprovalState;
}

export const CAMPAIGN = {
  /** master switch for the whole seasonal experience */
  enabled: true,
  /** flip to true only once the owner has approved the offers, terms and dates */
  ownerApproved: false,

  id: 'celebration-edit-2027',
  name: 'The 2027 Celebration Edit',
  tagline: 'A New Year. A New Reason to Celebrate.',
  path: '/celebration-edit-2027',

  /** ISO date (inclusive, end of day Pakistan time). Proposed, awaiting owner confirmation. */
  bookingDeadline: '2027-01-31',
  /** after this moment nothing is shown, with no redeploy needed */
  endsAt: '2027-02-01T00:00:00+05:00',

  bar: {
    label: 'New Year 2027',
    title: 'The Celebration Edit',
    message: 'Unlock exclusive booking privileges for your next celebration.',
    cta: 'Explore the offer',
  },

  /**
   * Proposed privileges. Built only from services and capabilities the site already
   * states (15+ years, founder-managed planning, 3D concept renders for stage and
   * major decor, reply within one business day). No prices, no discounts.
   */
  privileges: [
    {
      id: 'priority',
      mechanism: 'Priority Booking',
      title: 'First call on your 2027 date',
      body: 'Confirm your booking before the deadline and your date goes to the front of our 2027 calendar, with founder-led planning scheduled from day one.',
      needs: 'Which dates or months can be prioritised, what “confirmed” means (signed agreement and/or deposit), and how many bookings the team can accept.',
      approval: 'proposed',
    },
    {
      id: 'signature',
      mechanism: 'Signature Experience',
      title: 'A complimentary 3D concept of your stage',
      body: 'For eligible bookings, our design team renders your stage and key decor in 3D before anything is built, so you see the room before your guests do.',
      needs: 'Whether the 3D concept is offered free under this campaign, which bookings qualify (minimum scope or guest count), and how many revisions are included.',
      approval: 'proposed',
    },
    {
      id: 'bonus',
      mechanism: 'Celebration Bonus',
      title: 'A seasonal design upgrade',
      body: 'Book two or more functions with us (for example mehndi, baraat and walima) and receive a seasonal design upgrade chosen with our decor team.',
      needs: 'What exactly the upgrade is (for example an entrance installation or a lighting canopy), its cap, and the minimum number of functions.',
      approval: 'proposed',
    },
  ] satisfies Privilege[],

  /** existing service slugs (src/lib/services.ts) the campaign applies to — proposed */
  eligibleServiceSlugs: [
    'wedding-planning',
    'mehndi-events',
    'barat-events',
    'walima-events',
    'nikkah-events',
    'engagement-events',
    'corporate-events',
    'birthday-events',
  ],

  /** proposed terms; each needs owner approval */
  terms: [
    'Open to new clients making a first booking with Baraka Events.',
    'Privileges apply to bookings confirmed by the deadline, for events held in 2027.',
    'One campaign privilege set per booking; privileges have no cash value and cannot be exchanged.',
    'Subject to date and team availability. A booking is confirmed only once Baraka Events confirms it in writing.',
  ],

  whatsAppMessage:
    'Assalam-o-Alaikum, I saw The 2027 Celebration Edit on your website and would like to discuss booking my event.',
} as const;

/** "local" for a developer build, else Vercel's VERCEL_ENV ("preview" | "production"). Set in vite.config.ts. */
declare const __DEPLOY_ENV__: string;
const deployEnv = typeof __DEPLOY_ENV__ === 'string' ? __DEPLOY_ENV__ : 'local';

/**
 * Pure gate, shared by the app and the build scripts (prerender, which runs in Node).
 * Visible when: enabled, not switched off by env, before the end date, and either
 * owner-approved or not a production deployment.
 */
export function campaignAllowed(env: string, killSwitch: string | undefined, now = Date.now()): boolean {
  if (!CAMPAIGN.enabled) return false;
  if ((killSwitch ?? '').toLowerCase() === 'off') return false;
  if (now >= Date.parse(CAMPAIGN.endsAt)) return false;
  return CAMPAIGN.ownerApproved || env !== 'production';
}

/** "?campaign=off" in the URL hides everything for one page view (QA, before/after screenshots). */
function urlOff() {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('campaign') === 'off';
}

export function isCampaignActive(): boolean {
  const kill = (import.meta.env.VITE_CAMPAIGN_2027 as string | undefined) ?? undefined;
  return campaignAllowed(deployEnv, kill) && !urlOff();
}

export const isPreviewDraft = () => !CAMPAIGN.ownerApproved;

/** localStorage key read by the pre-paint script in index.html — keep both in sync */
export const DISMISS_KEY = 'be-promo-2027-dismissed';

export function formatDeadline(iso: string) {
  return new Date(iso + 'T12:00:00+05:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Karachi',
  });
}
