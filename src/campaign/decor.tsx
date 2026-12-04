import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react';

/* Decorative, aria-hidden SVG/CSS pieces for the 2027 Celebration Edit.
   No images, no canvas, no JS animation loop: everything moves with CSS. */

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** small deterministic PRNG so server snapshot and client agree and nothing jumps */
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A string of warm fairy lights draped in `swags` shallow curves across its box.
 * Bulbs are HTML dots placed on the curve, so they stay round at any width.
 */
export function FairyLights({
  swags = 3,
  perSwag = 9,
  depth = 0.62,
  className = '',
  style,
  seed = 7,
}: {
  swags?: number;
  perSwag?: number;
  /** how far each swag hangs, as a share of the box height */
  depth?: number;
  className?: string;
  style?: CSSProperties;
  seed?: number;
}) {
  const r = rng(seed);
  const top = 4;
  const low = top + depth * 92;
  const ctrl = top + 2 * (low - top); // quadratic control point that makes the curve bottom out at `low`
  const w = 1000 / swags;
  let d = `M0 ${top}`;
  const bulbs: { x: number; y: number; tw: boolean; dur: number; delay: number }[] = [];
  for (let s = 0; s < swags; s++) {
    const x0 = s * w;
    const x1 = x0 + w;
    d += ` Q${x0 + w / 2} ${ctrl} ${x1} ${top}`;
    for (let i = 0; i < perSwag; i++) {
      const t = (i + 0.5) / perSwag;
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * (x0 + w / 2) + t * t * x1;
      const y = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * ctrl + t * t * top;
      bulbs.push({ x, y, tw: r() < 0.45, dur: 3 + r() * 4, delay: r() * 6 });
    }
  }
  return (
    <div aria-hidden className={`fx-strand ${className}`} style={style}>
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none">
        <path d={d} fill="none" stroke="rgba(230,197,138,0.42)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      {bulbs.map((b, i) => (
        <span
          key={i}
          className="fx-bulb"
          data-tw={b.tw ? '' : undefined}
          style={{ left: `${b.x / 10}%`, top: `${b.y}%`, '--d': `${b.dur.toFixed(2)}s`, '--delay': `${b.delay.toFixed(2)}s` } as Vars}
        />
      ))}
    </div>
  );
}

/** Soft golden particles rising slowly inside an absolutely-positioned box. */
export function GoldDust({
  count = 14,
  seed = 3,
  x = [0, 100],
  y = [10, 95],
  className = '',
}: {
  count?: number;
  seed?: number;
  x?: [number, number];
  y?: [number, number];
  className?: string;
}) {
  const r = rng(seed);
  return (
    <div aria-hidden className={`absolute inset-0 ${className}`}>
      {Array.from({ length: count }, (_, i) => {
        const size = 3 + r() * 5;
        return (
          <span
            key={i}
            className="fx-dust"
            style={{
              left: `${x[0] + r() * (x[1] - x[0])}%`,
              top: `${y[0] + r() * (y[1] - y[0])}%`,
              width: size,
              height: size,
              '--d': `${(8 + r() * 7).toFixed(2)}s`,
              '--delay': `${(r() * 9).toFixed(2)}s`,
              '--dx': `${(r() * 30 - 15).toFixed(1)}px`,
              '--o': (0.45 + r() * 0.5).toFixed(2),
            } as Vars}
          />
        );
      })}
    </div>
  );
}

const BALLOON_TONES = {
  gold: ['#fff0c8', '#f2c46b', '#a8762a'],
  champagne: ['#fffaf0', '#ead2a4', '#a88550'],
  pearl: ['#ffffff', '#eee8de', '#a9a092'],
  flame: ['#ffdcaa', '#ff9d1f', '#b86205'],
} as const;

export type BalloonTone = keyof typeof BALLOON_TONES;

/** One satin balloon on a ribbon, bobbing gently. Size is the balloon's width in px. */
export function Balloon({
  tone,
  size,
  style,
  duration = 8,
  delay = 0,
  string = 1,
}: {
  tone: BalloonTone;
  size: number;
  style?: CSSProperties;
  duration?: number;
  delay?: number;
  /** ribbon length multiplier */
  string?: number;
}) {
  const id = useId().replace(/:/g, '');
  const [hi, mid, lo] = BALLOON_TONES[tone];
  const h = 72 + 48 * string;
  return (
    <svg
      aria-hidden
      viewBox={`0 0 60 ${h}`}
      width={size}
      height={(size * h) / 60}
      className="fx-balloon"
      style={{ ...style, '--d': `${duration}s`, '--delay': `${delay}s` } as Vars}
    >
      <defs>
        <radialGradient id={`b${id}`} cx="0.36" cy="0.3" r="0.75">
          <stop offset="0" stopColor={hi} />
          <stop offset="0.45" stopColor={mid} />
          <stop offset="1" stopColor={lo} />
        </radialGradient>
      </defs>
      <path
        d={`M30 70 C30 ${80 + 10 * string} 24 ${88 + 14 * string} 31 ${96 + 20 * string} S28 ${108 + 30 * string} 30 ${h}`}
        fill="none"
        stroke="rgba(230,197,138,0.55)"
        strokeWidth="0.8"
      />
      <path d="M30 2C47 2 58 16 58 33 58 52 42 67 30 69 18 67 2 52 2 33 2 16 13 2 30 2Z" fill={`url(#b${id})`} />
      <path d="M27.5 68.5h5l-1.5 3.5h-2z" fill={lo} />
      <ellipse cx="20" cy="20" rx="6" ry="9.5" transform="rotate(-28 20 20)" fill="#fff" opacity="0.38" />
      <ellipse cx="44" cy="46" rx="3" ry="7" transform="rotate(30 44 46)" fill="#fff" opacity="0.12" />
    </svg>
  );
}

/** A small cluster of three balloons — gold, champagne and one pearl or flame accent. */
export function BalloonCluster({ scale = 1, accent = 'pearl' as BalloonTone, className = '', style }: {
  scale?: number;
  accent?: BalloonTone;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div aria-hidden className={`absolute ${className}`} style={{ width: 120 * scale, height: 190 * scale, ...style }}>
      <Balloon tone="champagne" size={44 * scale} duration={9} delay={-2} string={1.2} style={{ left: 0, top: 26 * scale }} />
      <Balloon tone="gold" size={52 * scale} duration={7.5} delay={-5} string={1.1} style={{ left: 34 * scale, top: 0 }} />
      <Balloon tone={accent} size={40 * scale} duration={8.5} delay={-1} string={0.9} style={{ left: 74 * scale, top: 40 * scale }} />
    </div>
  );
}

/**
 * A refined "tree of light": a slim cone of gold wire wound with warm bulbs and a
 * four-point star — a New Year light sculpture rather than a cartoon tree.
 */
export function LightTree({ height = 150, className = '', style, seed = 11 }: {
  height?: number;
  className?: string;
  style?: CSSProperties;
  seed?: number;
}) {
  const id = useId().replace(/:/g, '');
  const r = rng(seed);
  const top = 26;
  const base = 150;
  const levels = 7;
  const pts: [number, number][] = [];
  for (let i = 0; i <= levels; i++) {
    const y = top + ((base - top) * i) / levels;
    const half = 4 + (i / levels) * 34;
    pts.push([i % 2 ? 50 + half : 50 - half, y]);
  }
  let wire = `M50 ${top}`;
  pts.forEach(([x, y], i) => {
    if (i === 0) return;
    const [px, py] = pts[i - 1];
    wire += ` Q${(px + x) / 2} ${(py + y) / 2 + 7} ${x} ${y}`;
  });
  const bulbs = pts.slice(1).flatMap(([x, y], i) => {
    const [px, py] = pts[i];
    return [0.25, 0.5, 0.75].map((t) => [px + (x - px) * t, py + (y - py) * t + 7 * 2 * t * (1 - t)] as [number, number]);
  });
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 170"
      height={height}
      width={(height * 100) / 170}
      className={`fx-tree ${className}`}
      style={{ filter: 'drop-shadow(0 0 10px rgba(255,170,60,0.35))', ...style }}
    >
      <defs>
        <radialGradient id={`g${id}`}>
          <stop offset="0" stopColor="#ffcf86" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff960b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`w${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6dca6" />
          <stop offset="1" stopColor="#a8763a" />
        </linearGradient>
      </defs>
      {/* the cone's faint silhouette */}
      <path d={`M50 ${top} L88 ${base} M50 ${top} L12 ${base}`} stroke="rgba(230,197,138,0.18)" strokeWidth="0.6" fill="none" />
      <path d={wire} fill="none" stroke={`url(#w${id})`} strokeWidth="0.9" strokeLinecap="round" />
      {bulbs.map(([x, y], i) => (
        <g key={i} className="fx-tree-bulb" style={{ '--d': `${(2.8 + r() * 3).toFixed(2)}s`, '--delay': `${(r() * 5).toFixed(2)}s` } as Vars}>
          <circle cx={x} cy={y} r="5" fill={`url(#g${id})`} />
          <circle cx={x} cy={y} r="1.5" fill="#fff1d2" />
        </g>
      ))}
      {/* stand */}
      <path d={`M50 ${base} V160 M40 161 H60`} stroke="#a8763a" strokeWidth="1.2" strokeLinecap="round" />
      {/* star */}
      <g className="fx-star">
        <circle cx="50" cy="18" r="10" fill={`url(#g${id})`} />
        <path d="M50 8c.5 5 4.5 9.4 9.6 10-5.1.6-9.1 5-9.6 10-.5-5-4.5-9.4-9.6-10 5.1-.6 9.1-5 9.6-10z" fill="#ffd58a" />
      </g>
    </svg>
  );
}

/**
 * Wrapper for a block of decorations: aria-hidden, no pointer events, and every
 * animation inside pauses while the block is off screen.
 */
export function FxLayer({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => el.setAttribute('data-live', String(e.isIntersecting)));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} aria-hidden className={`fx-layer ${className}`} style={style}>
      {children}
    </div>
  );
}
