import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../lib/posts';
import { galleryImgProps, GALLERY_SIZES } from '../lib/galleryImages';
import { useSEO, seoConfig, routes, generateWebsiteSchema, generateBreadcrumbSchema, applyStructuredData, composeSchemaGraph } from '../seo';
import PageHero from '../components/PageHero';
import { Arrow } from '../components/ui';

export default function Blog() {
  const [filter, setFilter] = useState('All');
  useSEO({
    title: 'The Baraka Journal \u2014 Wedding & Event Insights from Lahore',
    description:
      'Venue intelligence, design direction and honest planning advice for Lahore\u2019s weddings and events, written by the Baraka Events production team.',
    canonical: routes.blog,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    applyStructuredData(
      composeSchemaGraph([
        generateWebsiteSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: seoConfig.site.url },
          { name: 'Blog', url: `${seoConfig.site.url}${routes.blog}` },
        ]),
      ])
    );
  }, []);

  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];
  const shown = filter === 'All' ? posts : posts.filter((p) => p.category === filter);
  const [featured, ...rest] = shown;

  return (
    <main>
      <PageHero
        surface="void"
        className="page-hero--compact"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Journal' }]}
        eyebrow="The Baraka Journal"
        title="Notes from the atelier"
        lede={
          <p>
            Venue intelligence, design direction and honest planning advice for
            Lahore's weddings and events &mdash; written by the team that produces them.
          </p>
        }
        foot={
          <span className="filter-row__list" role="group" aria-label="Filter the journal by topic">
            {categories.map((c) => (
              <button key={c} type="button" className="filter-chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
            <span className="counter journal-count">{shown.length} posts</span>
          </span>
        }
      />

      <section className="section section--tight" data-surface="light">
        <div className="shell">
          {featured && (
            <Link to={`/blog/${featured.slug}`} className="post post--featured" data-reveal="">
              <span className="post__media">
                <img src={featured.image} alt={featured.imageAlt} fetchPriority="high" />
                <span className="post__flag">Featured</span>
              </span>
              <span className="post__body">
                <span className="post__meta"><span>{featured.category}</span><span>{featured.date} · {featured.readTime}</span></span>
                <h2 className="post__title">{featured.title}</h2>
                <span className="post__excerpt">{featured.excerpt}</span>
                <span className="link-arrow">Read the story <Arrow /></span>
              </span>
            </Link>
          )}

          <div className="posts journal-grid">
            {rest.map((post, i) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="post" data-reveal="" style={{ ['--d' as string]: i % 3 }}>
                <span className="post__media">
                  <img src={post.image} {...galleryImgProps(post.image, GALLERY_SIZES.card)} alt={post.imageAlt} loading="lazy" />
                </span>
                <span className="post__body">
                  <span className="post__meta"><span>{post.category}</span><span>{post.readTime}</span></span>
                  <h3 className="post__title">{post.title}</h3>
                  <span className="post__excerpt">{post.excerpt}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
