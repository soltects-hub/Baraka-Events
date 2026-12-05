import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Btn, Eyebrow, Lines } from './ui';
import { isStoreLocatorConfigured } from '../lib/storeLocatorConfig';
import { seoConfig } from '../seo/seoConfig';

// Code-split: with no Maps key configured this chunk is never requested, so the
// locator costs nothing on a page already carrying a heavy LCP.
const StoreLocator = lazy(() => import('./StoreLocator'));

const ADDRESS = 'LG 13A, Big City Plaza, Liberty Roundabout, Main Boulevard, Gulberg III, Lahore';
const MAP_COORDS = '31.5104519,74.3401031';
// Single-sourced from seoConfig so this button and the structured-data
// hasMap property (src/seo/structuredData.ts) can never point at two
// different places.
const MAP_PLACE_URL = seoConfig.organization.mapUrl;

const MAP_EMBED = `https://www.google.com/maps?q=${MAP_COORDS}&z=17&output=embed`;
const MAP_NOSCRIPT = `<iframe title="Baraka Events office location — Big City Plaza, Gulberg III, Lahore" src="${MAP_EMBED.replace(/&/g, '&amp;')}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>`;

/**
 * The embedded map is a whole Google Maps app; on phones it often shares the
 * page's main thread, and `loading="lazy"` starts it while the visitor is
 * still swiping towards it (measured: 130ms frames in the middle of the
 * scroll). It is loaded once the section is close and the page has stopped
 * moving for a moment instead.
 */
function useMapWhenSettled() {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || load) return;
    let near = false;
    let timer = 0;
    const go = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!near) return;
        if (typeof requestIdleCallback === 'function') requestIdleCallback(() => setLoad(true), { timeout: 800 });
        else setLoad(true);
      }, 250);
    };
    const io = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      if (near) go();
    }, { rootMargin: '400px 0px' });
    io.observe(el);
    window.addEventListener('scroll', go, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', go);
      window.clearTimeout(timer);
    };
  }, [load]);
  return [ref, load] as const;
}

export default function LocationMap() {
  const [mapRef, loadMap] = useMapWhenSettled();
  return (
    <section id="location" className="section" data-surface="light" aria-labelledby="location-heading">
      <div className="shell">
        <div className="section__head">
          <div className="section__intro">
            <Eyebrow>Find us</Eyebrow>
            <Lines id="location-heading" lines={['In the heart of Gulberg.', 'Liberty Roundabout, Lahore.']} />
          </div>
          <div style={{ display: 'grid', gap: 'var(--space-sm)', justifyItems: 'start' }}>
            <p className="section__aside">
              {ADDRESS}. Walk-ins welcome, but a booked consultation gets the chai ready before you arrive.
            </p>
            <Btn href={MAP_PLACE_URL} external variant="secondary">Get directions</Btn>
          </div>
        </div>

        <div className="findus__map" data-reveal="" ref={mapRef}>
          {/* The Store Locator replaces the plain embed only once a Maps API key
              and Map ID are configured; otherwise the keyless iframe keeps working. */}
          {isStoreLocatorConfigured() ? (
            <Suspense fallback={<div style={{ height: '28rem' }} aria-hidden />}>
              <StoreLocator />
            </Suspense>
          ) : (
            <>
              <iframe
                title="Baraka Events office location — Big City Plaza, Gulberg III, Lahore"
                src={loadMap ? MAP_EMBED : undefined}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* without JavaScript the map loads as it always did (set as
                  markup: React leaves a noscript's children out of the page,
                  so they would never reach the prerendered HTML) */}
              <noscript dangerouslySetInnerHTML={{ __html: MAP_NOSCRIPT }} />
            </>
          )}
          {!isStoreLocatorConfigured() && (
            <div className="findus__chip">
              <b>Baraka Events — Head office</b>
              {ADDRESS}
            </div>
          )}
        </div>

        <dl className="findus__facts">
          {[
            { k: 'Landmark', v: 'Liberty Roundabout — opposite Liberty Market' },
            { k: 'Hours', v: 'Mon\u2013Sat · 2:00 PM \u2013 11:00 PM' },
            { k: 'Parking', v: 'Big City Plaza basement — validated for clients' },
          ].map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
