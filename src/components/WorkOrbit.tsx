import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { OrbitApi } from '../lib/orbit';
import { useLenis } from '../lib/useLenis';
import { Seam } from './Dots';
import { Btn, Eyebrow, SmartLink, Arrow, ArrowLeft, Plus, ArrowUpRight } from './ui';

// Real Baraka Events productions from the approved gallery library, captioned as before.
const work = [
  { src: '/media/gallery/wedding-17.webp', alt: 'Stage under a ceiling of blush flowers and hanging crystal garlands with a lotus-pattern lit floor', tag: 'Walima reception', title: 'Arches and ambient light' },
  { src: '/media/showreel-3.webp', alt: 'Rows of hanging crystal chandeliers and bead curtains over a pink lounge beside a white aisle at night', tag: 'Baraat', title: 'The chandelier canopy' },
  { src: '/media/gallery/corporate-1.webp', alt: 'Event hall with red truss arches, LED screens and a circular central platform', tag: 'Corporate event', title: 'A branded LED stage' },
  { src: '/media/showreel-5.webp', alt: 'Pastel draped ceiling with tassels and fairy lights above pink velvet lounge sofas and parasols', tag: 'Mehndi night', title: 'Canopy and colour' },
  { src: '/media/gallery/celebration-4.webp', alt: 'White flower wall with a Happy Birthday neon sign between two pink balloon columns', tag: 'Private celebration', title: 'A birthday backdrop' },
  { src: '/media/gallery/corporate-2.webp', alt: 'Conference stage with a large LED screen, a branded lectern and a lit stage edge', tag: 'Corporate event', title: 'A conference stage' },
];
const SLOT = { title: 'Your event', tag: 'Could be next' };
const TOTAL = work.length + 1;
/** share of the pinned scroll spent on the title before the first screen arrives */
const LEAD = 0.14;
const pad = (n: number) => String(n).padStart(2, '0');

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function WorkOrbit() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const api = useRef<OrbitApi | null>(null);
  const navigate = useNavigate();
  const lenis = useLenis();
  const [orbit] = useState(() => typeof matchMedia !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches && supportsWebGL());
  const [active, setActive] = useState(0);
  const [empty, setEmpty] = useState(true);
  const [switching, setSwitching] = useState(false);
  const [pointing, setPointing] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef(0);
  const dragTimer = useRef(0);
  const scrollPos = useRef(0);

  // load three.js and build the ring once the section is close
  useEffect(() => {
    if (!orbit) return;
    const el = root.current!;
    let disposed = false;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || api.current) return;
      io.disconnect();
      const { createOrbit } = await import('../lib/orbit');
      if (disposed || !canvas.current) return;
      api.current = createOrbit(
        canvas.current,
        [...work.map((w) => ({ src: w.src })), { card: { title: `${SLOT.title}.`, sub: `${SLOT.tag}.` } }],
        {
          onHover(index, x, y) {
            setPointing(index !== null);
            const c = cursor.current;
            if (c) {
              c.style.transform = `translate(${x}px, ${y}px)`;
              c.classList.toggle('is-on', index !== null);
            }
          },
          onClick(index) {
            if (index === TOTAL - 1) {
              lenis?.scrollTo('#contact', { duration: 1.4 });
            } else navigate('/portfolio');
          },
          onDragDelta(d) {
            dragRef.current = d;
            setDragging(true);
            window.clearTimeout(dragTimer.current);
            dragTimer.current = window.setTimeout(() => setDragging(false), 200);
            onDrag();
          },
        }
      );
      api.current.setTarget(scrollPos.current);
    }, { rootMargin: '100% 0px' });
    io.observe(el);
    function onDrag() {
      const idx = Math.round(scrollPos.current + dragRef.current);
      setActive(Math.min(TOTAL - 1, Math.max(0, idx)));
    }
    return () => {
      disposed = true;
      io.disconnect();
      api.current?.destroy();
      api.current = null;
    };
  }, [orbit, navigate, lenis]);

  // scroll drives the ring
  useEffect(() => {
    if (!orbit) return;
    const el = root.current!;
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      // the stage is sticky, so its offsetTop moves while pinned: measure from the seam instead
      const lead = parseFloat(getComputedStyle(el).paddingTop) || 0;
      const r = el.getBoundingClientRect();
      const top = r.top + lead;
      const span = r.height - lead - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -top / span)) : 0;
      // the first stretch shows the title alone while the first screen swings in
      // from the right, then each screen takes the front in turn
      const pos = p < LEAD ? -2.4 * (1 - p / LEAD) : ((p - LEAD) / (1 - LEAD)) * (TOTAL - 1);
      scrollPos.current = pos;
      api.current?.setTarget(pos);
      setEmpty(p < LEAD * 0.7);
      const idx = Math.max(0, Math.round(pos + dragRef.current));
      const now = Math.min(TOTAL - 1, idx);
      if (now !== last) {
        last = now;
        setActive(now);
        setSwitching(false);
        requestAnimationFrame(() => setSwitching(true));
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
  }, [orbit]);

  // the arrows scroll the page to the neighbouring screen
  const step = (dir: 1 | -1) => {
    const el = root.current;
    if (!el) return;
    const lead = parseFloat(getComputedStyle(el).paddingTop) || 0;
    const next = Math.min(TOTAL - 1, Math.max(0, active + dir));
    dragRef.current = 0;
    const span = el.offsetHeight - lead - window.innerHeight;
    const p = LEAD + (next / (TOTAL - 1)) * (1 - LEAD);
    const y = el.getBoundingClientRect().top + window.scrollY + lead + p * span;
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const isSlot = active === TOTAL - 1;
  const now = isSlot ? SLOT : work[active];

  return (
    <section
      id="portfolio"
      ref={root}
      className={`work-orbit${orbit ? ' is-orbit' : ''}${empty ? ' is-empty' : ''}${switching ? ' is-switch' : ''}${pointing ? ' is-pointing' : ''}${dragging ? ' is-dragging' : ''}`}
      data-surface="light"
      data-seam=""
      aria-labelledby="work-heading"
    >
      <span id="gallery" style={{ position: 'absolute', top: 0 }} aria-hidden />
      <Seam from="#141414" />
      <div className="work-orbit__stage">
        <div className="grain" aria-hidden />
        <div className="work-orbit__top shell">
          <Eyebrow>Selected work</Eyebrow>
          <span className="work-orbit__counter counter" aria-hidden><b>{pad(active + 1)}</b>/{pad(TOTAL)}</span>
        </div>

        <h2 id="work-heading" className="work-orbit__title lines" data-reveal="">
          <span><span>Planned on paper.</span></span>{' '}
          <span><span className="gradient-text">Built in the room.</span></span>
        </h2>

        {orbit && (
          <>
            <canvas ref={canvas} className="work-orbit__canvas" aria-label="Selected work: drag or scroll to turn" role="img" data-runtime-only="" />
            <div ref={cursor} className="work-orbit__cursor" aria-hidden data-runtime-only=""><span>View</span></div>
            <div className="work-orbit__caption shell" data-runtime-only="">
              <div className="work-orbit__now" aria-live="polite">
                <span className="work__title">{now.title}</span>
                <span className="work__tag">{now.tag}</span>
              </div>
              <div className="work-orbit__nav">
                <button type="button" className="work-orbit__arrow" onClick={() => step(-1)} aria-label="Previous project" disabled={active === 0}><ArrowLeft /></button>
                <button type="button" className="work-orbit__arrow" onClick={() => step(1)} aria-label="Next project" disabled={isSlot}><Arrow /></button>
                {isSlot ? (
                  <Btn href="#contact" compact>Start your event</Btn>
                ) : (
                  <Btn href="/portfolio" compact>View the portfolio</Btn>
                )}
              </div>
            </div>
          </>
        )}

        <div className="work-orbit__list shell">
          <div className="work-grid work-grid--3">
            {work.map((w, i) => (
              <SmartLink key={w.src} to="/portfolio" className="work" data-reveal="" style={{ ['--d' as string]: i % 3 }}>
                <span className="work__media"><img src={w.src} alt={w.alt} loading="lazy" /><span className="work__go" aria-hidden><ArrowUpRight /></span></span>
                <span className="work__meta"><span className="work__title">{w.title}</span><span className="work__tag">{w.tag}</span></span>
              </SmartLink>
            ))}
            <SmartLink to="/#contact" className="work work--slot" data-reveal="">
              <span className="work__media"><span className="work__plus" aria-hidden><Plus /></span><span className="t-heading">{SLOT.title}. <span className="soft">{SLOT.tag}.</span></span></span>
              <span className="work__meta"><span className="work__title">Start your event</span><span className="work__tag">Free consultation</span></span>
            </SmartLink>
          </div>
          <p style={{ marginTop: 'var(--space-lg)', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <SmartLink to="/portfolio" className="link-arrow">Full portfolio <Arrow /></SmartLink>
            <SmartLink to="/gallery" className="link-arrow">Gallery <Arrow /></SmartLink>
          </p>
        </div>
      </div>
    </section>
  );
}
