import { useEffect, useRef, type ReactNode } from 'react';
import { members } from '../lib/team';
import { Seam } from './Dots';
import { Btn, Eyebrow, SmartLink, Arrow } from './ui';

/* The statement, split into words; [accent] words fill to orange. */
const STATEMENT: [string, boolean?][] = [
  ['Baraka Events is an event planning and management company in Gulberg, Lahore.'],
  ['We plan a wedding’s mehndi, baraat, nikkah and walima as'],
  ['one continuous production,', true],
  ['not four separate bookings, and we run corporate events and private celebrations with'],
  ['the same team,', true],
  ['from the first meeting to the last guest leaving.'],
];

function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>('.w'));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      words.forEach((w) => w.classList.add('is-lit'));
      return;
    }
    let raf = 0;
    let lit = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // lit from when the paragraph's top reaches 85% of the screen until its bottom reaches 45%
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.4)));
      const n = Math.round(p * words.length);
      // only touch the words when the count changes (not on every scroll frame)
      if (n === lit) return;
      lit = n;
      words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  let k = 0;
  return (
    <p className="statement" ref={ref}>
      {STATEMENT.map(([text, accent], i) => (
        <span key={i}>
          {text.split(' ').map((word) => (
            <span key={k++} className={`w${accent ? ' w--accent' : ''}`}>{word} </span>
          ))}
        </span>
      ))}
    </p>
  );
}

/* line art, drawn in when the card scrolls in */
const art: Record<string, ReactNode> = {
  rings: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="28" r="11" /><circle cx="30" cy="28" r="11" /><path d="M14 9l4 6 4-6M18 15v2" />
    </svg>
  ),
  stage: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="8" width="36" height="20" rx="2" /><path d="M4 38h40M12 38v-6h24v6M24 28v4" /><path d="M18 18l4 3 8-6" />
    </svg>
  ),
  cake: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="26" width="32" height="14" rx="2" /><path d="M12 26v-6h24v6M24 20v-6M24 8c-2 2-2 4 0 6 2-2 2-4 0-6zM8 33c4 3 8-3 12 0s8 3 12 0 4-3 8 0" />
    </svg>
  ),
  cloche: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 34a16 16 0 0 1 32 0M4 34h40M6 38h36M24 14v4" /><circle cx="24" cy="12" r="2" />
    </svg>
  ),
};

const cards = [
  { n: '01', title: 'Weddings.', sub: 'Every function, one plan.', text: 'Mehndi, baraat, nikkah and walima planned together, so the design and the logistics stay consistent from the first night to the last.', link: { to: '/services/wedding-planning', text: 'Wedding planning' }, art: art.rings },
  { n: '02', title: 'Corporate events.', sub: 'Run to the minute.', text: 'Launches, summits and award nights across Lahore’s hotels and halls: stage design, AV, run-of-show timing and hospitality.', link: { to: '/services/corporate-events', text: 'Corporate events' }, art: art.stage },
  { n: '03', title: 'Private celebrations.', sub: 'Small list, more detail.', text: 'Birthdays, engagements, aqeeqahs and family mehfils, planned with the same attention for fifteen guests or a hundred and fifty.', link: { to: '/services/birthday-events', text: 'Private celebrations' }, art: art.cake },
  { n: '04', title: 'Catering.', sub: 'From our own kitchen.', text: 'Eight set menus from our kitchen, priced per person, planned with the rest of the run-of-show. Or we work with your family’s caterer.', link: { to: '/#menu', text: 'See the menus' }, art: art.cloche },
];

const functions = ['Mehndi', 'Baraat', 'Nikkah', 'Walima', 'Engagements', 'Birthdays', 'Corporate events', 'Product launches', 'Award nights', 'Venue booking', 'Stage & floral design', 'Lighting', 'Catering', 'Event management', 'Vendor coordination', 'Run-of-show'];

const Spark = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden><path d="M8 1l1.6 4.4L14 7 9.6 8.6 8 13 6.4 8.6 2 7l4.4-1.6z" /></svg>
);

export default function Approach() {
  const founder = members[0];
  return (
    <section id="about" className="section" data-surface="void" data-seam="">
      <Seam from="#ffffff" />
      <div className="shell">
        <div className="section__intro">
          <Eyebrow>Approach</Eyebrow>
          <h2 className="sr-only">How Baraka Events works</h2>
          <Statement />
        </div>

        <div className="bento" id="experiences">
          <article className="card bento__lead" id="team" data-reveal="">
            <div className="avatars">
              <span className="avatar"><img src={founder.image} alt={`${founder.name}, ${founder.role}`} width={128} height={128} loading="lazy" /></span>
              <span className="avatar avatar--logo"><img src="/media/logo.png" alt="" width={320} height={265} loading="lazy" /></span>
            </div>
            <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
              <h3 className="t-narrative" style={{ margin: 0 }}>One team. <span className="soft">From first call to the last guest.</span></h3>
              <p>
                {founder.name}, our {founder.role.toLowerCase()}, still reviews every production personally before it goes live, from stage layout to final vendor sign-off.
                Our design, production and client team carries it through on the day. See how we run{' '}
                <SmartLink to="/services/event-management" className="gold-underline" style={{ color: 'var(--ink)' }}>event management</SmartLink>.
              </p>
            </div>
            <div className="bento__foot">
              <Btn href="/about" variant="secondary">More about us</Btn>
              <SmartLink to="/team" className="link-arrow">Meet the team <Arrow /></SmartLink>
            </div>
          </article>

          {cards.map((c, i) => (
            <article key={c.n} className="card" data-reveal="" style={{ ['--d' as string]: i + 1 }}>
              <span className="card__num">{c.n}</span>
              <h3 className="t-heading" style={{ margin: 0 }}>{c.title} <span className="soft">{c.sub}</span></h3>
              <p>{c.text}</p>
              <SmartLink to={c.link.to} className="link-arrow card__link">{c.link.text} <Arrow /></SmartLink>
              <span className="card__art" aria-hidden>{c.art}</span>
            </article>
          ))}

          <article className="card bento__full" data-reveal="">
            <div className="section__head" style={{ margin: 0 }}>
              <h3 className="t-heading" style={{ margin: 0 }}>The functions. <span className="soft">Planned as one, not handed between vendors.</span></h3>
              <span className="counter"><b>{String(functions.length).padStart(2, '0')}</b> things we plan</span>
            </div>
            <div className="marquee" aria-label="What we plan">
              {[0, 1].map((copy) => (
                <ul key={copy} className="marquee__track" aria-hidden={copy === 1 || undefined} {...(copy === 1 ? { 'data-loop-clone': '' } : {})} style={{ listStyle: 'none', margin: 0 }}>
                  {functions.map((f) => (
                    <li key={f} className="chip"><Spark />{f}</li>
                  ))}
                </ul>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
