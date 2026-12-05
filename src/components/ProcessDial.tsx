import { useEffect, useRef, useState } from 'react';
import { stepIcons } from '../lib/dots';
import type { DotField } from '../lib/dots';
import { DotCanvas } from './Dots';
import { Eyebrow, SmartLink, Arrow } from './ui';
import { processSteps as steps } from '../lib/process';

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
    let drawn = '';
    // what was last written to each step, so unchanged values are not rewritten
    const written: Record<string, string>[] = steps.map(() => ({}));
    const put = (li: HTMLElement, i: number, prop: 'transform' | 'opacity' | 'filter' | 'visibility', value: string) => {
      if (written[i][prop] === value) return;
      written[i][prop] = value;
      li.style[prop] = value;
    };
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      // scroll anywhere else on the page leaves p pinned at 0 or 1: nothing
      // to redraw, so the dial costs nothing outside its own section
      const key = `${p}|${window.innerWidth}`;
      if (key === drawn) return;
      drawn = key;
      const s = p * (N - 1);
      const narrow = window.innerWidth < 1024;
      const angle = narrow ? 17 : 28;
      if (wheel.current) wheel.current.style.transform = `rotate(${(narrow ? 1 : -1) * s * angle}deg)`;
      stepRefs.current.forEach((li, i) => {
        if (!li) return;
        const d = i - s;
        const a = Math.abs(d);
        // opacity reaches 0 at a = 1/1.35: from there the step is hidden, so
        // the browser stops blurring a layer nobody can see
        const hidden = a >= 1 / 1.35;
        put(li, i, 'visibility', hidden ? 'hidden' : 'visible');
        if (written[i].aria !== String(a > 0.5)) {
          written[i].aria = String(a > 0.5);
          li.setAttribute('aria-hidden', written[i].aria);
        }
        // a hidden step keeps its last look; it is redrawn when it comes back
        if (hidden && written[i].transform) return;
        put(li, i, 'transform', `translateY(calc(-50% + ${(d * 38).toFixed(2)}vh))`);
        put(li, i, 'opacity', String(Math.max(0, 1 - a * 1.35).toFixed(3)));
        put(li, i, 'filter', a > 0.02 ? `blur(${Math.min(12, a * 10).toFixed(1)}px)` : 'none');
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
              fieldRef={(f) => {
                field.current = f;
                f?.prepare(stepIcons.slice(1));
              }}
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
