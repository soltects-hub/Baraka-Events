import { Suspense, lazy, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from '../lib/useLenis';
import { navOffset } from '../lib/useSectionNav';
import { useSEO, routes, generateWebsiteSchema, generateFAQSchema, applyStructuredData, composeSchemaGraph } from '../seo';
import Hero from '../components/Hero';
import { faqs } from '../lib/faqs';
import LazyMount from '../components/LazyMount';
import { revealAllLazyMounts } from '../lib/lazyMountRegistry';

// Everything below Hero is code-split, so none of it weighs on the first paint.
// The 2027 redesign removed the splash screen and the purely decorative sections
// (marquees, text strips, design studio, depth fly-through, 3D gallery).
const StickyServices = lazy(() => import('../components/StickyServices'));
const HorizontalPortfolio = lazy(() => import('../components/HorizontalPortfolio'));
const DollyZoom = lazy(() => import('../components/DollyZoom'));
const About = lazy(() => import('../components/About'));
const FoodMenus = lazy(() => import('../components/FoodMenus'));
const Process = lazy(() => import('../components/Process'));
const Team = lazy(() => import('../components/Team'));
const Testimonials = lazy(() => import('../components/Testimonials'));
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
    // Organization/LocalBusiness schema is applied once, sitewide, in App.tsx
    // (see OrganizationSchema) — this only needs what's specific to Home.
    applyStructuredData(composeSchemaGraph([generateWebsiteSchema(), generateFAQSchema(faqs)]));
  }, []);

  // arriving from another page with a #section target
  useEffect(() => {
    if (hash && lenis) {
      revealAllLazyMounts();
      const t = setTimeout(() => lenis.scrollTo(hash, { duration: 1.2, offset: -navOffset() }), 350);
      return () => clearTimeout(t);
    }
  }, [hash, lenis]);

  return (
    <main>
      <Hero />
      <LazyMount anchorId="experiences" rootMargin="300% 0px">
        <Suspense fallback={null}>
          <StickyServices />
        </Suspense>
      </LazyMount>
      {/* Not lazy-mounted: Hero's "See our work" button jumps straight to
          #portfolio (and the nav to #gallery) the instant the page loads. */}
      <Suspense fallback={null}>
        <HorizontalPortfolio />
      </Suspense>
      <LazyMount>
        <Suspense fallback={null}>
          <DollyZoom />
        </Suspense>
      </LazyMount>
      <LazyMount anchorId="about">
        <Suspense fallback={null}>
          <About />
        </Suspense>
      </LazyMount>
      <LazyMount anchorId="menu">
        <Suspense fallback={null}>
          <FoodMenus />
        </Suspense>
      </LazyMount>
      <LazyMount anchorId="process">
        <Suspense fallback={null}>
          <Process />
        </Suspense>
      </LazyMount>
      <LazyMount anchorId="team">
        <Suspense fallback={null}>
          <Team />
        </Suspense>
      </LazyMount>
      <LazyMount anchorId="testimonials">
        <Suspense fallback={null}>
          <Testimonials />
        </Suspense>
      </LazyMount>
      <LazyMount anchorId="faq">
        <Suspense fallback={null}>
          <FAQ />
        </Suspense>
      </LazyMount>
      {/* Not lazy-mounted: the Hero and Navbar booking buttons jump straight
          to #contact the instant the page loads. */}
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
