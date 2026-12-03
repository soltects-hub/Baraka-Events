import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLenis } from '../lib/useLenis';
import { CAMPAIGN, DISMISS_KEY, isCampaignActive } from './config';
import './campaign-bar.css';

/**
 * Announcement bar above the navbar. It sits in normal page flow (so it can never
 * cover the navbar); the navbar moves down by --promo-h until the visitor scrolls.
 * Dismissal is remembered on this device (localStorage) and applied before first
 * paint by the small script in index.html, so a returning visitor never sees it flash.
 */
export default function AnnouncementBar() {
  const { pathname } = useLocation();
  const lenis = useLenis();
  const [state, setState] = useState<'open' | 'closing' | 'gone'>(() =>
    typeof document !== 'undefined' && document.documentElement.hasAttribute('data-promo-dismissed') ? 'gone' : 'open'
  );

  if (!isCampaignActive() || state === 'gone') return null;

  const onCampaignPage = pathname === CAMPAIGN.path;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      /* private mode: dismissed for this page view only */
    }
    setState('closing');
    window.setTimeout(() => {
      document.documentElement.setAttribute('data-promo-dismissed', '');
      setState('gone');
    }, 460);
  };

  return (
    <div
      id="promo-bar"
      role="region"
      aria-label={`${CAMPAIGN.bar.label}: ${CAMPAIGN.name}`}
      className={`promo-bar ${state === 'closing' ? 'is-closing' : ''}`}
    >
      <div aria-hidden className="promo-sheen" />
      <div className="promo-inner mx-auto flex max-w-[1400px] items-center gap-3 pl-4 pr-1.5 md:gap-5 md:px-10">
        <p className="flex min-w-0 flex-1 items-center gap-2.5 md:flex-none">
          <svg aria-hidden viewBox="0 0 24 24" className="promo-spark h-3 w-3 shrink-0 fill-current">
            <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
          </svg>
          <span className="flex min-w-0 flex-col font-display uppercase leading-[1.35] md:block md:truncate md:text-[12px] md:tracking-[0.26em]">
            <span className="truncate text-[10px] tracking-[0.22em] text-gold md:text-[12px] md:tracking-[0.26em]">{CAMPAIGN.bar.label}</span>
            <span aria-hidden className="mx-3 hidden text-champagne/40 md:inline">|</span>
            <span className="truncate text-[11px] tracking-[0.16em] text-ivory md:text-[12px] md:tracking-[0.26em]">{CAMPAIGN.bar.title}</span>
          </span>
        </p>
        <p className="hidden min-w-0 flex-1 truncate text-[13px] font-light text-mist lg:block">
          <span aria-hidden className="mr-5 inline-block h-px w-8 align-middle bg-champagne/40" />
          {CAMPAIGN.bar.message}
        </p>
        <Link
          to={onCampaignPage ? `${CAMPAIGN.path}#privileges` : CAMPAIGN.path}
          onClick={(e) => {
            if (!onCampaignPage) return;
            e.preventDefault();
            const target = document.getElementById('privileges');
            if (!target) return;
            if (lenis) lenis.scrollTo(target, { offset: -90, duration: 1.4 });
            else target.scrollIntoView({ behavior: 'smooth' });
          }}
          data-campaign-cta="announcement_bar"
          className="promo-cta inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[10px] font-medium uppercase tracking-[0.18em] md:h-[30px] md:px-4 md:text-[11px] md:tracking-[0.2em]"
        >
          <span className="md:hidden">Explore</span>
          <span className="hidden md:inline">{CAMPAIGN.bar.cta}</span>
          <span aria-hidden>&rarr;</span>
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss the New Year 2027 announcement"
          className="promo-close flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-mist transition-colors hover:text-ivory md:h-8 md:w-8"
        >
          <svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3 stroke-current" strokeWidth="1.4" fill="none">
            <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
