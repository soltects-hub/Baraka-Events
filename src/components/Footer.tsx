import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { services, shortServiceName } from '../lib/services';
import { WHATSAPP_URL } from '../lib/whatsapp';
import { textShape } from '../lib/dots';
import { DotCanvas } from './Dots';
import { Btn, SmartLink, Lines } from './ui';

const explore = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Experiences', href: '/experiences' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Team', href: '/team' },
  { label: 'Journal', href: '/blog' },
  { label: 'Venues', href: '/venues' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/#faq' },
];

const elsewhere = [
  { label: 'WhatsApp', href: WHATSAPP_URL },
  { label: 'Instagram', href: 'https://instagram.com/Barakaeventsofficial' },
  { label: 'Facebook', href: 'https://facebook.com/Barakaeventsofficial' },
  { label: 'YouTube', href: 'https://youtube.com/@Barakaeventsofficial' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/Barakaeventsofficial' },
];

const wordmark = textShape('BARAKA', 600);

export default function Footer() {
  const { pathname } = useLocation();
  const [dotted, setDotted] = useState(false);
  // the contact page already ends on the form, so its footer skips the closing call
  const showClose = pathname !== '/contact';

  return (
    <footer className="site-footer" data-surface="paper">
      <div className="shell">
        {showClose && (
          <div className="footer__close">
            <Lines lines={['This is where the page ends.', 'Your event starts here.']} className="t-display" />
            <div className="btn-pair" data-reveal="" style={{ ['--d' as string]: 1 }}>
              <Btn href="#contact" caption="Free · in person or by video">Book a consultation</Btn>
              <Btn href={WHATSAPP_URL} variant="secondary" external extra={{ 'data-lead-placement': 'footer' }}>Message on WhatsApp</Btn>
            </div>
          </div>
        )}

        <div className="footer__grid">
          <div className="footer__brand">
            <SmartLink to="/" className="brand" aria-label="Baraka Events, home">
              <span className="brand__logo">
                <img src="/media/logo.png" alt="Baraka Events logo" width={320} height={265} loading="lazy" />
              </span>
              <span className="brand__word">Baraka Events</span>
            </SmartLink>
            <p>Event planning and management in Gulberg, Lahore: weddings, corporate events and private celebrations, with catering from our own kitchen.</p>
            <span className="status">Open for bookings · Lahore</span>
          </div>

          <nav className="footer__col" aria-label="Explore">
            <p className="footer__heading">Explore</p>
            {explore.map((l, i) => (
              <SmartLink key={l.href} to={l.href}>
                <span className="menu__index">{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </SmartLink>
            ))}
          </nav>

          <nav className="footer__col" aria-label="Services">
            <p className="footer__heading">Services</p>
            {services.map((s) => (
              <SmartLink key={s.slug} to={`/services/${s.slug}`}>{shortServiceName(s.title)}</SmartLink>
            ))}
          </nav>

          <div className="footer__col">
            <p className="footer__heading">Visit &amp; contact</p>
            <a href="https://maps.app.goo.gl/iXCcf5Ko2GKd6vjk7" target="_blank" rel="noopener noreferrer">
              LG 13A, Big City Plaza, Liberty Roundabout, Main Boulevard, Gulberg III, Lahore
            </a>
            <a href="tel:+923139999039">+92 313 9999039</a>
            <a href="mailto:Booking@barakaevents.com">Booking@barakaevents.com</a>
            <p className="footer__heading" style={{ marginTop: '1.25rem' }}>Elsewhere</p>
            {elsewhere.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; {new Date().getFullYear()} Baraka Events. All rights reserved.</span>
          <span>@Barakaeventsofficial · Gulberg III, Lahore</span>
        </div>

        <div className={`footer__mark${dotted ? ' is-dotted' : ''}`} aria-hidden>
          <span className="footer__mark-fallback">BARAKA</span>
          <DotCanvas
            shape={wordmark}
            className="footer__particles"
            style={{ ['--dot-color' as string]: '#ff960b' }}
            options={{ step: (w) => Math.max(4, Math.round(w / 280)), size: 0.6, repel: 80, intro: 'rise' }}
            onReady={() => setDotted(true)}
          />
        </div>
      </div>
    </footer>
  );
}
