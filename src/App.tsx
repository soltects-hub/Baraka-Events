import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';
import { SmoothScrollProvider } from './lib/scroll';
import { useLenis } from './lib/useLenis';
import { keepsBootPosition, clearBootPosition } from './lib/bootScroll';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
// Seasonal campaign (The 2027 Celebration Edit). Self-contained in src/campaign/;
// switched on/off in src/campaign/config.ts.
import { AnnouncementBar, SeasonalMount } from './campaign';
import { CAMPAIGN } from './campaign/config';
// SmokeCursor (WebGL fluid cursor trail) is intentionally not mounted: it was
// measured on production as the cause of 100% of main-thread long tasks
// (951ms blocking across ~15s of normal hover+scroll; 0ms with it disabled).
// The component file is kept so it can be restored if it is ever made cheap
// enough — see the commit that removed it for the measurements.
import Home from './pages/Home';
import { generateOrganizationSchema, applyStructuredData } from './seo';

// Every other route is code-split: a first-time visit to "/" (by far the
// most common entry point) should not have to fetch/parse the JS for
// pages the visitor hasn't asked for yet.
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ExperiencesPage = lazy(() => import('./pages/ExperiencesPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const ServicesIndexPage = lazy(() => import('./pages/ServicesIndexPage'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
// Foundation-phase pages (architecture proposal approved 2026-09-29, Phase 1)
// — both render an honest "in development" state until Phase 2 adds real,
// verified listings to src/lib/venues.ts / src/lib/vendors.ts.
const VenuesIndexPage = lazy(() => import('./pages/VenuesIndexPage'));
const VenuePage = lazy(() => import('./pages/VenuePage'));
const VendorsIndexPage = lazy(() => import('./pages/VendorsIndexPage'));
const VendorPage = lazy(() => import('./pages/VendorPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
const CelebrationEditPage = lazy(() => import('./pages/CelebrationEditPage'));

function ScrollRestore() {
  const { pathname } = useLocation();
  const lenis = useLenis();
  useEffect(() => {
    // A visitor who scrolled the prerendered page while the app was still loading keeps their place.
    if (keepsBootPosition(pathname)) return;
    clearBootPosition();
    lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname, lenis]);
  return null;
}

function OrganizationSchema() {
  // Mounted once at the app root (not per-page) so the business's NAP/entity
  // data — the actual fix for Phase 8 — is present on every route, not just
  // the homepage. Each page still applies its own page-specific schema
  // (WebSite, Breadcrumb, Article, FAQ...) under a separate DOM id, so the
  // two never collide.
  useEffect(() => {
    applyStructuredData(generateOrganizationSchema(), 'ld-organization');
  }, []);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Home's LCP-critical components (Hero, Preloader, RevealText,
          MagneticButton, Navbar) use `m` instead of `motion` so the main
          bundle only needs this smaller synchronous feature set rather than
          framer-motion's full animation engine (which still loads normally,
          just as part of whichever lazy route chunk actually uses `motion`
          directly). `strict` is intentionally off — most page-specific
          components still use `motion` and continue to work unchanged. */}
      <LazyMotion features={domAnimation}>
        <SmoothScrollProvider>
          <ScrollRestore />
          <OrganizationSchema />
          <div>
            <AnnouncementBar />
            <Navbar />
            <Suspense fallback={<div className="min-h-screen bg-ink" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/experiences" element={<ExperiencesPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/team" element={<TeamPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/services" element={<ServicesIndexPage />} />
                <Route path="/services/:slug" element={<ServicePage />} />
                <Route path="/venues" element={<VenuesIndexPage />} />
                <Route path="/venues/:slug" element={<VenuePage />} />
                <Route path="/vendors" element={<VendorsIndexPage />} />
                <Route path="/vendors/:slug" element={<VendorPage />} />
                <Route path={CAMPAIGN.path} element={<CelebrationEditPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <Footer />
            <WhatsAppButton />
            <SeasonalMount />
          </div>
        </SmoothScrollProvider>
      </LazyMotion>
    </BrowserRouter>
  );
}
