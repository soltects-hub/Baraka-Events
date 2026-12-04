import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { BalloonCluster, FairyLights, GoldDust, LightTree } from './decor';
import { CAMPAIGN } from './config';
import './decor.css';

/**
 * Site-wide festive layer (lazy chunk, mounted after the page has loaded).
 * It is absolutely positioned at the top of the document and never takes part in
 * layout, takes no pointer events and is hidden from assistive technology, so it
 * cannot shift, cover or block anything the visitor reads or taps.
 *
 *  - Homepage: fairy lights under the navbar, a few balloons, one tree of light
 *    and gold dust, all within the hero card.
 *  - Campaign page: decorated by the page itself (nothing here).
 *  - Every other page: one strand of fairy lights under the navbar.
 */
export default function SeasonalLayer() {
  const { pathname } = useLocation();
  const ref = useRef<HTMLDivElement>(null);

  // pause every animation while the layer is scrolled out of view
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => el.setAttribute('data-live', String(e.isIntersecting)));
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  if (pathname === CAMPAIGN.path) return null;

  if (pathname === '/') {
    return (
      <div
        ref={ref}
        aria-hidden
        data-campaign-layer="home"
        className="fx-layer absolute inset-x-0 z-[20] h-[560px] sm:h-[100svh]"
        style={{ top: 'var(--promo-h)' }}
      >
        {/* same insets and radius as the hero card (Hero.tsx) so nothing spills past it */}
        <div className="absolute inset-3 overflow-hidden rounded-[26px] sm:inset-4 sm:rounded-[32px] md:inset-6 md:rounded-[40px]">
          <FairyLights swags={2} perSwag={8} depth={0.55} className="absolute inset-x-0 top-[96px] h-9 sm:hidden" />
          <FairyLights swags={3} perSwag={10} depth={0.6} className="absolute inset-x-0 top-[94px] hidden h-14 sm:block" />
          <GoldDust count={8} seed={5} x={[4, 96]} y={[18, 60]} className="sm:hidden" />
          <GoldDust count={18} seed={9} x={[2, 40]} y={[18, 96]} className="hidden sm:block" />
          <GoldDust count={6} seed={21} x={[62, 98]} y={[20, 70]} className="hidden lg:block" />
          <BalloonCluster scale={0.62} accent="flame" className="right-1 top-[150px] sm:hidden" />
          <BalloonCluster scale={1} accent="pearl" className="right-[4%] top-[34%] hidden lg:block" />
          <LightTree height={128} className="absolute bottom-[3.5%] left-[26%] hidden lg:block" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden
      data-campaign-layer="page"
      className="fx-layer absolute inset-x-0 z-[20] h-40"
      style={{ top: 'var(--promo-h)' }}
    >
      <FairyLights swags={2} perSwag={9} depth={0.5} className="absolute inset-x-0 top-[78px] h-8 md:hidden" />
      <FairyLights swags={4} perSwag={9} depth={0.55} className="absolute inset-x-0 top-[84px] hidden h-10 md:block" />
    </div>
  );
}
