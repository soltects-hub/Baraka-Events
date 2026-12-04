import { useEffect } from 'react';

/**
 * The cursor halo: the site's 4px dot grid worn round the pointer and dragged
 * behind it. The pointer lays a stamp every few px of travel; each stamp is a
 * soft disc that shrinks and weakens as it ages. Every grid cell takes the
 * strongest stamp over it minus a fixed per-cell threshold, so the head is
 * dense and the tail thins out into single 2px dots before it disappears.
 * Drawn white with mix-blend-mode: difference, so the one canvas stays a
 * faint trace on light and dark surfaces alike. The system cursor is kept.
 *
 * Mouse only (fine pointer with hover); off for touch and reduced motion.
 * The loop sleeps as soon as the last stamp has aged out, and the canvas is
 * taken out of rendering until the pointer moves again: a full-screen blend
 * layer costs the browser a pass over the whole page on every scroll frame,
 * even while it is empty.
 */
const GRID = 4; // the site's dot grid
const RADIUS = 40; // px radius of a fresh stamp
const LIFE = 750; // ms a stamp takes to dissolve
const SPACING = 6; // px of travel between stamps
const MAX_STAMPS = 90;
const ALPHA = 0.22;

const noise = (x: number, y: number) => {
  const v = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

export default function CursorHalo() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.className = 'cursor-halo';
    canvas.setAttribute('data-runtime-only', '');
    canvas.style.display = 'none';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      canvas.remove();
      return;
    }

    type Stamp = { x: number; y: number; born: number };
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let field = new Float32Array(0);
    const touched: number[] = [];
    const stamps: Stamp[] = [];
    let last: { x: number; y: number } | null = null;
    let raf = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      cols = Math.ceil(window.innerWidth / GRID) + 1;
      rows = Math.ceil(window.innerHeight / GRID) + 1;
      field = new Float32Array(cols * rows);
    };
    resize();

    const frame = (now: number) => {
      raf = 0;
      while (stamps.length && now - stamps[0].born >= LIFE) stamps.shift();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (!stamps.length) {
        canvas.style.display = 'none';
        return;
      }

      // splat every stamp into the grid, keeping the strongest per cell
      for (const st of stamps) {
        const k = 1 - (now - st.born) / LIFE;
        const r = RADIUS * (0.3 + 0.7 * k);
        const strength = k * k;
        const c0 = Math.max(0, Math.floor((st.x - r) / GRID));
        const c1 = Math.min(cols - 1, Math.floor((st.x + r) / GRID));
        const r0 = Math.max(0, Math.floor((st.y - r) / GRID));
        const r1 = Math.min(rows - 1, Math.floor((st.y + r) / GRID));
        for (let cy = r0; cy <= r1; cy++) {
          for (let cx = c0; cx <= c1; cx++) {
            const d = Math.hypot(cx * GRID + GRID / 2 - st.x, cy * GRID + GRID / 2 - st.y) / r;
            if (d >= 1) continue;
            const v = strength * (1 - d);
            const i = cy * cols + cx;
            if (field[i] === 0) touched.push(i);
            if (v > field[i]) field[i] = v;
          }
        }
      }

      // falloff minus a per-cell threshold: dense head, thinning tail
      ctx.globalAlpha = ALPHA;
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      for (const i of touched) {
        const x = (i % cols) * GRID;
        const y = Math.floor(i / cols) * GRID;
        const v = field[i] * 1.35 - noise(x, y) * 0.6;
        field[i] = 0;
        if (v <= 0) continue;
        const s = v >= 0.7 ? 3 : 2;
        ctx.rect(x, y, s, s);
      }
      touched.length = 0;
      ctx.fill();
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const x = e.clientX;
      const y = e.clientY;
      const now = performance.now();
      if (!last) {
        last = { x, y };
        stamps.push({ x, y, born: now });
      } else {
        // lay stamps evenly along the path, so a fast flick stays unbroken
        const dx = x - last.x;
        const dy = y - last.y;
        const dist = Math.hypot(dx, dy);
        const n = Math.floor(dist / SPACING);
        for (let s = 1; s <= n; s++) {
          const f = (s * SPACING) / dist;
          stamps.push({ x: last.x + dx * f, y: last.y + dy * f, born: now });
        }
        if (n) last = stamps[stamps.length - 1];
      }
      // a resting pointer keeps its head fresh, then lets it dissolve
      const head = stamps[stamps.length - 1];
      if (head) head.born = now;
      if (stamps.length > MAX_STAMPS) stamps.splice(0, stamps.length - MAX_STAMPS);
      if (!raf) {
        canvas.style.display = '';
        raf = requestAnimationFrame(frame);
      }
    };
    const onLeave = () => {
      last = null;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      canvas.remove();
    };
  }, []);
  return null;
}
