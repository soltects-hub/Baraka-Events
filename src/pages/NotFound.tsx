import PageHero from '../components/PageHero';
import { Btn } from '../components/ui';
import { useSEO } from '../seo';

export default function NotFound() {
  useSEO({
    title: 'Page Not Found — Baraka Events',
    description: "The page you're looking for doesn't exist or may have moved.",
    canonical: '/404',
    noindex: true,
  });

  return (
    <main>
      <PageHero
        surface="void"
        eyebrow="404"
        title="This page has wandered off"
        lede={<p>The page you're looking for doesn't exist or may have moved. Let's get you back to the atelier.</p>}
      >
        <div className="btn-pair">
          <Btn href="/">Back to home</Btn>
          <Btn href="/blog" variant="secondary">Visit the Journal</Btn>
        </div>
      </PageHero>
    </main>
  );
}
