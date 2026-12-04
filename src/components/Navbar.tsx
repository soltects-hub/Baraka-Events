import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { m, AnimatePresence } from 'framer-motion';
import { useLenis } from '../lib/useLenis';
import { useSectionNav } from '../lib/useSectionNav';
import { services } from '../lib/services';

// Experiences, Portfolio and Gallery stay out of the primary nav (2026-09-24) to keep
// it on the commercial path; they are linked from the footer on every page.
const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  // "Services" carries the services menu. The trigger is a real <a href="/services">,
  // so the static header holds a crawlable link to the hub before any script runs.
  { label: 'Services', href: '/services' },
  { label: 'Team', href: '/team' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const CORPORATE_DESIGN_SLUGS = new Set(['event-management', 'event-decoration', 'corporate-events']);
const weddingServices = services.filter((s) => s.tag === 'Weddings');
const celebrationServices = services.filter((s) => s.tag === 'Private Celebrations');
const corporateDesignServices = services.filter((s) => CORPORATE_DESIGN_SLUGS.has(s.slug));

const isCurrent = (pathname: string, href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/'));

function ServicesMenu({ onNavigate }: { onNavigate: (href: string) => void }) {
  const columns = [
    { heading: 'Weddings & ceremonies', items: weddingServices },
    { heading: 'Corporate & design', items: corporateDesignServices },
    { heading: 'Private celebrations', items: celebrationServices },
  ];

  return (
    <m.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18 }}
      className="absolute left-1/2 top-full z-10 w-[min(880px,90vw)] -translate-x-1/2 pt-[17px]"
    >
      <div className="tone-white grid grid-cols-3 gap-x-10 border-2 border-coal border-t-[6px] border-t-flame p-8">
        {columns.map((col) => (
          <div key={col.heading}>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-coal">{col.heading}</p>
            <ul className="space-y-2.5">
              {col.items.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    onClick={() => onNavigate(`/services/${s.slug}`)}
                    className="link-quiet text-[14px] text-coal"
                  >
                    {s.title.replace(/ in Lahore$/, '')}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Link
          to="/services"
          onClick={() => onNavigate('/services')}
          className="col-span-3 mt-7 flex items-center justify-between border-t-2 border-coal pt-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-coal"
        >
          All services <span aria-hidden>&rarr;</span>
        </Link>
      </div>
    </m.div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const lenis = useLenis();
  const sectionNav = useSectionNav();
  const closeTimer = useRef(0);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  const go = (href: string) => {
    setOpen(false);
    setServicesOpen(false);
    setTimeout(() => sectionNav(href), open ? 250 : 0);
  };

  // a short close delay so the cursor can travel from "Services" into the panel
  const openServices = () => {
    window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const scheduleCloseServices = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 180);
  };

  const linkClass = (href: string) =>
    `relative flex h-full items-center whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.1em] text-coal transition-colors hover:text-coal ${
      isCurrent(pathname, href) ? 'after:absolute after:inset-x-0 after:bottom-0 after:h-[4px] after:bg-flame' : 'hover:after:absolute hover:after:inset-x-0 hover:after:bottom-0 hover:after:h-[4px] hover:after:bg-coal'
    }`;

  return (
    <>
      <header className="tone-white fixed inset-x-0 top-0 z-[100] h-16 border-b-2 border-coal bg-paper lg:h-[76px]">
        <div className="flex h-full items-stretch justify-between">
          {/* The official logo is orange and white on transparent: on white its "E" and lettering
              disappear. It is shown exactly as supplied, on its own black plate. */}
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); go('/'); }}
            className="flex shrink-0 items-center bg-coal px-4 sm:px-5 lg:px-7"
            aria-label="Baraka Events, home"
          >
            <img src="/media/logo.png" alt="Baraka Events logo" width={320} height={265} className="h-11 w-auto lg:h-[54px]" />
          </a>

          <nav className="hidden h-full items-stretch gap-6 pl-8 lg:flex xl:gap-9" aria-label="Main">
            {links.map((l) =>
              l.label === 'Services' ? (
                <div
                  key={l.href}
                  className="relative flex items-stretch"
                  onMouseEnter={openServices}
                  onMouseLeave={scheduleCloseServices}
                  onKeyDown={(e) => { if (e.key === 'Escape') setServicesOpen(false); }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
                  }}
                >
                  <a
                    href={l.href}
                    onClick={(e) => { e.preventDefault(); go(l.href); }}
                    onFocus={openServices}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    className={`${linkClass(l.href)} gap-1.5`}
                  >
                    {l.label}
                    <svg viewBox="0 0 12 8" className={`h-2.5 w-2.5 fill-none stroke-current transition-transform ${servicesOpen ? 'rotate-180' : ''}`} strokeWidth="2" aria-hidden>
                      <path d="M1 1.5L6 6.5L11 1.5" />
                    </svg>
                  </a>
                  <AnimatePresence>{servicesOpen && <ServicesMenu onNavigate={go} />}</AnimatePresence>
                </div>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); go(l.href); }}
                  aria-current={isCurrent(pathname, l.href) ? 'page' : undefined}
                  className={linkClass(l.href)}
                >
                  {l.label}
                </a>
              )
            )}
          </nav>

          <div className="flex items-stretch">
            <a
              href="tel:+923139999039"
              className="hidden items-center px-6 text-[13px] font-semibold tracking-[0.04em] text-coal xl:flex"
            >
              +92 313 9999039
            </a>
            <button
              type="button"
              onClick={() => go('#contact')}
              className="hidden items-center bg-coal px-7 text-[12px] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-flame hover:text-coal lg:flex"
            >
              Book a consultation
            </button>
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="flex w-16 flex-col items-center justify-center gap-[7px] border-l-2 border-coal lg:hidden"
            >
              <span className={`block h-[2px] w-6 bg-coal transition-transform duration-200 ${open ? 'translate-y-[4.5px] rotate-45' : ''}`} />
              <span className={`block h-[2px] w-6 bg-coal transition-transform duration-200 ${open ? '-translate-y-[4.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            data-lead-placement="mobile_menu"
            className="tone-orange fixed inset-x-0 bottom-0 top-16 z-[99] flex flex-col overflow-y-auto overflow-x-hidden px-6 pb-10 pt-6"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((l, i) =>
                l.label === 'Services' ? (
                  <div key={l.href} className="border-b-2 border-coal">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((v) => !v)}
                      aria-expanded={mobileServicesOpen}
                      className="flex w-full items-baseline justify-between gap-4 py-3 text-left"
                    >
                      <span className="flex items-baseline gap-4">
                        <span aria-hidden className="w-6 text-[12px] font-semibold text-coal">{String(i + 1).padStart(2, '0')}</span>
                        <span className="font-serif-display text-[40px] leading-none text-coal">{l.label}</span>
                      </span>
                      <span aria-hidden className="text-3xl leading-none text-coal">{mobileServicesOpen ? '−' : '+'}</span>
                    </button>
                    {mobileServicesOpen && (
                      <ul className="grid grid-cols-1 gap-y-1 pb-4 pl-10 sm:grid-cols-2">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link to={`/services/${s.slug}`} onClick={() => go(`/services/${s.slug}`)} className="block py-1.5 text-[15px] font-medium text-coal">
                              {s.title.replace(/ in Lahore$/, '')}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link to="/services" onClick={() => go('/services')} className="block py-1.5 text-[15px] font-semibold text-coal underline underline-offset-4">
                            All services
                          </Link>
                        </li>
                      </ul>
                    )}
                  </div>
                ) : (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => { e.preventDefault(); go(l.href); }}
                    aria-current={isCurrent(pathname, l.href) ? 'page' : undefined}
                    className="flex items-baseline gap-4 border-b-2 border-coal py-3"
                  >
                    <span aria-hidden className="w-6 text-[12px] font-semibold text-coal">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-serif-display text-[40px] leading-none text-coal">{l.label}</span>
                  </a>
                )
              )}
            </nav>
            <div className="mt-8 flex flex-col gap-3">
              <button type="button" onClick={() => go('#contact')} className="min-h-[52px] bg-coal px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-paper">
                Book a consultation
              </button>
              <a href="tel:+923139999039" className="text-[15px] font-semibold text-coal">+92 313 9999039</a>
              <a href="mailto:Booking@barakaevents.com" className="text-[15px] font-semibold text-coal">Booking@barakaevents.com</a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
