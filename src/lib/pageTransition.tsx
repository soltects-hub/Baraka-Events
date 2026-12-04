/**
 * Page transitions between routes, as on the reference: the old page shrinks
 * back and slides up, the new one rises from below and grows into place,
 * over the void colour (see the ::view-transition rules in system.css).
 *
 * The site is a single-page app, so the browser's cross-document transition
 * never fires between routes. Instead, this holds on to the page that is
 * showing ("shown") when the router's location changes, loads the next
 * route's code while the old page stays usable, and then swaps the two inside
 * document.startViewTransition(). Everything below the provider (pages,
 * header, footer) reads the shown location, so the outgoing snapshot is the
 * old page exactly as it was.
 *
 * - Push, replace and back/forward all transition; same-page changes (a
 *   #hash or ?query on the same path) swap at once.
 * - Scroll: a new page starts at the top, back/forward returns to where the
 *   visitor was on that entry.
 * - Without View Transitions support, or with reduced motion, routes swap
 *   at once (the reference just navigates in that case too).
 * - The swap never waits more than ~2.5s for a route, so navigation can't hang.
 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useNavigationType, UNSAFE_LocationContext, type Location } from 'react-router-dom';
import { useLenis } from './useLenis';
import { keepsBootPosition, clearBootPosition } from './bootScroll';

type ViewTransitionLike = { finished: Promise<void>; skipTransition(): void };
type StartViewTransition = (cb: () => Promise<void> | void) => ViewTransitionLike;

const MAX_WAIT = 2500;
const positions = new Map<string, number>();

const canAnimate = () =>
  typeof document !== 'undefined' &&
  typeof (document as Document & { startViewTransition?: unknown }).startViewTransition === 'function' &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches;

/** resolves once the route's lazy chunk has rendered (no Suspense fallback left) */
function routeSettled(deadline: number) {
  return new Promise<void>((resolve) => {
    const check = () => {
      if (!document.querySelector('[data-route-pending]') || performance.now() > deadline) resolve();
      else setTimeout(check, 16);
    };
    // let React commit whatever the lazy route resolves to first
    setTimeout(check, 0);
  });
}

export function PageTransitions({ children, preload }: { children: ReactNode; preload?: (pathname: string) => Promise<unknown> }) {
  const location = useLocation();
  const navigationType = useNavigationType();
  const lenis = useLenis();
  const [shown, setShown] = useState<{ location: Location; navigationType: typeof navigationType }>({ location, navigationType });
  const latest = useRef({ location, navigationType });
  const running = useRef<ViewTransitionLike | null>(null);
  const shownRef = useRef(shown);
  const lenisRef = useRef(lenis);
  // keep the refs current for the async transition (runs before the effect below)
  useLayoutEffect(() => {
    latest.current = { location, navigationType };
    shownRef.current = shown;
    lenisRef.current = lenis;
  });

  // the browser must not restore scroll on its own: it would jump the old
  // page before the transition snapshots it
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  // first page: top, unless the visitor already scrolled the prerendered page
  useEffect(() => {
    if (keepsBootPosition(location.pathname)) return;
    clearBootPosition();
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    const from = shownRef.current.location;
    if (location.key === from.key) return;

    const scrollTo = (y: number) => {
      const l = lenisRef.current;
      if (l) l.scrollTo(y, { immediate: true, force: true });
      window.scrollTo(0, y);
    };
    const place = (to: Location, type: typeof navigationType) => {
      const saved = type === 'POP' ? positions.get(to.key) : undefined;
      // a #hash arrival on the homepage is positioned by Home itself
      scrollTo(saved ?? 0);
    };

    // same page, different hash or query: no transition, no scroll change
    if (location.pathname === from.pathname) {
      setShown({ location, navigationType });
      return;
    }

    positions.set(from.key, window.scrollY);
    clearBootPosition();

    if (!canAnimate()) {
      flushSync(() => setShown({ location, navigationType }));
      place(location, navigationType);
      return;
    }

    let cancelled = false;
    const go = async () => {
      // fetch the next route's code while the old page is still on screen
      try {
        await Promise.race([preload?.(location.pathname), new Promise((r) => setTimeout(r, MAX_WAIT))]);
      } catch {
        /* the Suspense boundary will show its own state */
      }
      if (cancelled) return;
      running.current?.skipTransition();
      const start = (document as Document & { startViewTransition: StartViewTransition }).startViewTransition.bind(document);
      const vt = start(async () => {
        const next = latest.current;
        flushSync(() => setShown(next));
        place(next.location, next.navigationType);
        await routeSettled(performance.now() + MAX_WAIT);
        // the page may have grown once its route rendered: settle the position again
        if (next.navigationType === 'POP' && positions.has(next.location.key)) place(next.location, next.navigationType);
      });
      running.current = vt;
      vt.finished.finally(() => {
        if (running.current === vt) running.current = null;
      });
    };
    void go();
    return () => {
      cancelled = true;
    };
  }, [location, navigationType, preload]);

  const value = useMemo(() => shown, [shown]);
  return <UNSAFE_LocationContext.Provider value={value}>{children}</UNSAFE_LocationContext.Provider>;
}
