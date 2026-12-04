import { useEffect, type ReactNode } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Btn, Eyebrow, Lines, ArrowUpRight } from '../components/ui';
import PageHero from '../components/PageHero';
import { getService, services, shortServiceName } from '../lib/services';
import { processSteps } from '../lib/process';
import { WHATSAPP_URL, whatsAppUrl } from '../lib/whatsapp';
import {
  useSEO,
  seoConfig,
  routes,
  generateServiceSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
  applyStructuredData,
  composeSchemaGraph,
} from '../seo';

// Service copy can link to a guide or a sister service with [text](/path).
const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

function withLinks(text: string) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_LINK)) {
    out.push(text.slice(last, m.index));
    out.push(
      <Link key={`${m.index}-${m[2]}`} to={m[2]} className="text-link">
        {m[1]}
      </Link>
    );
    last = (m.index ?? 0) + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function ServicePage() {
  const { slug } = useParams();
  const service = slug ? getService(slug) : undefined;

  useSEO({
    title: service ? service.seoTitle : 'Services — Baraka Events',
    description: service?.seoDescription ?? seoConfig.site.description,
    canonical: service ? routes.servicePage(service.slug) : routes.services,
    image: service?.image,
    imageAlt: service?.imageAlt,
  });

  useEffect(() => {
    if (!service) return;
    window.scrollTo(0, 0);
    applyStructuredData(
      composeSchemaGraph([
        generateServiceSchema({
          name: service.title,
          description: service.seoDescription,
          url: routes.servicePage(service.slug),
        }),
        generateFAQSchema(service.faqs),
        generateBreadcrumbSchema([
          { name: 'Home', url: seoConfig.site.url },
          { name: 'Services', url: `${seoConfig.site.url}${routes.services}` },
          { name: service.title, url: `${seoConfig.site.url}${routes.servicePage(service.slug)}` },
        ]),
      ])
    );
  }, [service]);

  if (!service) return <Navigate to="/services" replace />;

  const index = services.findIndex((s) => s.slug === service.slug);
  const related = services.filter((s) => service.relatedServices.includes(s.slug));
  const name = shortServiceName(service.title);
  const chips = service.included.map((pt) => pt.h).filter((h) => h.length <= 30).slice(0, 5);

  // Services with an enquiry path (corporate) send the quoting details by
  // WhatsApp and email and open the contact page; the rest keep the generic CTA.
  const enquiry = service.enquiry;
  const quoteHref = enquiry ? '/contact?type=corporate' : '#contact';
  const waUrl = enquiry ? whatsAppUrl(enquiry.whatsappText) : WHATSAPP_URL;
  const mailtoUrl = enquiry
    ? `mailto:${seoConfig.organization.contact.email}?subject=${encodeURIComponent(enquiry.emailSubject)}&body=${encodeURIComponent(enquiry.emailBody.join('\r\n'))}`
    : undefined;
  const track = (method: string) => () => window.gtag?.('event', 'contact_click', { method, service: service.slug });

  return (
    <main>
      {/* hero */}
      <PageHero
        className="svc-hero"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: name }]}
        eyebrow={<>Service {pad(index + 1)} · {service.tag}</>}
        title={service.heading ?? service.title}
        lede={<p>{service.seoDescription}</p>}
        side={
          <figure className="hero-tile">
            <img src={service.image} alt={service.imageAlt} fetchPriority="high" />
          </figure>
        }
        foot={<span className="counter"><b>{pad(index + 1)}</b> / {pad(services.length)} services</span>}
      >
        {chips.length > 0 && (
          <div className="pills">
            {chips.map((c) => <span key={c} className="pill">{c}</span>)}
          </div>
        )}
        <div className="btn-pair">
          <Btn href={quoteHref} caption="Free · in person or by video">Book a consultation</Btn>
          <Btn href={waUrl} variant="secondary" external onClick={enquiry ? track('whatsapp') : undefined}>WhatsApp us</Btn>
        </div>
      </PageHero>

      {/* overview */}
      <section className="section" data-surface="void">
        <div className="grain" aria-hidden />
        <div className="shell svc-overview">
          <div className="section__intro">
            <Eyebrow>Overview</Eyebrow>
            <Lines lines={[`${name}.`, 'Planned and run by one team.']} className="t-display" />
          </div>
          <p className="svc-overview__text" data-reveal="">{service.intro}</p>
        </div>
      </section>

      {/* what is included */}
      <section className="section" data-surface="light">
        <div className="shell">
          <div className="section__head">
            <div className="section__intro">
              <Eyebrow>What&rsquo;s included</Eyebrow>
              <Lines lines={['Everything', 'the service covers.']} className="t-display" />
            </div>
          </div>
          <div className="svc-cards">
            {service.included.map((pt, i) => (
              <article key={pt.h} className="card svc-card" data-reveal="" style={{ ['--d' as string]: i % 3 }}>
                <span className="svc-card__top">
                  <span className="svc-card__dot" aria-hidden />
                  <span className="card__num">{pad(i + 1)}</span>
                </span>
                <h2 className="t-heading svc-card__title">{pt.h}</h2>
                <p>{withLinks(pt.p)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* how we work */}
      <section className="section" data-surface="void">
        <div className="grain" aria-hidden />
        <div className="shell">
          <div className="section__head">
            <div className="section__intro">
              <Eyebrow>Process</Eyebrow>
              <Lines lines={['How we work.', 'From first call to the event.']} className="t-display" />
            </div>
          </div>
          <ol className="svc-steps">
            {processSteps.map((st, i) => (
              <li key={st.title} className="card svc-step" data-reveal="" style={{ ['--d' as string]: i }}>
                <span className="svc-card__top">
                  <span className="card__num">Step {pad(i + 1)}</span>
                  <span className="svc-card__dot" aria-hidden />
                </span>
                <h3 className="t-heading">{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* questions */}
      <section className="section" data-surface="light">
        <div className="shell faq">
          <div className="faq__head">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="lines t-display" data-reveal="">
              <span><span>Frequently Asked</span></span> <span><span className="soft">Questions</span></span>
            </h2>
          </div>
          <div className="faq__list">
            {service.faqs.map((f) => (
              <details key={f.q} className="qa" name="service-faq">
                <summary>
                  <h3 className="qa__q">{f.q}</h3>
                  <span className="qa__icon" aria-hidden />
                </summary>
                <div className="qa__answer"><p>{f.a}</p></div>
              </details>
            ))}
            {service.relatedLinks.length > 0 && (
              <p className="svc-related-links">
                <span className="faq__group-title">Related</span>
                {service.relatedLinks.map((r) => (
                  <Link key={r.to} to={r.to} className="link-arrow">{r.text}</Link>
                ))}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* call to action */}
      <section className="svc-cta" data-surface="accent">
        <div className="grain" aria-hidden />
        <div className="shell svc-cta__inner">
          <div className="section__intro">
            <h2 className="lines t-mega" data-reveal="">
              <span><span>Planning your {service.ctaSubject}?</span></span>
            </h2>
            <p className="svc-cta__copy" data-reveal="" style={{ ['--d' as string]: 1 }}>
              {enquiry?.copy ?? 'Book a complimentary consultation with our atelier in Gulberg, or reach us directly for a quote.'}
            </p>
            {mailtoUrl && (
              <p className="svc-cta__copy">
                Prefer email? <a href={mailtoUrl} onClick={track('email')} className="text-link">Send a ready-made brief</a>, with the details we need to quote already laid out.
              </p>
            )}
          </div>
          <div className="btn-pair" data-reveal="" style={{ ['--d' as string]: 2 }}>
            <Btn href={quoteHref} variant="ink">Get a quote</Btn>
            <Btn href={waUrl} variant="white" external onClick={enquiry ? track('whatsapp') : undefined}>WhatsApp us</Btn>
            <Btn href="tel:+923139999039" variant="white" onClick={enquiry ? track('call') : undefined}>Call now</Btn>
          </div>
        </div>
      </section>

      {/* more services */}
      {related.length > 0 && (
        <section className="section" data-surface="light">
          <div className="shell">
            <div className="section__head">
              <div className="section__intro">
                <Eyebrow>More services</Eyebrow>
                <Lines lines={['Explore what', 'else we plan.']} className="t-display" />
              </div>
            </div>
            <div className="svc-rows">
              {related.map((s) => (
                <Link key={s.slug} to={routes.servicePage(s.slug)} className="svc-row" data-reveal="">
                  <span className="svc-row__copy">
                    <span className="card__num">Service {pad(services.indexOf(s) + 1)} · {s.tag}</span>
                    <span className="t-heading">{s.title}</span>
                  </span>
                  <span className="svc-row__go" aria-hidden><ArrowUpRight /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
