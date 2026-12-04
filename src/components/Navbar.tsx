import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLenis } from '../lib/useLenis';
import { useSectionNav } from '../lib/useSectionNav';
import { services, shortServiceName } from '../lib/services';
import { WHATSAPP_URL } from '../lib/whatsapp';
import { CloseIcon, MailIcon, PhoneIcon } from './ui';

// Primary navigation, numbered as in the reference menu. The panel is always
// rendered inside the (closed) dialog, so the static page keeps crawlable links.
const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/portfolio' },
  { label: 'Team', href: '/team' },
  { label: 'Journal', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const isCurrent = (pathname: string, href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/'));

const socials = [
  { label: 'Instagram', href: 'https://instagram.com/Barakaeventsofficial' },
  { label: 'Facebook', href: 'https://facebook.com/Barakaeventsofficial' },
  { label: 'WhatsApp', href: WHATSAPP_URL },
];


export default function Navbar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const sectionNav = useSectionNav();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  const show = () => {
    dialog.current?.showModal();
    setOpen(true);
  };
  const hide = () => dialog.current?.close();

  const go = (e: MouseEvent, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    hide();
    sectionNav(href);
  };

  // the soft pill that glides behind the hovered link
  const moveHighlight = (el: HTMLElement | null) => {
    const h = highlight.current;
    if (!h) return;
    if (!el) {
      h.style.opacity = '0';
      return;
    }
    h.style.opacity = '1';
    h.style.transform = `translateY(${el.offsetTop}px)`;
    h.style.height = `${el.offsetHeight}px`;
  };

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header">
        <a href="/" onClick={(e) => go(e, '/')} className="brand" aria-label="Baraka Events, home">
          <span className="brand__logo">
            <img src="/media/logo.png" alt="Baraka Events logo" width={320} height={265} />
          </span>
          <span className="brand__word">Baraka Events</span>
        </a>

        <div className="header-actions">
          <a href="tel:+923139999039" className="header-control header-control--icon header-control--hide-sm" aria-label="Call Baraka Events on +92 313 9999039">
            <PhoneIcon />
          </a>
          <a href="/#contact" onClick={(e) => go(e, '#contact')} className="header-control header-control--cta header-control--icon-sm" aria-label="Book a consultation">
            <MailIcon />
            <span className="header-control__label--desktop">Book a consultation</span>
          </a>
          <button type="button" className="header-control" aria-haspopup="dialog" aria-expanded={open} aria-controls="site-menu" onClick={show}>
            <span className="menu-glyph" aria-hidden><i /><i /></span>
            Menu
          </button>
        </div>
      </header>

      <dialog
        id="site-menu"
        ref={dialog}
        className="menu"
        aria-label="Menu"
        data-lead-placement="mobile_menu"
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === e.currentTarget) hide(); }}
      >
        {/* data-lenis-prevent: Lenis is stopped while the menu is open and would
            otherwise cancel every wheel and touch, so a panel taller than the
            screen could not scroll */}
        <div className="menu__panel" data-lenis-prevent>
          <div className="menu__top">
            <span className="menu__title">Menu</span>
            <button type="button" className="menu__close" onClick={hide} aria-label="Close menu">
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Main">
            <div className="menu__links" onMouseLeave={() => moveHighlight(null)}>
              <span className="menu__highlight" ref={highlight} aria-hidden />
              {links.map((l, i) => (
                <div key={l.href} style={{ display: 'contents' }}>
                  <a
                    href={l.href}
                    className="menu__link"
                    onClick={(e) => go(e, l.href)}
                    onMouseEnter={(e) => moveHighlight(e.currentTarget)}
                    onFocus={(e) => moveHighlight(e.currentTarget)}
                    aria-current={isCurrent(pathname, l.href) ? 'page' : undefined}
                    style={{ ['--i' as string]: i }}
                  >
                    <span className="menu__index">{String(i + 1).padStart(2, '0')}</span>
                    <span>{l.label}</span>
                  </a>
                  {l.label === 'Services' && (
                    <ul className="menu__sub" aria-label="Service pages" onMouseEnter={() => moveHighlight(null)}>
                      {services.map((s, j) => {
                        const href = `/services/${s.slug}`;
                        return (
                          <li key={s.slug}>
                            <Link
                              to={href}
                              className="menu__sublink"
                              onClick={hide}
                              aria-current={pathname === href ? 'page' : undefined}
                              style={{ ['--j' as string]: j }}
                            >
                              <span>{shortServiceName(s.title)}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </nav>
          <div className="menu__foot">
            <span className="status">Open for bookings · Lahore</span>
            <span className="menu__social">
              <a href="tel:+923139999039">+92 313 9999039</a>
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
              ))}
            </span>
          </div>
        </div>
      </dialog>
    </>
  );
}
