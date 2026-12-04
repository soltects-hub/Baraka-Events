import { useCallback, useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import Lenis from 'lenis';
import { LenisContext } from './useLenis';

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
    // The reference's settings: each wheel step eases out over 1.15s on an
    // exponential curve. It answers a step sooner than the old lerp (0.085)
    // and comes to a clean stop instead of creeping. Touch stays native, and
    // with reduced motion Lenis stops smoothing on its own.
    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = instance;
    listeners.current.forEach((notify) => notify());

    const raf = (time: number) => {
      instance.raf(time);
      rafId.current = requestAnimationFrame(raf);
    };
    rafId.current = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId.current);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
