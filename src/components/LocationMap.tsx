import { lazy, Suspense } from 'react';
import MagneticButton from './MagneticButton';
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
    <section id="location" data-scene="13 · FIND US" className="tone-white relative border-t-2 border-coal py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="mb-10 grid items-end gap-8 md:mb-12 lg:grid-cols-12">
          <h2 className="text-[44px] leading-[0.98] md:text-[72px] lg:col-span-7">Find us in the heart of Gulberg</h2>
          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
            <p className="max-w-sm text-[16px] leading-relaxed text-mist lg:text-right">
              {ADDRESS}. Walk-ins welcome &mdash; but a booked consultation gets the chai ready before you arrive.
            </p>
            <MagneticButton href={MAP_PLACE_URL}>
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8">
                <path d="M9.5 14.5L21 3l-6.5 18-2.5-8-8-2.5 5.5-6z" strokeLinecap="round" strokeLinejoin="round" transform="rotate(8 12 12)" />
              </svg>
              Get Directions
            </MagneticButton>
          </div>
        </div>

        <div className="relative overflow-hidden border-2 border-coal">
          {/* The Store Locator replaces the plain embed only once a Maps API key
              and Map ID are configured; otherwise the keyless iframe below keeps
              working exactly as before. */}
          {isStoreLocatorConfigured() ? (
            <Suspense
              fallback={<div className="h-[380px] w-full bg-[#eee] md:h-[480px]" aria-hidden />}
            >
              <StoreLocator />
            </Suspense>
          ) : (
            <iframe
              title="Baraka Events office location — Big City Plaza, Gulberg III, Lahore"
              src={`https://www.google.com/maps?q=${MAP_COORDS}&z=17&output=embed`}
              className="h-[380px] w-full border-0 md:h-[480px]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}

          {/* address chip on the map */}
          {/* The locator renders its own address panel; showing this chip on top
              of it would duplicate the address and cover the map controls. */}
          {!isStoreLocatorConfigured() && (
          <div className="pointer-events-none absolute bottom-0 left-0 z-10 max-w-md bg-coal px-5 py-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-flame">Baraka Events &mdash; Head Office</p>
            <p className="mt-1.5 text-[14px] leading-snug text-paper">{ADDRESS}</p>
          </div>
          )}
        </div>

        <dl className="mt-10 grid sm:grid-cols-3">
          {[
            { k: 'Landmark', v: 'Liberty Roundabout — opposite Liberty Market' },
            { k: 'Hours', v: 'Mon\u2013Sat · 2:00 PM \u2013 11:00 PM' },
            { k: 'Parking', v: 'Big City Plaza basement — validated for clients' },
          ].map((f) => (
            <div key={f.k} className="border-t-2 border-coal py-5 sm:pr-6">
              <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-coal">{f.k}</dt>
              <dd className="mt-2 text-[16px] leading-relaxed text-mist">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
