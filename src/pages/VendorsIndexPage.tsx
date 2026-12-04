import PageHero from '../components/PageHero';
import { Btn } from '../components/ui';
import { vendors } from '../lib/vendors';
import { useSEO } from '../seo';

/**
 * Foundation-phase index page (architecture proposal approved 2026-09-29,
 * Phase 1). `vendors` ships empty on purpose — see VenuesIndexPage.tsx for
 * the same rationale. Real listings and their card grid are Phase 2 work.
 */
export default function VendorsIndexPage() {

  useSEO({
    title: 'Vendors — Baraka Events',
    description: 'A directory of real, verified event vendors we work with in Lahore, currently in development.',
    canonical: '/vendors',
    noindex: true,
  });

  if (vendors.length > 0) {
    // Real listings ship in Phase 2 — this branch is intentionally unbuilt.
    return null;
  }

  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Vendors' }]}
        eyebrow="Vendors"
        title="A vetted vendor directory is on its way."
        lede={
          <p>
            We're building a directory of vendors we genuinely work with — caterers, florists,
            photographers and more — verified before they're ever listed. Until then, get in touch
            and we'll connect you directly.
          </p>
        }
      >
        <div className="btn-pair">
          <Btn href="/services">See our services</Btn>
          <Btn href="/contact" variant="secondary">Ask us directly</Btn>
        </div>
      </PageHero>
    </main>
  );
}
