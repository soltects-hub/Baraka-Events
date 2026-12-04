import { useEffect, useRef, useState } from 'react';
import { stepIcons } from '../lib/dots';
import type { DotField } from '../lib/dots';
import { DotCanvas } from './Dots';
import { Eyebrow, SmartLink, Arrow } from './ui';

// Baraka's own five steps (unchanged from the previous process section).
const steps = [
  { title: 'Discovery', text: 'A first conversation about your guest count, budget range, dates and what you actually want the day to feel like. This shapes everything that follows.', pills: ['Guest count', 'Budget range', 'Dates', 'The feel of the day'], link: { to: '/#contact', text: 'Book a consultation' } },
  { title: 'Concept & Design', text: 'We put together a design direction for the space: layout, florals, lighting, stage and table setup. You see and approve it before any vendor is booked.', pills: ['Layout', 'Florals', 'Lighting', 'Stage'], link: { to: '/services/event-decoration', text: 'Design & decor' } },
  { title: 'Vendor Coordination', text: 'We bring in caterers, musicians, decor teams and technicians from our own network, or work with vendors you already trust and hold them to the same brief.', pills: ['Caterers', 'Musicians', 'Decor teams', 'Technicians'] },
  { title: 'Production', text: 'A detailed run-of-show with timings and backup plans. Rehearsals, load-ins and technical checks happen before the event, not during it.', pills: ['Run-of-show', 'Rehearsals', 'Load-ins', 'Technical checks'], link: { to: '/services/event-management', text: 'Event management' } },
  { title: 'The Event', text: 'On the day, our team handles vendor calls, timing and problem-solving so you do not have to. You attend your own event as a guest, not a project manager.', pills: ['Vendor calls', 'Timing', 'Problem-solving'], link: { to: '/portfolio', text: 'See our work' } },
];

const N = steps.length;
const pad = (n: number) => String(n).padStart(2, '0');

export default function ProcessDial() {
  const root = useRef<HTMLElement>(null);
  const wheel = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const field = useRef<DotField | null>(null);
  const [dial] = useState(() => typeof matchMedia !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!dial) return;
    const el = root.current!;
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      const s = p * (N - 1);
      const narrow = window.innerWidth < 1024;
      const angle = narrow ? 17 : 28;
      if (wheel.current) wheel.current.style.transform = `rotate(${(narrow ? 1 : -1) * s * angle}deg)`;
      stepRefs.current.forEach((li, i) => {
        if (!li) return;
        const d = i - s;
        const a = Math.abs(d);
        li.style.transform = `translateY(calc(-50% + ${d * 38}vh))`;
        li.style.opacity = String(Math.max(0, 1 - a * 1.35));
        li.style.filter = a > 0.02 ? `blur(${Math.min(12, a * 10)}px)` : 'none';
        li.style.visibility = a > 0.95 ? 'hidden' : 'visible';
        li.setAttribute('aria-hidden', a > 0.5 ? 'true' : 'false');
      });
      const now = Math.round(s);
      if (now !== last) {
        last = now;
        setActive(now);
        field.current?.morph(stepIcons[now]);
      }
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
  }, [dial]);

  return (
    <section id="process" ref={root} className={`pdial${dial ? ' is-dial' : ''}`} data-surface="void" aria-labelledby="process-heading">
      <div className="pdial__stage">
        <div className="pdial__top shell">
          <Eyebrow>How it works</Eyebrow>
          <h2 id="process-heading" className="pdial__heading">From first call to the event.</h2>
          <span className="pdial__counter counter" aria-hidden><b>{pad(active + 1)}</b> / {pad(N)}</span>
        </div>

        {dial && (
          <>
            <div className="pdial__dial" aria-hidden data-runtime-only="">
              <div className="pdial__ring" />
              <div className="pdial__wheel" ref={wheel}>
                {steps.map((_, i) => (
                  <div key={i} className={`pdial__num${i === active ? ' is-active' : ''}`} style={{ ['--i' as string]: i }}>
                    <span><i />{pad(i + 1)}</span>
                  </div>
                ))}
              </div>
            </div>
            <DotCanvas
              shape={stepIcons[0]}
              className="pdial__particles"
              style={{ ['--dot-color' as string]: '#ff960b' }}
              options={{ step: (w) => (w < 700 ? 6 : 8), size: 0.5, repel: 80, intro: 'scatter' }}
              fieldRef={(f) => { field.current = f; }}
            />
          </>
        )}

        <ol className="pdial__steps">
          {steps.map((st, i) => (
            <li key={st.title} className="pdial__step" ref={(el) => { stepRefs.current[i] = el; }} data-runtime-style="">
              <span className="pdial__label">Step {pad(i + 1)}</span>
              <h3 className="t-display" style={{ margin: 0 }}>{st.title}</h3>
              <p>{st.text}</p>
              <ul className="pills" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {st.pills.map((p) => <li key={p} className="pill">{p}</li>)}
              </ul>
              {st.link && <SmartLink to={st.link.to} className="link-arrow" tabIndex={dial && i !== active ? -1 : undefined}>{st.link.text} <Arrow /></SmartLink>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
