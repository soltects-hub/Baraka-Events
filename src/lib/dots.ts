/**
 * A field of square dots that form a shape on a grid, fly in, part around the
 * pointer and spring back, and can morph from one shape to the next. Written
 * for this site; used by the hero mark, the footer wordmark, the process
 * dial's step icons and the journal covers.
 *
 * Shapes are drawn with ordinary canvas calls onto an offscreen canvas at the
 * element's size; every grid point the drawing covers becomes a dot.
 */

export type ShapeDraw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

type Dot = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; a: number; ta: number };

export interface DotFieldOptions {
  /** grid step in CSS px (number or a function of the canvas width) */
  step?: number | ((w: number) => number);
  /** dot size as a fraction of the step */
  size?: number;
  /** css colour; defaults to the canvas's --dot-color or Baraka orange */
  color?: string;
  /** pointer repulsion radius in CSS px (0 = off) */
  repel?: number;
  /** how the dots arrive the first time */
  intro?: 'scatter' | 'rise' | 'none';
  /** draw once, never animate (journal covers, reduced motion) */
  still?: boolean;
}

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export class DotField {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private dots: Dot[] = [];
  private draw: ShapeDraw;
  private opts: Required<Omit<DotFieldOptions, 'color'>> & { color?: string };
  private w = 0;
  private h = 0;
  private dpr = 1;
  private raf = 0;
  private visible = false;
  private px = -9999;
  private py = -9999;
  private io?: IntersectionObserver;
  private ro?: ResizeObserver;
  private first = true;
  private color = '#ff960b';
  private still: boolean;
  // dot positions per shape at the current size: sampling draws the shape and
  // reads every pixel back, so a morph to a shape seen before costs nothing
  private sampled = new Map<ShapeDraw, { x: number; y: number }[]>();
  private sampledKey = '';
  private onMove = (e: PointerEvent) => {
    const r = this.canvas.getBoundingClientRect();
    this.px = e.clientX - r.left;
    this.py = e.clientY - r.top;
    this.kick();
  };
  private onLeave = () => {
    this.px = this.py = -9999;
    this.kick();
  };

  constructor(canvas: HTMLCanvasElement, draw: ShapeDraw, opts: DotFieldOptions = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.draw = draw;
    this.opts = { step: 6, size: 0.5, repel: 90, intro: 'scatter', still: false, ...opts };
    this.still = this.opts.still || reduced();
    this.ro = new ResizeObserver(() => this.layout());
    this.ro.observe(canvas);
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      if (this.visible) this.kick();
    });
    this.io.observe(canvas);
    if (this.opts.repel > 0 && !this.still) {
      const host = canvas.parentElement ?? canvas;
      host.addEventListener('pointermove', this.onMove, { passive: true });
      host.addEventListener('pointerleave', this.onLeave, { passive: true });
    }
    this.layout();
  }

  /** Replace the shape; the dots travel to it. */
  morph(draw: ShapeDraw) {
    this.draw = draw;
    this.retarget(false);
  }

  /** Work out the dots of shapes this field will morph to, while the page is idle. */
  prepare(draws: ShapeDraw[]) {
    const idle: (cb: () => void) => void =
      typeof requestIdleCallback === 'function' ? (cb) => requestIdleCallback(cb, { timeout: 2000 }) : (cb) => setTimeout(cb, 200);
    const queue = draws.slice();
    const next = () => {
      const d = queue.shift();
      if (!d) return;
      if (this.w >= 2 && this.h >= 2) this.sample(d);
      idle(next);
    };
    idle(next);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.io?.disconnect();
    this.ro?.disconnect();
    const host = this.canvas.parentElement ?? this.canvas;
    host.removeEventListener('pointermove', this.onMove);
    host.removeEventListener('pointerleave', this.onLeave);
  }

  private layout() {
    const r = this.canvas.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = r.width;
    this.h = r.height;
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    const css = getComputedStyle(this.canvas).getPropertyValue('--dot-color').trim();
    this.color = this.opts.color || css || '#ff960b';
    this.retarget(this.first);
    this.first = false;
  }

  private sample(draw: ShapeDraw = this.draw): { x: number; y: number }[] {
    const step = typeof this.opts.step === 'function' ? this.opts.step(this.w) : this.opts.step;
    const key = `${Math.ceil(this.w)}x${Math.ceil(this.h)}@${step}`;
    if (key !== this.sampledKey) {
      this.sampled.clear();
      this.sampledKey = key;
    }
    const known = this.sampled.get(draw);
    if (known) return known;
    const off = document.createElement('canvas');
    const W = Math.ceil(this.w);
    const H = Math.ceil(this.h);
    off.width = W;
    off.height = H;
    const c = off.getContext('2d', { willReadFrequently: true })!;
    c.fillStyle = '#000';
    c.strokeStyle = '#000';
    draw(c, W, H);
    const data = c.getImageData(0, 0, W, H).data;
    const pts: { x: number; y: number }[] = [];
    for (let y = step / 2; y < H; y += step) {
      for (let x = step / 2; x < W; x += step) {
        if (data[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 110) pts.push({ x, y });
      }
    }
    this.sampled.set(draw, pts);
    return pts;
  }

  private retarget(initial: boolean) {
    const pts = this.sample();
    const old = this.dots;
    const next: Dot[] = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const from = old.length ? old[i % old.length] : undefined;
      let x = p.x;
      let y = p.y;
      if (from) {
        x = from.x;
        y = from.y;
      } else if (initial && !this.still) {
        if (this.opts.intro === 'scatter') {
          const a = Math.random() * Math.PI * 2;
          const d = (0.35 + Math.random() * 0.6) * Math.max(this.w, this.h);
          x = p.x + Math.cos(a) * d;
          y = p.y + Math.sin(a) * d;
        } else if (this.opts.intro === 'rise') {
          y = p.y + this.h * (0.4 + Math.random() * 0.5);
        }
      }
      next.push({ x, y, vx: 0, vy: 0, tx: p.x, ty: p.y, a: from ? from.a : initial && !this.still ? 0 : 1, ta: 1 });
    }
    // dots that have nowhere to go fade out where they are
    for (let i = pts.length; i < old.length; i++) {
      const d = old[i];
      next.push({ ...d, tx: d.x, ty: d.y, ta: 0 });
    }
    this.dots = next;
    if (this.still) this.render();
    else this.kick();
  }

  private kick() {
    if (this.still) return this.render();
    if (!this.raf && this.visible) this.raf = requestAnimationFrame(this.tick);
  }

  private tick = () => {
    this.raf = 0;
    const R = this.opts.repel;
    let moving = false;
    const alive: Dot[] = [];
    for (const d of this.dots) {
      let fx = (d.tx - d.x) * 0.055;
      let fy = (d.ty - d.y) * 0.055;
      if (R > 0) {
        const dx = d.x - this.px;
        const dy = d.y - this.py;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < R * R) {
          const dist = Math.sqrt(dist2) || 1;
          const f = (1 - dist / R) * 5.5;
          fx += (dx / dist) * f;
          fy += (dy / dist) * f;
        }
      }
      d.vx = (d.vx + fx) * 0.8;
      d.vy = (d.vy + fy) * 0.8;
      d.x += d.vx;
      d.y += d.vy;
      d.a += (d.ta - d.a) * 0.08;
      if (Math.abs(d.vx) > 0.02 || Math.abs(d.vy) > 0.02 || Math.abs(d.ta - d.a) > 0.01) moving = true;
      if (d.ta > 0 || d.a > 0.02) alive.push(d);
    }
    this.dots = alive;
    this.render();
    if (moving && this.visible) this.raf = requestAnimationFrame(this.tick);
  };

  private render() {
    const { ctx, dpr } = this;
    const step = typeof this.opts.step === 'function' ? this.opts.step(this.w) : this.opts.step;
    const s = Math.max(1, step * this.opts.size);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.fillStyle = this.color;
    let lastA = -1;
    for (const d of this.dots) {
      const a = this.still ? d.ta : d.a;
      if (a < 0.02) continue;
      const qa = Math.round(a * 10) / 10;
      if (qa !== lastA) {
        ctx.globalAlpha = qa;
        lastA = qa;
      }
      ctx.fillRect(d.x - s / 2, d.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
  }
}

/* ── shapes ───────────────────────────────────────────────────────── */

/** A cusped Mughal arch with a full moon rising through it: the hero mark. */
export const archMark: ShapeDraw = (c, w, h) => {
  // landscape: from about a quarter down to just under the wordmark's cap line,
  // right of the copy; portrait (tablet): larger and higher, behind the copy
  const portrait = w / h < 0.9;
  const size = portrait ? Math.min(w * 0.6, h * 0.4) : Math.min(w * 0.52, h * 0.62);
  const cx = portrait ? w - size * 0.38 : Math.min(w - size * 0.36, w * 0.6 + size * 0.42);
  const base = portrait ? h * 0.7 : h * 0.885;
  const top = base - size * 1.08;
  const half = size * 0.42;
  const band = size * 0.13;
  const arch = (hw: number, topY: number) => {
    const p = new Path2D();
    const shoulder = base - (base - topY) * 0.52;
    p.moveTo(cx - hw, base);
    p.lineTo(cx - hw, shoulder);
    p.bezierCurveTo(cx - hw, shoulder - hw * 0.62, cx - hw * 0.34, topY + hw * 0.36, cx, topY);
    p.bezierCurveTo(cx + hw * 0.34, topY + hw * 0.36, cx + hw, shoulder - hw * 0.62, cx + hw, shoulder);
    p.lineTo(cx + hw, base);
    p.closePath();
    return p;
  };
  c.fill(arch(half, top));
  c.globalCompositeOperation = 'destination-out';
  c.fill(arch(half - band, top + band * 1.35));
  c.globalCompositeOperation = 'source-over';
  // the moon, sitting low inside the arch
  c.beginPath();
  c.arc(cx, base - size * 0.36, size * 0.2, 0, Math.PI * 2);
  c.fill();
  // a step at the threshold
  c.fillRect(cx - half - band * 0.6, base - band * 0.45, (half + band * 0.6) * 2, band * 0.45);
};

/** Text set in the site face, filling the box. */
export const textShape = (text: string, weight = 600): ShapeDraw => (c, w, h) => {
  let size = h * 0.95;
  c.font = `${weight} ${size}px "Overused Grotesk", Helvetica, Arial, sans-serif`;
  const m = c.measureText(text);
  size = Math.min(size, (size * w * 0.98) / m.width);
  c.font = `${weight} ${size}px "Overused Grotesk", Helvetica, Arial, sans-serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const fc = c as CanvasRenderingContext2D & { letterSpacing?: string };
  fc.letterSpacing = `${-0.04 * size}px`;
  c.fillText(text, w / 2, h * 0.53);
};

/* Step icons for the process dial, drawn thick so they read in dots. Each is
   centred in the box and sized off its shorter side. */
const icon = (fn: (c: CanvasRenderingContext2D, s: number) => void): ShapeDraw => (c, w, h) => {
  const s = Math.min(w, h) * 0.72;
  c.save();
  c.translate(w / 2 - s / 2, h / 2 - s / 2);
  c.lineWidth = s * 0.075;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  fn(c, s);
  c.restore();
};

export const stepIcons: ShapeDraw[] = [
  // 1 Discovery: two speech bubbles
  icon((c, s) => {
    c.beginPath();
    c.roundRect(s * 0.04, s * 0.1, s * 0.62, s * 0.44, s * 0.12);
    c.moveTo(s * 0.18, s * 0.54);
    c.lineTo(s * 0.12, s * 0.7);
    c.lineTo(s * 0.32, s * 0.54);
    c.stroke();
    c.beginPath();
    c.roundRect(s * 0.4, s * 0.42, s * 0.56, s * 0.38, s * 0.12);
    c.fill();
    c.beginPath();
    c.moveTo(s * 0.8, s * 0.78);
    c.lineTo(s * 0.88, s * 0.94);
    c.lineTo(s * 0.66, s * 0.78);
    c.fill();
  }),
  // 2 Concept & Design: a compass drawing an arc
  icon((c, s) => {
    c.beginPath();
    c.arc(s * 0.5, s * 0.14, s * 0.08, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.moveTo(s * 0.5, s * 0.2);
    c.lineTo(s * 0.2, s * 0.88);
    c.moveTo(s * 0.5, s * 0.2);
    c.lineTo(s * 0.8, s * 0.88);
    c.moveTo(s * 0.3, s * 0.62);
    c.quadraticCurveTo(s * 0.5, s * 0.72, s * 0.7, s * 0.62);
    c.stroke();
  }),
  // 3 Vendor Coordination: a hub and its connections
  icon((c, s) => {
    const pts = [[0.5, 0.5], [0.12, 0.18], [0.88, 0.2], [0.14, 0.84], [0.86, 0.82]];
    c.beginPath();
    for (const [x, y] of pts.slice(1)) {
      c.moveTo(s * 0.5, s * 0.5);
      c.lineTo(s * x, s * y);
    }
    c.stroke();
    pts.forEach(([x, y], i) => {
      c.beginPath();
      c.arc(s * x, s * y, s * (i === 0 ? 0.17 : 0.1), 0, Math.PI * 2);
      c.fill();
    });
  }),
  // 4 Production: a run-of-show sheet with ticks
  icon((c, s) => {
    c.beginPath();
    c.roundRect(s * 0.16, s * 0.06, s * 0.68, s * 0.88, s * 0.08);
    c.stroke();
    c.fillRect(s * 0.36, s * 0.02, s * 0.28, s * 0.12);
    for (let i = 0; i < 3; i++) {
      const y = s * (0.32 + i * 0.2);
      c.beginPath();
      c.moveTo(s * 0.28, y);
      c.lineTo(s * 0.34, y + s * 0.05);
      c.lineTo(s * 0.44, y - s * 0.05);
      c.moveTo(s * 0.52, y);
      c.lineTo(s * 0.72, y);
      c.stroke();
    }
  }),
  // 5 The Event: a burst of celebration
  icon((c, s) => {
    const cx = s / 2;
    const cy = s / 2;
    c.beginPath();
    for (let i = 0; i < 16; i++) {
      const r = i % 2 ? s * 0.2 : s * 0.48;
      const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
      c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    c.closePath();
    c.fill();
    c.globalCompositeOperation = 'destination-out';
    c.beginPath();
    c.arc(cx, cy, s * 0.11, 0, Math.PI * 2);
    c.fill();
    c.globalCompositeOperation = 'source-over';
  }),
];

/**
 * The seam: the surface above breaks into a dither of square dots over the
 * top of the next one. Ordered (Bayer) dither with a little noise; drawn once
 * per size.
 */
export function drawSeam(canvas: HTMLCanvasElement, color: string, cell = 6) {
  const r = canvas.getBoundingClientRect();
  if (r.width < 2) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(r.width * dpr);
  canvas.height = Math.round(r.height * dpr);
  const c = canvas.getContext('2d')!;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, r.width, r.height);
  c.fillStyle = color;
  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const cols = Math.ceil(r.width / cell);
  const rows = Math.ceil(r.height / cell);
  for (let j = 0; j < rows; j++) {
    const t = 1 - j / rows; // 1 at the top, 0 at the bottom
    const density = Math.pow(t, 1.6);
    for (let i = 0; i < cols; i++) {
      const th = (bayer[(j % 4) * 4 + (i % 4)] + 0.5) / 16;
      if (density + (rnd() - 0.5) * 0.35 > th) c.fillRect(i * cell, j * cell, cell, cell);
    }
  }
}
