import { Fragment, memo, useRef, useState, type KeyboardEvent } from 'react';
import {
  EXCLUDED_LABEL,
  INCLUDED_LABEL,
  foodPackages,
  formatRs,
  highestPrice,
  lowestPrice,
  type FoodPackage,
} from '../lib/foodMenu';
import { whatsAppUrl } from '../lib/whatsapp';

const MINIMUM_GUESTS = foodPackages[0].minimumGuests;
const COUNT = foodPackages.length;

/**
 * Renders a line that may contain slashes ("Gulab Jamun/Jalebi/Kulfa/...") so that a long list can wrap
 * after any slash on a narrow screen. A <wbr> adds a break opportunity, not a character: the text stays
 * exactly as the menu prints it.
 */
function SoftSlashes({ text }: { text: string }) {
  return (
    <>
      {text.split('/').map((part, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <>
              /<wbr />
            </>
          )}
          {part}
        </Fragment>
      ))}
    </>
  );
}

/** Text that may carry deliberate line breaks ("\n") exactly where the printed menu has them. */
function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, i) => (
        <span key={i} className="block">
          <SoftSlashes text={line} />
        </span>
      ))}
    </>
  );
}

const labelClass = 'text-[12px] font-semibold uppercase tracking-[0.14em] text-flame';

const PackageBody = memo(function PackageBody({ pkg }: { pkg: FoodPackage }) {
  return (
    <div data-menu-body className="[overflow-wrap:anywhere]">
      {pkg.sections && (
        <div className="space-y-6 md:space-y-7">
          {pkg.sections.map((s) => (
            <div key={s.label} >
              <h4 className={labelClass}>{s.label}</h4>
              <p className="mt-2.5 text-[16px] leading-[1.65] text-paper md:text-[17px]">
                <Lines text={s.text} />
              </p>
            </div>
          ))}
        </div>
      )}

      {pkg.dishes && (
        <ul className="gap-x-10 md:columns-2">
          {pkg.dishes.map((d) => (
            <li key={d.name} className="mb-3 flex break-inside-avoid gap-3 md:mb-2.5">
              <span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 bg-flame" />
              <span>
                <span className="block text-[16px] leading-snug text-paper">
                  <SoftSlashes text={d.name} />
                </span>
                {d.detail && <span className="mt-0.5 block text-[14px] leading-snug text-mist">{d.detail}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-7 grid gap-6 border-t-2 border-paper/20 pt-5 md:mt-6 md:grid-cols-2 md:gap-9">
        <div>
          <h4 className={labelClass}>{INCLUDED_LABEL}</h4>
          <p className="mt-2.5 text-[14px] leading-[1.7] text-mist">
            <SoftSlashes text={pkg.included} />
          </p>
        </div>
        <div>
          <h4 className={labelClass}>{EXCLUDED_LABEL}</h4>
          <p className="mt-2.5 text-[14px] leading-[1.7] text-mist">{pkg.excluded}</p>
        </div>
      </div>
    </div>
  );
});

export default function FoodMenus() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const askAboutMenus = whatsAppUrl(
    'Assalam-o-Alaikum, I found Baraka Events through your website and would like to know more about your 2026-27 food menus.'
  );

  const select = (i: number, focus = false) => {
    const next = ((i % COUNT) + COUNT) % COUNT;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') select(active + 1, true);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') select(active - 1, true);
    else if (e.key === 'Home') select(0, true);
    else if (e.key === 'End') select(COUNT - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <section id="menu" data-scene="07A · FOOD MENU" className="tone-black relative border-t-2 border-paper/20 py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid items-end gap-10 border-b-2 border-paper/20 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-6 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-flame">
              <span aria-hidden className="block h-[2px] w-10 bg-flame" />
              The Baraka Kitchen
            </p>
            <h2 className="text-[44px] leading-[0.98] md:text-[72px]">A dastarkhwan worth remembering</h2>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-mist">
              Our Food Menu 2026&ndash;27: eight set packages, Menu 1 to Menu 8, each priced per person for a minimum of{' '}
              {MINIMUM_GUESTS} guests. Choose a menu below to see its full dish list and what is included and excluded.
            </p>
          </div>

          <div className="lg:col-span-5">
            <dl className="grid grid-cols-3 border-t-2 border-paper/20">
              <div className="pt-4 pr-4">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mist-dim">Packages</dt>
                <dd className="mt-2 font-serif-display text-[36px] leading-none text-paper">{foodPackages.length}</dd>
              </div>
              <div className="pt-4 pr-4">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mist-dim">Per person</dt>
                <dd className="mt-2 font-serif-display text-[22px] leading-tight text-paper">
                  {formatRs(lowestPrice)}
                  <span className="block text-[14px] text-mist">to {formatRs(highestPrice)}</span>
                </dd>
              </div>
              <div className="pt-4">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mist-dim">Minimum</dt>
                <dd className="mt-2 font-serif-display text-[36px] leading-none text-paper">
                  {MINIMUM_GUESTS}
                  <span className="block font-sans text-[14px] text-mist">guests</span>
                </dd>
              </div>
            </dl>
            <a
              href={askAboutMenus}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-flame mt-8 inline-flex min-h-[52px] items-center justify-center gap-2.5 px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em]"
            >
              Ask about a menu
            </a>
          </div>
        </div>

        <div className="grid gap-8 pt-10 lg:grid-cols-12 lg:gap-10 lg:pt-14">
          {/* menu list: a row of tabs on small screens, a ruled column on large ones */}
          <div
            role="tablist"
            aria-label="Food Menu 2026-27"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="-mx-6 flex gap-0 overflow-x-auto px-6 lg:sticky lg:top-24 lg:col-span-4 lg:mx-0 lg:block lg:self-start lg:overflow-visible lg:border-t-2 lg:border-paper/20 lg:px-0"
          >
            {foodPackages.map((pkg, i) => {
              const on = i === active;
              return (
                <button
                  key={pkg.number}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`menu-tab-${pkg.number}`}
                  aria-selected={on}
                  aria-controls={`menu-panel-${pkg.number}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  className={`flex min-h-[56px] shrink-0 items-baseline justify-between gap-6 border-b-2 px-4 py-3 text-left transition-colors lg:w-full lg:border-paper/20 lg:px-3 ${
                    on ? 'border-flame bg-flame text-coal lg:border-flame' : 'border-transparent text-paper hover:bg-paper/10'
                  }`}
                >
                  <span className="font-serif-display text-[22px] leading-none lg:text-[26px]">Menu {pkg.number}</span>
                  <span className={`text-[13px] font-semibold tracking-[0.04em] ${on ? 'text-coal' : 'text-mist'}`}>
                    {formatRs(pkg.pricePerPerson)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            {foodPackages.map((pkg, i) => {
              const price = formatRs(pkg.pricePerPerson);
              const enquiry = whatsAppUrl(
                `Assalam-o-Alaikum, I found Baraka Events through your website and would like to know more about Menu ${pkg.number} (${price}/person, minimum ${pkg.minimumGuests} guests).`
              );
              return (
                <article
                  key={pkg.number}
                  id={`menu-panel-${pkg.number}`}
                  role="tabpanel"
                  aria-labelledby={`menu-tab-${pkg.number}`}
                  data-menu-package={pkg.number}
                  hidden={i !== active}
                  tabIndex={0}
                >
                  <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-paper/20 pb-6">
                    <h3 className="text-[48px] leading-none md:text-[64px]">Menu {pkg.number}</h3>
                    <p data-menu-price className="font-serif-display text-[28px] leading-none text-paper md:text-[34px]">
                      {price}
                      <span className="ml-1 font-sans text-[14px] text-mist">/person</span>
                    </p>
                  </header>
                  <div className="pt-8">
                    <PackageBody pkg={pkg} />
                  </div>
                  <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-paper/20 pt-6">
                    <span data-menu-min className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mist">
                      Minimum guests: <span className="text-paper">{pkg.minimumGuests}</span>
                    </span>
                    <a
                      href={enquiry}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-flame inline-flex min-h-[48px] items-center gap-2 px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.12em]"
                    >
                      Ask about Menu {pkg.number}
                      <span aria-hidden>&rarr;</span>
                    </a>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>

        <p className="mt-12 text-[12px] font-semibold uppercase tracking-[0.12em] text-mist-dim">
          All prices are per person &middot; minimum {MINIMUM_GUESTS} guests per package
        </p>
      </div>
    </section>
  );
}
