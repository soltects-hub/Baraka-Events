import { Suspense, lazy, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from '../lib/useLenis';
import { glideToSection } from '../lib/glide';
import { useSEO, routes, generateWebsiteSchema, generateFAQSchema, applyStructuredData, composeSchemaGraph } from '../seo';
import Hero from '../components/Hero';
import { faqs } from '../lib/faqs';
import LazyMount from '../components/LazyMount';
// bundled with the homepage (about 2 KB compressed) rather than split into its
// own file: a separate chunk costs an extra request during start-up
import MomentsInMotion from '../components/MomentsInMotion';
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

  // arriving from another page with a #section target: wait out the start of
  // the page transition, then glide there (the glide follows the target while
  // the sections above it finish loading)
  useEffect(() => {
    if (!hash) return;
    revealAllLazyMounts();
    let stop: (() => void) | undefined;
    const t = window.setTimeout(() => { stop = glideToSection(lenis, hash); }, 450);
    return () => { clearTimeout(t); stop?.(); };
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
      {/* event reels: mounted as it nears the viewport; posters only until a
          visitor presses play */}
      <LazyMount anchorId="moments">
        <MomentsInMotion />
      </LazyMount>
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
