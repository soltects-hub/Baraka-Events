import { Suspense, lazy, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from '../lib/useLenis';
import { navOffset } from '../lib/useSectionNav';
import { useSEO, routes, generateWebsiteSchema, generateFAQSchema, applyStructuredData, composeSchemaGraph } from '../seo';
import Hero from '../components/Hero';
import { faqs } from '../lib/faqs';
import LazyMount from '../components/LazyMount';
import { revealAllLazyMounts } from '../lib/lazyMountRegistry';

// The homepage follows the reference's section order: hero, approach (statement
// and bento), the pinned process dial, the work orbit, pricing, FAQ, contact.
// Everything below the hero is code-split.
const Approach = lazy(() => import('../components/Approach'));
const ProcessDial = lazy(() => import('../components/ProcessDial'));
const WorkOrbit = lazy(() => import('../components/WorkOrbit'));
const Testimonials = lazy(() => import('../components/Testimonials'));
const FoodMenus = lazy(() => import('../components/FoodMenus'));
const FAQ = lazy(() => import('../components/FAQ'));
const Contact = lazy(() => import('../components/Contact'));
const LocationMap = lazy(() => import('../components/LocationMap'));

export default function Home() {
  const lenis = useLenis();
  const { hash } = useLocation();

  useSEO({
    title: 'Event Planner in Lahore for Luxury Weddings | Baraka Events',
    description:
      'Baraka Events Lahore — the best event planner in Lahore for luxury weddings, corporate events, decor services and venue booking, based in Gulberg III.',
    canonical: routes.home,
  });

  useEffect(() => {
    // Organization/LocalBusiness schema is applied once, sitewide, in App.tsx.
    applyStructuredData(composeSchemaGraph([generateWebsiteSchema(), generateFAQSchema(faqs)]));
  }, []);

  // arriving from another page with a #section target
  useEffect(() => {
    if (hash && lenis) {
      revealAllLazyMounts();
      // The target may be in a section whose code is still loading, and the
      // sections above it grow as they mount: wait until it exists and the
      // page has stopped growing (up to ~4s), then glide there, and correct
      // once more if the layout still moved underneath.
      let t = 0;
      let tries = 0;
      let lastHeight = -1;
      let steady = 0;
      // measured from the real scroll position each time (sections mounting
      // above can shift the page while it travels), corrected up to twice
      const glide = (attempt: number) => {
        const el = document.querySelector(hash);
        if (!el) return;
        const y = window.scrollY + el.getBoundingClientRect().top - navOffset();
        lenis.scrollTo(y, {
          duration: attempt ? 0.5 : 1.2,
          force: true,
          onComplete: () => {
            const off = el.getBoundingClientRect().top - navOffset();
            if (attempt < 2 && Math.abs(off) > 8) glide(attempt + 1);
          },
        });
      };
      const go = () => {
        const height = document.documentElement.scrollHeight;
        steady = height === lastHeight ? steady + 1 : 0;
        lastHeight = height;
        const ready = !!document.querySelector(hash) && steady >= 3;
        if (ready || ++tries > 25) glide(0);
        else t = window.setTimeout(go, 160);
      };
      t = window.setTimeout(go, 450);
      return () => clearTimeout(t);
    }
  }, [hash, lenis]);

  return (
    <main>
      <Hero />
      {/* Not lazy-mounted: the hero buttons jump to #portfolio and #contact the
          instant the page loads, and the sections between them set the offsets. */}
      <Suspense fallback={null}>
        <Approach />
        <ProcessDial />
        <WorkOrbit />
      </Suspense>
      <LazyMount anchorId="testimonials">
        <Suspense fallback={null}>
          <Testimonials />
        </Suspense>
      </LazyMount>
      <Suspense fallback={null}>
        <FoodMenus />
      </Suspense>
      <LazyMount anchorId="faq">
        <Suspense fallback={null}>
          <FAQ />
        </Suspense>
      </LazyMount>
      <Suspense fallback={null}>
        <Contact />
      </Suspense>
      <LazyMount anchorId="location">
        <Suspense fallback={null}>
          <LocationMap />
        </Suspense>
      </LazyMount>
    </main>
  );
}
