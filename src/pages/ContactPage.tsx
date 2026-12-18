import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { Eyebrow } from '../components/ui';
import Contact from '../components/Contact';
import LocationMap from '../components/LocationMap';
import { useSEO, seoConfig, routes, generateWebsiteSchema, generateBreadcrumbSchema, generateFAQSchema, applyStructuredData, composeSchemaGraph } from '../seo';

const reasons = [
  { h: 'Reply Within One Business Day', p: 'A senior member of our atelier replies within one business day.' },
  { h: 'Free Consultation', p: 'Your first conversation, in person or by video, is entirely complimentary and comes with no obligation.' },
  { h: 'One Point of Contact', p: 'From your first message to your final function, you speak to the same coordinator every time.' },
];

// Answer-first booking questions. Every statement here is already published
// elsewhere on the site (contact cards, homepage FAQ, food-menu note); the
// FAQPage schema below mirrors this list exactly.
const bookingFaqs = [
  {
    q: 'How do I hire an event planner in Lahore through Baraka Events?',
    a: 'Send us your date, approximate guest count, budget range and the functions you need, by WhatsApp or phone on +92 313 9999039, by email at Booking@barakaevents.com, or with the form on this page. A senior member of our atelier replies within one business day and arranges a free consultation, in person or by video.',
  },
  {
    q: 'What happens after the free consultation?',
    a: 'You receive a line-item proposal broken down by venue, decor, catering, lighting and staffing, so you know exactly what you are paying for before committing. Our planning fee is quoted on its own line, and the same coordinator stays with you from your first message to your final function.',
  },
];

export default function ContactPage() {
  useSEO({
    title: 'Contact Number: Baraka Events, Event Planner in Lahore',
    description:
      'Call or WhatsApp Baraka Events, event planner in Gulberg III, Lahore, on +92 313 9999039 to book a free consultation. Mon–Sat 2:00 PM–11:00 PM.',
    canonical: routes.contact,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    // LocalBusiness/Organization schema is already applied sitewide by
    // App.tsx's OrganizationSchema (and now carries a stable @id) — repeating
    // it here would just duplicate the same node under a second script tag.
    applyStructuredData(
      composeSchemaGraph([
        generateWebsiteSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: seoConfig.site.url },
          { name: 'Contact', url: `${seoConfig.site.url}${routes.contact}` },
        ]),
        generateFAQSchema(bookingFaqs),
      ])
    );
  }, []);

  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        eyebrow="Contact"
        title="Hire an event planner in Lahore who answers."
        lede={
          <p>
            Whether you're comparing{' '}
            <Link to="/services/event-management">event management companies in Lahore</Link>{' '}
            or already know
            you want Baraka, the fastest way to find out what's possible for your date and
            budget is a short, free conversation with our atelier.
          </p>
        }
      >
        <div className="reason-grid">
          {reasons.map((r, i) => (
            <div key={r.h} className="reason">
              <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="t-heading">{r.h}</h2>
              <p>{r.p}</p>
            </div>
          ))}
        </div>
      </PageHero>

      {/* what to include in a first message */}
      <section className="section section--tight" data-surface="light">
        <div className="shell split-copy">
          <div className="section__intro">
            <Eyebrow>Before you write</Eyebrow>
            <h2 className="lines t-display" data-reveal=""><span><span>What to include in your first message</span></span></h2>
          </div>
          <div className="prose-baraka" data-reveal="">
            <p>
              You do not need a finished plan. For a useful first conversation we ask about your guest count, budget range and
              dates, and what you want the day to feel like. For a wedding, say which functions you want help with (mehndi,
              baraat, nikkah, walima) or whether you want the whole week planned as one project. We reply within one business day.
            </p>
            <p>
              Not sure which service fits? See{' '}
              <Link to="/services/wedding-planning">wedding planning</Link>
              ,{' '}
              <Link to="/services/corporate-events">corporate event management</Link>
              ,{' '}
              <Link to="/services/birthday-events">birthday party planning</Link>
              ,{' '}
              <Link to="/services/event-decoration">event decoration</Link>{' '}
              and{' '}
              <Link to="/services/event-management">event management</Link>
              , or browse every service on the{' '}
              <Link to="/services">services page</Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* how booking works, answer-first */}
      <section className="section section--tight" data-surface="light" aria-labelledby="booking-faq-heading">
        <div className="shell faq">
          <div className="faq__head">
            <Eyebrow>Booking</Eyebrow>
            <h2 id="booking-faq-heading" className="lines t-display" data-reveal="">
              <span><span>How booking</span></span> <span><span className="soft">works</span></span>
            </h2>
          </div>
          <div className="faq__list">
            {bookingFaqs.map((f, i) => (
              <details key={f.q} className="qa" name="booking-faq" open={i === 0}>
                <summary>
                  <h3 className="qa__q">{f.q}</h3>
                  <span className="qa__icon" aria-hidden />
                </summary>
                <div className="qa__answer"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Contact />
      <LocationMap />
    </main>
  );
}
