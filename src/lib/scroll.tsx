import { useCallback, useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import Lenis from 'lenis';
import { LenisContext } from './useLenis';

/** Mouse and trackpad devices get the eased wheel; phones and tablets scroll natively. */
const finePointer = () => typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafId = useRef<number>(0);
  const listeners = useRef(new Set<() => void>());

  const subscribe = useCallback((onStoreChange: () => void) => {
    listeners.current.add(onStoreChange);
    return () => listeners.current.delete(onStoreChange);
  }, []);
  const getSnapshot = useCallback(() => lenisRef.current, []);

  const lenis = useSyncExternalStore(subscribe, getSnapshot);

  useEffect(() => {
    const fine = finePointer();
    // The reference's settings: each wheel step eases out over 1.15s on an
    // exponential curve. It answers a step sooner than the old lerp (0.085)
    // and comes to a clean stop instead of creeping. With reduced motion
    // Lenis stops smoothing on its own.
    //
    // On touch screens Lenis only runs the programmatic glides (menu links,
    // anchors). Its wheel/touch listeners are registered non-passive, which
    // makes the browser wait for the main thread before it moves the page
    // under the finger, so there they go on a detached element that never
    // receives events: touch scrolling stays native and off the main thread.
    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      ...(fine ? {} : { eventsTarget: document.createElement('div') }),
    });
    lenisRef.current = instance;
    if (fine) delete document.documentElement.dataset.scroll;
    else document.documentElement.dataset.scroll = 'native';
    listeners.current.forEach((notify) => notify());

    let cleanup: () => void;
    if (fine) {
      const raf = (time: number) => {
        instance.raf(time);
        rafId.current = requestAnimationFrame(raf);
      };
      rafId.current = requestAnimationFrame(raf);
      cleanup = () => cancelAnimationFrame(rafId.current);
    } else {
      // no per-frame loop while nothing is gliding: it runs for the length of
      // a programmatic scroll, then lets the page go idle
      const raf = (time: number) => {
        instance.raf(time);
        rafId.current = instance.isScrolling === 'smooth' ? requestAnimationFrame(raf) : 0;
      };
      const scrollTo = instance.scrollTo.bind(instance);
      instance.scrollTo = (...args: Parameters<Lenis['scrollTo']>) => {
        scrollTo(...args);
        if (!rafId.current && instance.isScrolling === 'smooth') {
          instance.time = 0; // the first frame after a pause must not count the pause
          rafId.current = requestAnimationFrame(raf);
        }
      };
      // a finger on the screen takes over from a glide in progress, as Lenis's
      // own touch handling did (passive: it never holds up the scroll)
      const takeOver = () => {
        if (instance.isScrolling === 'smooth' && !instance.isStopped) {
          instance.stop();
          instance.start();
        }
      };
      window.addEventListener('touchmove', takeOver, { passive: true });
      cleanup = () => {
        window.removeEventListener('touchmove', takeOver);
        cancelAnimationFrame(rafId.current);
        rafId.current = 0;
        delete document.documentElement.dataset.scroll;
      };
    }

    return () => {
      cleanup();
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
