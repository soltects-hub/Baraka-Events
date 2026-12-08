import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { OrbitApi } from '../lib/orbit';
import { useLenis } from '../lib/useLenis';
import { glideToSection } from '../lib/glide';
import { revealAllLazyMounts } from '../lib/lazyMountRegistry';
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
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const api = useRef<OrbitApi | null>(null);
  const navigate = useNavigate();
  const lenis = useLenis();
  const [orbit] = useState(() => typeof matchMedia !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches && supportsWebGL());
  const [active, setActive] = useState(0);
  const [empty, setEmpty] = useState(true);
  const [switching, setSwitching] = useState(0);
  const [pointing, setPointing] = useState(false);
  const [dragging, setDragging] = useState(false);
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  // load three.js and build the ring once the section is about a screen away
  useEffect(() => {
    if (!orbit) return;
    const el = root.current!;
    let disposed = false;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || api.current) return;
      io.disconnect();
      const { createOrbit } = await import('../lib/orbit');
      const compact = window.innerWidth < 768 || !matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (disposed || !canvas.current || !stage.current) return;
      api.current = createOrbit(
        el,
        stage.current,
        canvas.current,
        // phones get the 640px copies: the ring shows each photo at a few
        // hundred pixels there, and full-size photos cost long uploads to the GPU
        [...work.map((w) => ({ src: compact ? w.src.replace(/\.webp$/, '-640.webp') : w.src })), { card: { title: `${SLOT.title}.`, sub: `${SLOT.tag}.` } }],
        {
          onIndex(i) {
            setActive(i);
            setSwitching((n) => n + 1);
          },
          onEmpty: setEmpty,
          onPointing(on) {
            setPointing(on);
            cursor.current?.classList.toggle('is-on', on);
          },
          onDragging: setDragging,
          onPointer(x, y) {
            if (cursor.current) cursor.current.style.transform = `translate(${x}px, ${y}px)`;
          },
          onOpen(i) {
            if (i === TOTAL - 1) {
              revealAllLazyMounts();
              glideToSection(lenisRef.current, '#contact');
            }
            else navigate('/portfolio');
          },
        },
        () => lenisRef.current
      );
    }, { rootMargin: '120% 0px' });
    io.observe(el);
    return () => {
      disposed = true;
      io.disconnect();
      api.current?.destroy();
      api.current = null;
    };
  }, [orbit, navigate]);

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
      <div className="work-orbit__stage" ref={stage} tabIndex={-1}>
        <div className="grain" aria-hidden />
        <div className="work-orbit__top shell">
          <Eyebrow>Selected work</Eyebrow>
          <span className="work-orbit__counter counter" aria-hidden><b key={switching}>{pad(active + 1)}</b>/{pad(TOTAL)}</span>
        </div>

        <h2 id="work-heading" className="work-orbit__title lines" data-reveal="">
          <span><span>Planned on paper.</span></span>{' '}
          <span><span className="gradient-text">Built in the room.</span></span>
        </h2>

        {orbit && (
          <>
            <canvas ref={canvas} className="work-orbit__canvas" aria-hidden data-runtime-only="" />
            <div ref={cursor} className="work-orbit__cursor" aria-hidden data-runtime-only=""><span>View</span></div>
            <div className="work-orbit__caption shell" data-runtime-only="">
              <p className="work-orbit__now" aria-live="polite" key={switching}>
                <span className="work__title">{now.title}</span>
                <span className="work__tag">{now.tag}</span>
              </p>
              <div className="work-orbit__nav">
                <button type="button" className="work-orbit__arrow" onClick={() => api.current?.step(-1)} aria-label="Previous project"><ArrowLeft /></button>
                <button type="button" className="work-orbit__arrow" onClick={() => api.current?.step(1)} aria-label="Next project"><Arrow /></button>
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
