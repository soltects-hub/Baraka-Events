import { Suspense, lazy, useEffect, useState } from 'react';
import { isCampaignActive } from './config';

export { default as AnnouncementBar } from './AnnouncementBar';

const SeasonalLayer = lazy(() => import('./SeasonalLayer'));

/**
 * Loads the festive layer only when the campaign is on, and only after the page has
 * finished loading and the browser is idle, so it never competes with the hero for
 * network or main-thread time. Not rendered into the build-time prerender snapshot
 * (scripts/prerender.ts serves on port 4319): it is decoration, not content.
 */
export function SeasonalMount() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!isCampaignActive() || window.location.port === '4319') return;
    let idle = 0;
    let delay = 0;
    // Measured (4x CPU throttle): mounting at the first idle moment after load still
    // overlapped hydration on slower phones (+~150 ms blocking). Waiting 3 s after
    // load and then for an idle moment keeps it clear of the page's own start-up work.
    const go = () => {
      delay = window.setTimeout(() => {
        const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
        if (w.requestIdleCallback) idle = w.requestIdleCallback(() => setReady(true), { timeout: 4000 });
        else idle = window.setTimeout(() => setReady(true), 500);
      }, 3000);
    };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => {
      window.removeEventListener('load', go);
      const w = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (w.cancelIdleCallback) w.cancelIdleCallback(idle);
      window.clearTimeout(idle);
      window.clearTimeout(delay);
    };
  }, []);
  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <SeasonalLayer />
    </Suspense>
  );
}
