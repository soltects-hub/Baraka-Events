import { useLenis } from '../lib/useLenis';
import MagneticButton from './MagneticButton';
import { revealAllLazyMounts } from '../lib/lazyMountRegistry';

// Real Baraka Events photography (client-supplied, 2026-09-24).
const AISLE = {
  base: '/media/hero-triptych-1',
  alt: 'Blush chiffon-draped aisle chairs leading to a candlelit floral wedding stage',
};
const ARCH = {
  base: '/media/hero-triptych-2',
  alt: 'Floral wedding arch with hanging crystal chandeliers over gold ceremony chairs',
};
const LOUNGE = {
  base: '/media/hero-triptych-3',
  alt: 'Blush lounge seating with crystal chandeliers under a draped canopy at an outdoor reception',
};

const srcSet = (base: string) => `${base}-380.webp 380w, ${base}-700.webp 700w, ${base}.webp 1000w`;

const FUNCTIONS = ['Mehndi', 'Baraat', 'Nikkah', 'Walima', 'Corporate events', 'Private celebrations'];

export default function Hero() {
  const lenis = useLenis();
  const jump = (target: string) => {
    revealAllLazyMounts();
    requestAnimationFrame(() => lenis?.scrollTo(target, { duration: 1.2, offset: -76 }));
  };

  return (
    <section id="top" data-scene="01 · HERO" className="tone-orange relative pt-16 lg:pt-[76px]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 pb-12 pt-10 md:px-10 lg:min-h-[calc(100svh-76px-64px)] lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-14">
        {/* copy */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-coal">
            <span aria-hidden className="block h-[2px] w-10 bg-coal" />
            Event design &amp; production &middot; Gulberg, Lahore
          </p>

          <div className="mt-10 lg:mt-0">
            <h1 className="text-coal">
              <span className="block text-[17vw] leading-[0.86] tracking-[-0.035em] sm:text-[13vw] lg:text-[clamp(84px,9.4vw,152px)]">Event Planners</span>{' '}
              <span className="block text-[17vw] leading-[0.86] tracking-[-0.035em] sm:text-[13vw] lg:text-[clamp(84px,9.4vw,152px)]">in Lahore.</span>{' '}
              <span className="mt-5 block font-serif-display text-[7.4vw] leading-[1.05] tracking-[-0.01em] sm:text-[5vw] lg:mt-6 lg:text-[clamp(30px,3vw,46px)]">
                Weddings, corporate, private.
              </span>
            </h1>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end lg:mt-12">
            <p className="max-w-[44ch] text-[16px] leading-relaxed text-coal md:text-[17px]">
              From mehndi and baraat to product launches and milestone birthdays, we handle
              the planning, the vendors and the schedule — so you get to actually attend
              your own event.
            </p>
            <div className="flex flex-wrap gap-3">
              <MagneticButton onClick={() => jump('#contact')}>Plan your event</MagneticButton>
              <MagneticButton variant="ghost" onClick={() => jump('#portfolio')}>See our work</MagneticButton>
            </div>
          </div>
        </div>

        {/* photographs: one tall frame and one offset, square-cut, no overlays */}
        <div className="relative lg:col-span-5">
          <div className="grid grid-cols-[1.35fr_1fr] gap-3 lg:block lg:h-full">
            <img
              src={`${ARCH.base}.webp`}
              srcSet={srcSet(ARCH.base)}
              sizes="(min-width: 1024px) 34vw, 56vw"
              alt={ARCH.alt}
              width={1000}
              height={1500}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/5] w-full object-cover lg:absolute lg:right-0 lg:top-0 lg:aspect-auto lg:h-[86%] lg:w-[78%]"
              style={{ objectPosition: 'center 42%' }}
            />
            <div className="grid gap-3 lg:contents">
              <img
                src={`${AISLE.base}-700.webp`}
                srcSet={srcSet(AISLE.base)}
                sizes="(min-width: 1024px) 18vw, 40vw"
                alt={AISLE.alt}
                width={1000}
                height={1500}
                decoding="async"
                className="h-full w-full object-cover lg:absolute lg:bottom-0 lg:left-0 lg:z-10 lg:h-[46%] lg:w-[46%] lg:border-[10px] lg:border-flame"
                style={{ objectPosition: 'center 30%' }}
              />
              <img
                src={`${LOUNGE.base}-700.webp`}
                srcSet={srcSet(LOUNGE.base)}
                sizes="40vw"
                alt={LOUNGE.alt}
                width={1000}
                height={1500}
                decoding="async"
                className="h-full w-full object-cover lg:hidden"
                style={{ objectPosition: 'center 60%' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* the functions we plan, as a plain line in a black band */}
      <div className="tone-black">
        <ul className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-6 gap-y-2 px-6 py-5 text-[13px] font-semibold uppercase tracking-[0.14em] md:px-10 lg:justify-between">
          {FUNCTIONS.map((f, i) => (
            <li key={f} className="flex items-center gap-6 text-paper">
              {f}
              {i < FUNCTIONS.length - 1 && <span aria-hidden className="hidden h-[6px] w-[6px] bg-flame sm:block" />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
