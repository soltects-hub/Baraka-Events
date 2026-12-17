import { Fragment, memo, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  EXCLUDED_LABEL,
  INCLUDED_LABEL,
  foodPackages,
  formatRs,
  lowestPrice,
  highestPrice,
  type FoodPackage,
} from '../lib/foodMenu';
import { whatsAppUrl } from '../lib/whatsapp';
import { Btn, Eyebrow, Lines, SmartLink } from './ui';

const MINIMUM_GUESTS = foodPackages[0].minimumGuests;
const COUNT = foodPackages.length;

/** Break opportunities after slashes; the menu's own text is never changed. */
function SoftSlashes({ text }: { text: string }) {
  return (
    <>
      {text.split('/').map((part, i) => (
        <Fragment key={i}>
          {i > 0 && (<>/<wbr /></>)}
          {part}
        </Fragment>
      ))}
    </>
  );
}

function TextLines({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, i) => (
        <span key={i} style={{ display: 'block' }}><SoftSlashes text={line} /></span>
      ))}
    </>
  );
}

const PackageBody = memo(function PackageBody({ pkg }: { pkg: FoodPackage }) {
  return (
    <div data-menu-body>
      {pkg.sections && (
        <div className="menus__sections">
          {pkg.sections.map((s) => (
            <div key={s.label}>
              <h4 className="menus__label">{s.label}</h4>
              <p style={{ margin: 0 }}><TextLines text={s.text} /></p>
            </div>
          ))}
        </div>
      )}
      {pkg.dishes && (
        <ul className="menus__dishes">
          {pkg.dishes.map((d) => (
            <li key={d.name}>
              <span>
                <SoftSlashes text={d.name} />
                {d.detail && <small>{d.detail}</small>}
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="menus__facts" style={{ marginTop: 'var(--space-md)' }}>
        <div>
          <h4 className="menus__label">{INCLUDED_LABEL}</h4>
          <p style={{ margin: 0 }}><SoftSlashes text={pkg.included} /></p>
        </div>
        <div>
          <h4 className="menus__label">{EXCLUDED_LABEL}</h4>
          <p style={{ margin: 0 }}>{pkg.excluded}</p>
        </div>
      </div>
    </div>
  );
});

/** Rolling digits: the amount counts up like an odometer when it scrolls in. */
function Ticker({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [rolled, setRolled] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return setRolled(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setRolled(true);
        io.disconnect();
      }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  let d = 0;
  return (
    <span className={`ticker${rolled ? ' is-rolled' : ''}`} ref={ref}>
      <span className="ticker__src">{text}</span>
      <span className="ticker__vis" aria-hidden>
        {text.split('').map((ch, i) => {
          if (!/\d/.test(ch)) return <span key={i}>{ch}</span>;
          const n = Number(ch) + 10;
          const idx = d++;
          return (
            <span key={i} className="ticker__col">
              {/* the digits are drawn by CSS so the page text stays the real price */}
              <span className="ticker__reel" style={{ ['--n' as string]: n, ['--i' as string]: idx }} />
            </span>
          );
        })}
      </span>
    </span>
  );
}

const setMenus = foodPackages.filter((p) => p.pricePerPerson < 4000);
const premiumMenus = foodPackages.filter((p) => p.pricePerPerson >= 4000);
const list = (ps: FoodPackage[]) => ps.map((p) => p.number).sort((a, b) => a - b).join(', ').replace(/, (\d+)$/, ' and $1');
const minOf = (ps: FoodPackage[]) => Math.min(...ps.map((p) => p.pricePerPerson));
const maxOf = (ps: FoodPackage[]) => Math.max(...ps.map((p) => p.pricePerPerson));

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
  const openMenu = (n: number) => {
    select(foodPackages.findIndex((p) => p.number === n));
    document.getElementById('menu-browser')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') select(active + 1, true);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') select(active - 1, true);
    else if (e.key === 'Home') select(0, true);
    else if (e.key === 'End') select(COUNT - 1, true);
    else return;
    e.preventDefault();
  };

  const firstSet = [...setMenus].sort((a, b) => a.pricePerPerson - b.pricePerPerson)[0];
  const firstPremium = [...premiumMenus].sort((a, b) => a.pricePerPerson - b.pricePerPerson)[0];

  return (
    <section id="menu" className="section" data-surface="light" aria-labelledby="menu-heading">
      <div className="shell">
        <div className="section__head">
          <div className="section__intro">
            <Eyebrow>Food menu 2026–27</Eyebrow>
            <Lines id="menu-heading" lines={['Choose.', 'Your menu.']} />
          </div>
          <p className="section__aside">
            Eight set packages from our own kitchen, Menu 1 to Menu 8, each priced per person for a minimum of {MINIMUM_GUESTS} guests:
            {' '}{formatRs(lowestPrice)} to {formatRs(highestPrice)}. Planning is quoted on its own line.
            {' '}See how our <SmartLink to="/services/catering-services" className="text-link">catering services in Lahore</SmartLink> work.
          </p>
        </div>

        <div className="plans">
          <article className="plan plan--small" data-reveal="">
            <div className="plan__tile">
              <div className="grain" aria-hidden />
              <div className="plan__name-row"><h3 className="plan__name">Set menus</h3><span className="plan__badge">Menu {list(setMenus)}</span></div>
              <div className="plan__price">
                <span className="plan__from">From</span>
                <span className="plan__amount"><Ticker text={formatRs(minOf(setMenus))} /><span className="plan__unit">/person</span></span>
              </div>
            </div>
            <div className="plan__body">
              <p className="plan__desc">A full event dinner from our kitchen, {formatRs(minOf(setMenus))} to {formatRs(maxOf(setMenus))} per person, for {MINIMUM_GUESTS} guests or more.</p>
              <ul className="checklist">
                <li>Chicken or mutton mains, by menu</li>
                <li>A variety of naan</li>
                <li>A sweet dish with every menu</li>
                <li>Carpet, tables, chairs, buffet stations and waiters</li>
                <li>Decor, DJ and venue not included</li>
              </ul>
              <Btn variant="grey" block onClick={() => openMenu(firstSet.number)}>See the set menus</Btn>
            </div>
          </article>

          <article className="plan plan--large" data-reveal="" style={{ ['--d' as string]: 1 }}>
            <div className="plan__tile">
              <div className="grain" aria-hidden />
              <div className="plan__name-row"><h3 className="plan__name">Premium menus</h3><span className="plan__badge">Menu {list(premiumMenus)}</span></div>
              <div className="plan__price">
                <span className="plan__from">From</span>
                <span className="plan__amount"><Ticker text={formatRs(minOf(premiumMenus))} /><span className="plan__unit">/person</span></span>
              </div>
            </div>
            <div className="plan__body">
              <p className="plan__desc">More courses, from hot &amp; sour soup to dessert, up to {formatRs(maxOf(premiumMenus))} per person, for {MINIMUM_GUESTS} guests or more.</p>
              <ul className="checklist">
                <li>Hot &amp; sour soup to start, mutton on every menu</li>
                <li>Fish, steam roast or a whole lamb dum pukht</li>
                <li>Live naan or a live tandoor</li>
                <li>Kashmiri or green tea to finish</li>
                <li>The same set-up and service included</li>
              </ul>
              <Btn block onClick={() => openMenu(firstPremium.number)}>See the premium menus</Btn>
            </div>
          </article>

          <article className="plan plan--custom" data-reveal="" style={{ ['--d' as string]: 2 }}>
            <div className="plan__tile">
              <div className="grain" aria-hidden />
              <div className="plan__name-row"><h3 className="plan__name">Full planning</h3><span className="plan__badge">Any event</span></div>
              <div className="plan__price">
                <span className="plan__from">Price</span>
                <span className="plan__amount plan__amount--text">On request</span>
              </div>
            </div>
            <div className="plan__body">
              <p className="plan__desc">The whole event planned and run: venue, design, vendors, catering and the day itself, with an itemised proposal before you commit.</p>
              <ul className="checklist">
                <li>Free first consultation</li>
                <li>Venue shortlist and booking</li>
                <li>Stage, floral and lighting design</li>
                <li>Vendors coordinated by one team</li>
                <li>Our fee as its own line, not a percentage</li>
              </ul>
              <Btn variant="ink" block href="#contact">Ask for a quote</Btn>
            </div>
          </article>
        </div>

        <div className="plans__note" data-reveal="">
          <p className="t-heading" style={{ margin: 0 }}>Something else in mind? <span className="soft">Tell us the date and the guest count; we will tell you what is possible.</span></p>
          <Btn href={askAboutMenus} variant="secondary" extra={{ 'data-lead-placement': 'menu' }}>Ask about a menu</Btn>
        </div>

        <div className="menus" id="menu-browser">
          <div className="menus__head">
            <h3 className="t-title" style={{ margin: 0 }}>All eight menus. <span className="soft">Every dish, as printed.</span></h3>
            <span className="counter">All prices per person · minimum {MINIMUM_GUESTS} guests</span>
          </div>
          <div className="menus__tabs" role="tablist" aria-label="Food Menu 2026-27" onKeyDown={onKeyDown}>
            {foodPackages.map((pkg, i) => (
              <button
                key={pkg.number}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                role="tab"
                id={`menu-tab-${pkg.number}`}
                aria-selected={i === active}
                aria-controls={`menu-panel-${pkg.number}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => select(i)}
                className="menus__tab"
              >
                Menu {pkg.number} <small>{formatRs(pkg.pricePerPerson)}</small>
              </button>
            ))}
          </div>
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
                className="menus__panel"
              >
                <header className="menus__panel-head">
                  <h3 className="t-display" style={{ margin: 0 }}>Menu {pkg.number}</h3>
                  <p data-menu-price className="t-title" style={{ margin: 0 }}>
                    {price}<span className="soft" style={{ fontSize: '1rem', marginLeft: '.25rem' }}>/person</span>
                  </p>
                </header>
                <PackageBody pkg={pkg} />
                <footer className="menus__foot">
                  <span data-menu-min className="soft">Minimum guests: <span style={{ color: 'var(--ink)' }}>{pkg.minimumGuests}</span></span>
                  <Btn href={enquiry} compact extra={{ 'data-lead-placement': 'menu' }}>Ask about Menu {pkg.number}</Btn>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
