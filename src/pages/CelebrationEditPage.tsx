import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { m, useReducedMotion } from 'framer-motion';
import { CalendarCheck, Box, Sparkles } from 'lucide-react';
import { useSEO } from '../seo';
import { useLenis } from '../lib/useLenis';
import { whatsAppUrl } from '../lib/whatsapp';
import { sendWhatsAppAdsConversion } from '../lib/adsConversion';
import { getService } from '../lib/services';
import { CAMPAIGN, formatDeadline, isCampaignActive, isPreviewDraft } from '../campaign/config';
import { BalloonCluster, FairyLights, FxLayer, GoldDust, LightTree } from '../campaign/decor';
import NotFound from './NotFound';
import '../campaign/decor.css';

const WA = whatsAppUrl(CAMPAIGN.whatsAppMessage);
const PHONE = 'tel:+923139999039';
const ICONS = { priority: CalendarCheck, signature: Box, bonus: Sparkles } as const;

/** Facts the site already states elsewhere (services.ts, seoConfig.ts). Nothing new is claimed here. */
const WHY = [
  { k: '15+ years', v: 'of planning experience, with our founder personally managing your celebration.' },
  { k: '3D concepts', v: 'Stage and major decor can be rendered in advance, so you see it before it is built.' },
  { k: 'One team', v: 'Planning, design, production and catering coordinated by one team.' },
  { k: '1 business day', v: 'Send your date, venue and guest count and we reply within one business day.' },
];

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

function DraftPill({ children = 'Awaiting owner approval' }: { children?: ReactNode }) {
  if (!isPreviewDraft()) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-gold/60 bg-gold/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-gold-hot">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
      {children}
    </span>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-champagne">
      <span aria-hidden className="hairline-flame block w-10" />
      {children}
    </p>
  );
}

function daysLeft(iso: string) {
  const end = Date.parse(iso + 'T23:59:59+05:00');
  return Math.max(0, Math.ceil((end - Date.now()) / 86_400_000));
}

function CelebrationEditPage() {
  useSEO({
    title: 'The 2027 Celebration Edit: New Year Booking Privileges | Baraka Events',
    description:
      'The 2027 Celebration Edit from Baraka Events, Lahore: New Year booking privileges for weddings, private celebrations and corporate events confirmed early.',
    canonical: CAMPAIGN.path,
    // a temporary seasonal page: kept out of search results and out of the sitemap
    noindex: true,
  });
  const lenis = useLenis();

  const deadline = formatDeadline(CAMPAIGN.bookingDeadline);
  const left = daysLeft(CAMPAIGN.bookingDeadline);
  const draft = isPreviewDraft();
  const eligible = CAMPAIGN.eligibleServiceSlugs.map((s) => getService(s)).filter((s) => s !== undefined);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.4 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="relative overflow-hidden bg-ink">
      {/* ---------- 1. Campaign hero ---------- */}
      <section id="campaign-hero" data-scene="dark" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        <img
          src="/media/hero-inside.webp"
          alt="Candlelit banquet hall with a red aisle, chandeliers and gold floral centrepieces, decorated by Baraka Events"
          width={1672}
          height={941}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 via-ink/45 to-ink" />
        <div aria-hidden className="vignette absolute inset-0 -z-10" />

        {/* fairy-light canopy, trees of light, balloons, gold dust */}
        <FxLayer className="absolute inset-0 -z-[5]">
          <FairyLights swags={3} perSwag={10} depth={0.55} seed={2} className="absolute inset-x-0 top-[86px] h-12 md:h-16" />
          <FairyLights swags={2} perSwag={12} depth={0.7} seed={4} className="absolute inset-x-[6%] top-[100px] h-16 opacity-70 md:h-24" />
          <GoldDust count={10} seed={13} x={[2, 98]} y={[25, 90]} className="md:hidden" />
          <GoldDust count={24} seed={17} x={[2, 98]} y={[20, 95]} className="hidden md:block" />
          <LightTree height={190} seed={3} className="absolute bottom-[6%] left-[4%] hidden lg:block" />
          <LightTree height={150} seed={8} className="absolute bottom-[6%] left-[13%] hidden opacity-80 xl:block" />
          <LightTree height={170} seed={6} className="absolute bottom-[6%] right-[10%] hidden lg:block" />
          <BalloonCluster scale={1.15} accent="flame" className="right-[7%] top-[22%] hidden md:block" />
          <BalloonCluster scale={0.7} accent="pearl" className="left-[3%] top-[30%] hidden xl:block" />
          <BalloonCluster scale={0.6} accent="flame" className="right-2 top-[150px] md:hidden" />
        </FxLayer>

        <div className="relative mx-auto w-full max-w-[1100px] px-6 pb-20 pt-40 text-center md:px-10 md:pt-44">
          {draft && (
            <p className="mx-auto mb-8 w-fit">
              <DraftPill>Preview draft · offers, dates and terms await owner approval</DraftPill>
            </p>
          )}
          <m.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.34em] text-champagne md:text-[12px]"
          >
            <span aria-hidden className="hairline-flame block w-10" />
            New Year 2027 · Lahore
            <span aria-hidden className="hairline-flame block w-10" />
          </m.p>
          <m.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-[44px] font-light uppercase leading-[0.98] tracking-[0.02em] text-ivory sm:text-7xl md:text-8xl"
          >
            The <span className="text-gold">2027</span>
            <span className="block">
              <em className="accent-serif normal-case tracking-normal">Celebration</em> Edit
            </span>
          </m.h1>
          <m.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-6 font-serif-display text-xl italic text-champagne md:text-2xl"
          >
            {CAMPAIGN.tagline}
          </m.p>
          <m.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="mx-auto mt-5 max-w-xl text-[15px] font-light leading-relaxed text-mist md:text-base"
          >
            A limited New Year invitation for new clients: exclusive booking privileges for weddings, private
            celebrations and corporate events confirmed early for 2027.
          </m.p>
          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              onClick={sendWhatsAppAdsConversion}
              data-lead-placement="campaign_hero"
              className="btn-flame inline-flex items-center gap-2.5 rounded-full px-9 py-4 text-[12px] font-medium uppercase tracking-[0.22em] hover:scale-[1.03]"
            >
              Enquire on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => scrollTo('privileges')}
              className="btn-ghost inline-flex items-center gap-2 rounded-full px-8 py-4 text-[12px] uppercase tracking-[0.22em]"
            >
              See the privileges <span aria-hidden>&darr;</span>
            </button>
          </m.div>
          <m.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-8 text-[11px] uppercase tracking-[0.24em] text-mist-dim"
          >
            Confirm by <span className="text-champagne">{deadline}</span>
            {left > 0 && <span className="text-mist-dim"> · {left} days left</span>}
            {draft && <span className="text-gold-hot"> · proposed date</span>}
          </m.p>
        </div>
      </section>

      {/* ---------- 2. Introduction ---------- */}
      <section className="relative px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <Reveal>
            <Eyebrow>The Edit</Eyebrow>
            <p className="mt-8 font-serif-display text-3xl leading-[1.25] text-ivory md:text-[42px]">
              A new year is where most celebrations begin: <em className="accent-serif">the date, the venue, the people</em> you want there.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="self-end">
            <p className="text-[15px] font-light leading-[1.9] text-mist md:text-base">
              The Celebration Edit is our New Year welcome to new clients: a small set of booking privileges built
              around the services our team already delivers across Lahore. Not a discount code, but priority, design and
              a little extra care for the celebrations you confirm early.
            </p>
            <p className="mt-6 text-[15px] font-light leading-[1.9] text-mist md:text-base">
              It runs for a limited time only, and every privilege is confirmed in writing when your booking is.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- 3. Exclusive booking privileges ---------- */}
      <section id="privileges" className="relative scroll-mt-28 px-6 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Exclusive booking privileges</Eyebrow>
              <h2 className="mt-6 font-display text-4xl font-light uppercase leading-tight text-ivory md:text-6xl">
                Three ways to <em className="accent-serif normal-case">begin 2027</em>
              </h2>
            </div>
            <DraftPill />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3 md:gap-6">
            {CAMPAIGN.privileges.map((p, i) => {
              const Icon = ICONS[p.id];
              return (
                <Reveal key={p.id} delay={i * 0.12}>
                  <article className="plate group relative flex h-full flex-col overflow-hidden rounded-md p-8 transition-transform duration-500 hover:-translate-y-1 md:p-9">
                    <span aria-hidden className="hairline-flame absolute inset-x-0 top-0" />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-3xl transition-opacity duration-700 group-hover:opacity-100 md:opacity-60"
                    />
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/25 text-gold">
                        <Icon aria-hidden className="h-[18px] w-[18px]" strokeWidth={1.4} />
                      </span>
                      <span className="font-display text-sm tracking-[0.2em] text-mist-dim">0{i + 1}</span>
                    </div>
                    <p className="mt-8 text-[11px] uppercase tracking-[0.26em] text-gold">{p.mechanism}</p>
                    <h3 className="mt-3 font-display text-2xl font-light leading-snug text-ivory">{p.title}</h3>
                    <p className="mt-4 flex-1 text-[14px] font-light leading-[1.8] text-mist">{p.body}</p>
                    {p.approval === 'proposed' && draft && (
                      <p className="mt-6 border-t border-dashed border-gold/30 pt-4 text-[12px] leading-relaxed text-gold-hot/90">
                        <span className="font-medium uppercase tracking-[0.14em]">To confirm: </span>
                        {p.needs}
                      </p>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- 4. Eligible celebrations ---------- */}
      <section className="relative border-y border-champagne/10 bg-ink-2 px-6 py-20 md:px-10 md:py-28">
        <FxLayer className="absolute inset-0">
          <GoldDust count={10} seed={29} x={[0, 100]} y={[5, 95]} className="opacity-60" />
        </FxLayer>
        <div className="relative mx-auto max-w-[1200px] md:grid md:grid-cols-[1fr_1.6fr] md:gap-16">
          <Reveal>
            <Eyebrow>Eligible celebrations</Eyebrow>
            <h2 className="mt-6 font-display text-3xl font-light uppercase leading-tight text-ivory md:text-5xl">
              For the events <em className="accent-serif normal-case">you plan this year</em>
            </h2>
            <div className="mt-6"><DraftPill /></div>
          </Reveal>
          <Reveal delay={0.12} className="mt-10 md:mt-2">
            <ul className="flex flex-wrap gap-3">
              {eligible.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-champagne/20 bg-ink/60 px-5 py-3 text-[13px] font-light text-cream transition-colors duration-300 hover:border-gold/70 hover:text-ivory"
                  >
                    <span aria-hidden className="h-1 w-1 rounded-full bg-gold" />
                    {s.title.replace(/ in Lahore$/, '')}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-xl text-[14px] font-light leading-relaxed text-mist">
              Planning a wedding week? Mehndi, baraat, nikkah and walima can be booked together as one celebration.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- 5. Why Baraka Events ---------- */}
      <section className="relative px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <Eyebrow>Why Baraka Events</Eyebrow>
            <h2 className="mt-6 max-w-3xl font-display text-3xl font-light uppercase leading-tight text-ivory md:text-5xl">
              Lahore celebrations, <em className="accent-serif normal-case">personally managed</em>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-champagne/10 bg-champagne/10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <Reveal key={w.k} delay={i * 0.08} className="bg-ink">
                <div className="h-full p-8">
                  <p className="font-display text-3xl font-light text-gold md:text-4xl">{w.k}</p>
                  <p className="mt-4 text-[14px] font-light leading-[1.8] text-mist">{w.v}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 6. Terms and deadline ---------- */}
      <section id="terms" className="relative px-6 pb-24 md:px-10 md:pb-32">
        <div className="plate mx-auto grid max-w-[1200px] gap-10 overflow-hidden rounded-md p-8 md:grid-cols-[1fr_1.4fr] md:gap-16 md:p-14">
          <Reveal>
            <Eyebrow>Booking deadline</Eyebrow>
            <p className="mt-6 text-[12px] uppercase tracking-[0.24em] text-mist-dim">Confirm your booking by</p>
            <p className="mt-2 font-display text-4xl font-light text-ivory md:text-5xl">{deadline}</p>
            <p className="mt-4 text-[13px] font-light leading-relaxed text-mist">
              The Celebration Edit closes at the end of that day, Pakistan time. It is not extended.
            </p>
            <div className="mt-6"><DraftPill>Proposed date</DraftPill></div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="flex flex-wrap items-center gap-4">
              <h2 className="font-display text-xl font-light uppercase tracking-[0.12em] text-ivory">Campaign terms</h2>
              <DraftPill>Proposed terms</DraftPill>
            </div>
            <ol className="mt-6 space-y-4">
              {CAMPAIGN.terms.map((t, i) => (
                <li key={t} className="flex gap-4 text-[14px] font-light leading-relaxed text-mist">
                  <span className="font-display text-sm text-gold">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ---------- 7. WhatsApp enquiry ---------- */}
      <section className="relative isolate overflow-hidden px-6 py-28 text-center md:px-10 md:py-40">
        <img
          src="/media/contact-candles.webp"
          alt=""
          aria-hidden
          loading="lazy"
          width={940}
          height={1672}
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/70 to-ink" />
        <FxLayer className="absolute inset-0 -z-[5]">
          <FairyLights swags={4} perSwag={8} depth={0.5} seed={31} className="absolute inset-x-0 top-0 h-12" />
          <GoldDust count={12} seed={37} x={[5, 95]} y={[20, 90]} />
        </FxLayer>
        <Reveal className="relative mx-auto max-w-2xl">
          <LightTree height={84} seed={19} className="mx-auto" />
          <h2 className="mt-6 font-display text-4xl font-light uppercase leading-tight text-ivory md:text-6xl">
            Your 2027 celebration <em className="accent-serif normal-case">starts with one message</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-[15px] font-light leading-relaxed text-mist">
            Send us your date, your venue if you have one and an expected guest count. We will reply within one
            business day.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              onClick={sendWhatsAppAdsConversion}
              data-lead-placement="campaign_final"
              className="btn-flame inline-flex items-center rounded-full px-10 py-4 text-[12px] font-medium uppercase tracking-[0.22em] hover:scale-[1.03]"
            >
              Enquire on WhatsApp
            </a>
            <a
              href={PHONE}
              data-lead-placement="campaign_final"
              className="btn-ghost inline-flex items-center rounded-full px-8 py-4 text-[12px] uppercase tracking-[0.22em]"
            >
              Call +92 313 9999039
            </a>
          </div>
          <p className="mt-8 text-[13px] text-mist-dim">
            Prefer to write?{' '}
            <Link to="/contact" className="gold-underline text-champagne">
              Use the contact form
            </Link>
          </p>
        </Reveal>
      </section>
    </main>
  );
}

/** Off (production before approval, after the end date, or switched off): the URL is a plain 404. */
export default function CelebrationEditRoute() {
  return isCampaignActive() ? <CelebrationEditPage /> : <NotFound />;
}
