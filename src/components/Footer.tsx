import { useSectionNav } from '../lib/useSectionNav';
import { WHATSAPP_URL } from '../lib/whatsapp';
import { services } from '../lib/services';

const nav = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Experiences', href: '/experiences' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Team', href: '/team' },
  { label: 'Blog', href: '/blog' },
  { label: 'Venues', href: '/venues' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '#faq' },
];

const socials = [
  { label: 'WhatsApp', href: WHATSAPP_URL },
  { label: 'Facebook', href: 'https://facebook.com/Barakaeventsofficial' },
  { label: 'Instagram', href: 'https://instagram.com/Barakaeventsofficial' },
  { label: 'YouTube', href: 'https://youtube.com/@Barakaeventsofficial' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/Barakaeventsofficial' },
];

const colHead = 'mb-5 border-b-2 border-coal pb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-coal';
const item = 'link-quiet text-[15px] text-coal';

export default function Footer() {
  const go = useSectionNav();

  return (
    <footer className="tone-orange relative pt-16 pb-24 lg:pb-12">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* masthead: the logo exactly as supplied, on its black plate, beside the name set large */}
        <div className="flex flex-col gap-8 border-b-2 border-coal pb-12 md:flex-row md:items-end md:justify-between">
          <a href="/" onClick={(e) => { e.preventDefault(); go('/'); }} className="flex items-end gap-6" aria-label="Baraka Events, home">
            <span className="flex shrink-0 items-center bg-coal p-4">
              <img src="/media/logo.png" alt="Baraka Events logo" width={320} height={265} className="h-16 w-auto md:h-20" loading="lazy" />
            </span>
            <span className="font-serif-display text-[44px] leading-[0.9] tracking-[-0.02em] text-coal sm:text-[64px] lg:text-[96px]">
              Baraka Events
            </span>
          </a>
          <p className="max-w-xs text-[15px] leading-relaxed text-coal">
            Event planning and management in Gulberg, Lahore: weddings, corporate events and private celebrations.
          </p>
        </div>

        <div className="grid gap-12 pt-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.3fr_1fr]">
          <div>
            <p className={colHead}>Visit &amp; contact</p>
            <div className="space-y-3 text-[15px] text-coal">
              <p>
                <a
                  href="https://maps.app.goo.gl/iXCcf5Ko2GKd6vjk7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet leading-relaxed"
                >
                  LG 13A, Big City Plaza, Liberty Roundabout,<br />Main Boulevard, Gulberg III, Lahore
                </a>
              </p>
              <p><a href="tel:+923139999039" className="gold-underline font-semibold">+92 313 9999039</a></p>
              <p><a href="mailto:Booking@barakaevents.com" className="gold-underline font-semibold">Booking@barakaevents.com</a></p>
            </div>
          </div>

          <div>
            <p className={colHead}>Navigate</p>
            <ul className="space-y-2.5">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href.startsWith('#') ? '/' + l.href : l.href} onClick={(e) => { e.preventDefault(); go(l.href); }} className={item}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* every service page, linked from every page */}
          <div>
            <p className={colHead}>Services</p>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={`/services/${s.slug}`} onClick={(e) => { e.preventDefault(); go(`/services/${s.slug}`); }} className={item}>
                    {s.title.replace(/ in Lahore$/, '')}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={colHead}>Follow</p>
            <ul className="space-y-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={item}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] font-medium text-coal">@Barakaeventsofficial</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t-2 border-coal pt-6 text-[13px] text-coal md:flex-row">
          <span>&copy; {new Date().getFullYear()} Baraka Events. All rights reserved.</span>
          <span>Gulberg III, Lahore</span>
        </div>
      </div>
    </footer>
  );
}
