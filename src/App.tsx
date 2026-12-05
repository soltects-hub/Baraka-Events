import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';
import { SmoothScrollProvider } from './lib/scroll';
import { PageTransitions } from './lib/pageTransition';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import CursorHalo from './components/CursorHalo';
import { RevealObserver, LoopPauser } from './components/ui';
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
const load = {
  AboutPage: () => import('./pages/AboutPage'),
  ExperiencesPage: () => import('./pages/ExperiencesPage'),
  PortfolioPage: () => import('./pages/PortfolioPage'),
  GalleryPage: () => import('./pages/GalleryPage'),
  TeamPage: () => import('./pages/TeamPage'),
  ContactPage: () => import('./pages/ContactPage'),
  Blog: () => import('./pages/Blog'),
  BlogPost: () => import('./pages/BlogPost'),
  ServicesIndexPage: () => import('./pages/ServicesIndexPage'),
  ServicePage: () => import('./pages/ServicePage'),
  VenuesIndexPage: () => import('./pages/VenuesIndexPage'),
  VenuePage: () => import('./pages/VenuePage'),
  VendorsIndexPage: () => import('./pages/VendorsIndexPage'),
  VendorPage: () => import('./pages/VendorPage'),
  NotFound: () => import('./pages/NotFound'),
};
const AboutPage = lazy(load.AboutPage);
const ExperiencesPage = lazy(load.ExperiencesPage);
const PortfolioPage = lazy(load.PortfolioPage);
const GalleryPage = lazy(load.GalleryPage);
const TeamPage = lazy(load.TeamPage);
const ContactPage = lazy(load.ContactPage);
const Blog = lazy(load.Blog);
const BlogPost = lazy(load.BlogPost);
const ServicesIndexPage = lazy(load.ServicesIndexPage);
const ServicePage = lazy(load.ServicePage);
// Foundation-phase pages (architecture proposal approved 2026-09-29, Phase 1)
// — both render an honest "in development" state until Phase 2 adds real,
// verified listings to src/lib/venues.ts / src/lib/vendors.ts.
const VenuesIndexPage = lazy(load.VenuesIndexPage);
const VenuePage = lazy(load.VenuePage);
const VendorsIndexPage = lazy(load.VendorsIndexPage);
const VendorPage = lazy(load.VendorPage);
const NotFound = lazy(load.NotFound);

/** the code-split chunk a path needs, so a page transition can fetch it before swapping pages */
function preloadRoute(pathname: string): Promise<unknown> {
  const [, first = '', rest] = pathname.split('/');
  const pick: Record<string, () => Promise<unknown>> = {
    about: load.AboutPage, experiences: load.ExperiencesPage, portfolio: load.PortfolioPage, gallery: load.GalleryPage,
    team: load.TeamPage, contact: load.ContactPage, blog: rest ? load.BlogPost : load.Blog,
    services: rest ? load.ServicePage : load.ServicesIndexPage, venues: rest ? load.VenuePage : load.VenuesIndexPage,
    vendors: rest ? load.VendorPage : load.VendorsIndexPage,
  };
  if (!first) return Promise.resolve();
  return (pick[first] ?? load.NotFound)();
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
          <PageTransitions preload={preloadRoute}>
          <OrganizationSchema />
          <RevealObserver />
          <LoopPauser />
          <div>
            <Navbar />
            <div id="main" tabIndex={-1} style={{ outline: 'none' }}>
            <Suspense fallback={<div data-route-pending="" style={{ minHeight: '100vh' }} />}>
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
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            </div>
            <Footer />
            <WhatsAppButton />
          </div>
          <CursorHalo />
          </PageTransitions>
        </SmoothScrollProvider>
      </LazyMotion>
    </BrowserRouter>
  );
}
