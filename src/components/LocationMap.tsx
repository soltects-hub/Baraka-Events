import { lazy, Suspense } from 'react';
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

export default function LocationMap() {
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

        <div className="findus__map" data-reveal="">
          {/* The Store Locator replaces the plain embed only once a Maps API key
              and Map ID are configured; otherwise the keyless iframe keeps working. */}
          {isStoreLocatorConfigured() ? (
            <Suspense fallback={<div style={{ height: '28rem' }} aria-hidden />}>
              <StoreLocator />
            </Suspense>
          ) : (
            <iframe
              title="Baraka Events office location — Big City Plaza, Gulberg III, Lahore"
              src={`https://www.google.com/maps?q=${MAP_COORDS}&z=17&output=embed`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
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
