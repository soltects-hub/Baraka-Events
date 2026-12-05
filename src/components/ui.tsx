import { useEffect, type ReactNode, type MouseEvent, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSectionNav } from '../lib/useSectionNav';

/* ── icons (drawn for this site) ─────────────────────────────────── */
export const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
  </svg>
);
export const ArrowLeft = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" />
  </svg>
);
export const ArrowUpRight = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
  </svg>
);
export const Plus = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
    <path d="M8 2.5v11M2.5 8h11" />
  </svg>
);
export const MailIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2.5" y="4.5" width="15" height="11" rx="2.5" />
    <path d="m3.5 6 6.5 5 6.5-5" />
  </svg>
);
export const PhoneIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M6.6 3.5H4.8c-.7 0-1.3.6-1.2 1.3.6 6.3 5.7 11.4 12 12 .7.1 1.3-.5 1.3-1.2v-1.8c0-.5-.3-.9-.8-1l-2.6-.8c-.4-.1-.8 0-1.1.3l-1 1c-1.7-.9-3-2.2-3.9-3.9l1-1c.3-.3.4-.7.3-1.1L7.6 4.3c-.1-.5-.5-.8-1-.8z" />
  </svg>
);
export const InfoIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
    <circle cx="10" cy="10" r="7.5" />
    <path d="M10 9v4.5M10 6.4v.1" />
  </svg>
);
export const CloseIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
    <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
  </svg>
);

/* ── the pill button ─────────────────────────────────────────────── */
type BtnProps = {
  children: ReactNode;
  caption?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ink' | 'grey' | 'white';
  /** a route ("/services"), a home section ("#contact") or an external URL */
  href?: string;
  external?: boolean;
  onClick?: (e: MouseEvent) => void;
  type?: 'button' | 'submit';
  block?: boolean;
  compact?: boolean;
  className?: string;
  disabled?: boolean;
  icon?: ReactNode;
  ariaLabel?: string;
  extra?: Record<string, string>;
};

export function Btn({ children, caption, variant = 'primary', href, external, onClick, type = 'button', block, compact, className = '', disabled, icon, ariaLabel, extra }: BtnProps) {
  const go = useSectionNav();
  const cls = `btn${block ? ' btn--block' : ''}${compact ? ' btn--compact' : ''} ${className}`.trim();
  const copy = (
    <>
      <span className="btn__copy">
        <span className="btn__label">{children}</span>
        {caption && <span className="btn__caption">{caption}</span>}
      </span>
      <span className="btn__reveal" aria-hidden>
        <span className="btn__copy">
          <span className="btn__label">{children}</span>
          {caption && <span className="btn__caption">{caption}</span>}
        </span>
      </span>
      <span className="btn__arrow" aria-hidden>{icon ?? <Arrow />}</span>
    </>
  );
  if (href && (external || /^(https?:|mailto:|tel:)/.test(href))) {
    const blank = /^https?:/.test(href);
    return (
      <a className={cls} data-variant={variant} href={href} onClick={onClick} aria-label={ariaLabel} {...(blank ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...extra}>
        {copy}
      </a>
    );
  }
  if (href) {
    const isHash = href.startsWith('#') || href.startsWith('/#');
    return (
      <a
        className={cls}
        data-variant={variant}
        href={href.startsWith('#') ? '/' + href : href}
        aria-label={ariaLabel}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          go(isHash ? href.replace(/^\//, '') : href);
        }}
        {...extra}
      >
        {copy}
      </a>
    );
  }
  return (
    <button type={type} className={cls} data-variant={variant} onClick={onClick} disabled={disabled} aria-label={ariaLabel} {...extra}>
      {copy}
    </button>
  );
}

/** A router link that also understands home-section hashes ("/#menu"). */
export function SmartLink({ to, className, children, style, ...rest }: { to: string; className?: string; children: ReactNode; style?: CSSProperties; [k: string]: unknown }) {
  const go = useSectionNav();
  if (to.includes('#')) {
    const hash = to.slice(to.indexOf('#'));
    return (
      <a href={to.startsWith('#') ? '/' + to : to} className={className} style={style} {...rest} onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); go(hash); }}>
        {children}
      </a>
    );
  }
  return <Link to={to} className={className} style={style} {...rest}>{children}</Link>;
}

/** "● Label" */
export const Eyebrow = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`eyebrow ${className}`}>{children}</span>
);

/**
 * A two-sentence heading whose lines slide up out of a mask. The first line is
 * ink, every later line drops to --ink-soft (or takes `accent`).
 */
export function Lines({ as: Tag = 'h2', lines, className = 't-display', soft = true, accentLast, id }: {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  lines: ReactNode[];
  className?: string;
  soft?: boolean;
  accentLast?: boolean;
  id?: string;
}) {
  return (
    <Tag className={`lines ${className}`} data-reveal="" id={id}>
      {lines.map((l, i) => (
        <span key={i}>
          <span className={i > 0 && soft ? (accentLast && i === lines.length - 1 ? 'accent-word' : 'soft') : undefined}>{l}</span>
          {i < lines.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}

/* ── reveal on scroll: one observer for the whole app ──────────────── */
export function RevealObserver() {
  const { pathname } = useLocation();
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const showAll = () => document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => el.classList.add('is-in'));
      showAll();
      const mo = new MutationObserver(showAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
  return null;
}

/* ── looping decorations pause off screen ───────────────────────────
   The status pulse, hero sheen, marquee and gradient title loop forever,
   and most of them animate properties that make the browser repaint on
   every frame, even while they are out of view. */
const LOOPS = '.status, .sheen, .marquee__track, .gradient-text';
export function LoopPauser() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.classList.toggle('is-offscreen', !e.isIntersecting);
      },
      { rootMargin: '10% 0px' }
    );
    const watched = new Set<Element>();
    const scan = () => {
      for (const el of watched) {
        if (!el.isConnected) {
          io.unobserve(el);
          watched.delete(el);
        }
      }
      document.querySelectorAll(LOOPS).forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
