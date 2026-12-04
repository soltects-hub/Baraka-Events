import type Lenis from 'lenis';

/**
 * Room for the floating header (--header-h: two gutters plus the 3rem pill), so a
 * section lands below it. The gutter is clamp(1.5rem, 1.0628rem + 1.7937vw, 3rem).
 */
export const navOffset = () => {
  if (typeof window === 'undefined') return 96;
  const gutter = Math.min(48, Math.max(24, 17.0048 + 0.017937 * window.innerWidth));
  return Math.round(gutter * 2 + 48) - 16;
};

const GIVE_UP = 6000; // ms: never keep steering longer than this
const STEADY = 250; // ms on target, with the page no longer growing, before letting go

let cancelCurrent: (() => void) | null = null;

/**
 * Glide to a section and keep aiming at it on the way. Sections that are still
 * loading grow the page while the glide travels and push the target down; a
 * glide aimed once at the click lands short. This one re-reads the target every
 * frame and steers towards where it is now, so it lands under the header in a
 * single movement. The visitor's own wheel, touch or keys take over at once.
 *
 * Without Lenis (or with reduced motion, where Lenis jumps) the same steering
 * runs with instant jumps.
 */
export function glideToSection(lenis: Lenis | null, selector: string) {
  cancelCurrent?.();
  let raf = 0;
  let aim = Number.NEGATIVE_INFINITY;
  let height = -1;
  let steadySince = 0;
  const started = performance.now();

  const stop = () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('wheel', stop);
    window.removeEventListener('touchstart', stop);
    window.removeEventListener('keydown', stop);
    if (cancelCurrent === stop) cancelCurrent = null;
  };

  const tick = (now: number) => {
    const el = document.querySelector<HTMLElement>(selector);
    if (el) {
      const y = Math.max(0, Math.round(window.scrollY + el.getBoundingClientRect().top - navOffset()));
      // Lenis re-measures the page on a debounce; right after a route change it
      // still clamps to the previous page's height and would stop the glide there
      const reachable = Math.min(y, document.documentElement.scrollHeight - window.innerHeight);
      if (lenis && lenis.limit < reachable - 1) {
        lenis.resize();
        aim = Number.NEGATIVE_INFINITY;
      }
      if (Math.abs(y - aim) > 1) {
        aim = y;
        // lerp (not a fixed duration) so a new aim continues the same motion
        // instead of restarting the easing; duration 0 turns the default off
        if (lenis) lenis.scrollTo(y, { lerp: 0.1, duration: 0, force: true });
        else window.scrollTo(0, y);
      }
      const h = document.documentElement.scrollHeight;
      const there = Math.abs(window.scrollY - aim) < 2 || window.scrollY >= h - window.innerHeight - 1;
      if (!there || h !== height) steadySince = now;
      height = h;
      if (now - steadySince > STEADY) return stop();
    }
    if (now - started > GIVE_UP) return stop();
    raf = requestAnimationFrame(tick);
  };

  cancelCurrent = stop;
  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });
  window.addEventListener('keydown', stop);
  raf = requestAnimationFrame(tick);
  return stop;
}
