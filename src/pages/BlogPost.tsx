import { Fragment, useEffect, type ReactNode } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { getPost, getRelatedPosts } from '../lib/posts';
import { getService } from '../lib/services';
import { postServiceLinks } from '../lib/postService';
import { postSeoTitles } from '../lib/postSeoTitles';
import { postSeoDescriptions } from '../lib/postSeoDescriptions';
import { extractPostFaqs } from '../lib/postFaqs';
import { galleryImgProps, GALLERY_SIZES } from '../lib/galleryImages';
import { Btn, Eyebrow, Arrow, ArrowLeft } from '../components/ui';
import { WHATSAPP_URL } from '../lib/whatsapp';
import {
  useSEO,
  seoConfig,
  routes,
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  applyStructuredData,
  composeSchemaGraph,
} from '../seo';

// Inline links inside a paragraph: [anchor text](/path) for same-site pages, and [anchor text](https://host/...) for the
// few sources a post cites. Posts could only link from the "Related:" row under a paragraph, never from the sentence that
// earns the link. A site path must start with a single "/", and an external link is accepted only when the PARSED url is
// https with no credentials and its hostname is in CITED_HOSTS (exact match, not a pattern), so a stray bracket in prose
// can never become a link to anywhere else; anything else stays plain text.
const INLINE_LINK = /\[([^\]]+)\]\((\/(?![/\\])[^)\s]*|https:\/\/[^)\s]+)\)/g;
const CITED_HOSTS = new Set(['aqi.punjab.gov.pk', 'tribune.com.pk', 'nasirlawsite.com', 'dunyanews.tv', 'www.dawn.com', 'www.app.com.pk', 'www.thenews.pk', 'blog.wego.com', 'propakistani.pk', 'www.geo.tv']);

function citedUrl(href: string): string | null {
  try {
    const u = new URL(href);
    return u.protocol === 'https:' && !u.username && !u.password && CITED_HOSTS.has(u.hostname) ? u.href : null;
  } catch {
    return null;
  }
}

function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_LINK)) {
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    const href = m[2];
    if (href.startsWith('/')) {
      out.push(
        <Link key={start} to={href}>
          {m[1]}
        </Link>
      );
    } else {
      const cited = citedUrl(href);
      out.push(
        cited ? (
          <a key={start} href={cited} target="_blank" rel="noopener noreferrer">
            {m[1]}
          </a>
        ) : (
          m[0]
        )
      );
    }
    last = start + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = slug ? getPost(slug) : undefined;
  const linkedService = post ? getService(postServiceLinks[post.slug] ?? '') : undefined;

  useSEO({
    title: post ? (postSeoTitles[post.slug] ?? `${post.title} \u2014 The Baraka Journal`) : 'The Baraka Journal',
    description: post ? (postSeoDescriptions[post.slug] ?? post.excerpt) : seoConfig.site.description,
    canonical: post ? routes.blogPost(post.slug) : routes.blog,
    image: post?.image,
    imageAlt: post?.imageAlt,
    type: post ? 'article' : 'website',
    publishedDate: post?.publishedISO,
    modifiedDate: post?.updatedISO,
  });

  useEffect(() => {
    if (!post) return;
    window.scrollTo(0, 0);
    applyStructuredData(
      composeSchemaGraph([
        generateArticleSchema({
          title: post.title,
          description: post.excerpt,
          image: post.image,
          imageAlt: post.imageAlt,
          publishedDate: post.publishedISO,
          modifiedDate: post.updatedISO,
          slug: post.slug,
        }),
        generateBreadcrumbSchema([
          { name: 'Home', url: seoConfig.site.url },
          { name: 'Blog', url: `${seoConfig.site.url}${routes.blog}` },
          { name: post.title, url: `${seoConfig.site.url}${routes.blogPost(post.slug)}` },
        ]),
        // FAQPage from the post's visible "FAQs: …" section (lib/postFaqs.ts).
        ...(() => {
          const faqs = extractPostFaqs(post.blocks);
          return faqs.length >= 2 ? [generateFAQSchema(faqs)] : [];
        })(),
      ])
    );
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  const related = getRelatedPosts(post.slug);

  return (
    <main>
      {/* hero */}
      <section className="article-hero" data-surface="light">
        <div className="shell article-hero__inner">
          <Link to="/blog" className="article-hero__back"><ArrowLeft /> The Baraka Journal</Link>
          <Eyebrow>{post.category}</Eyebrow>
          <h1 className="article-hero__title lines" data-reveal=""><span><span>{post.title}</span></span></h1>
          <p className="article-hero__meta">{post.date} · {post.readTime}</p>
        </div>
        <div className="shell">
          <figure className="article-hero__media" data-reveal="" style={{ ['--d' as string]: 1 }}>
            <img src={post.image} alt={post.imageAlt} fetchPriority="high" />
          </figure>
        </div>
      </section>

      {/* body */}
      <section data-surface="light" className="article-wrap">
        <article className="shell prose-baraka article">
          {post.blocks.map((b, i) =>
            b.h ? (
              <h2 key={i}>{b.h}</h2>
            ) : (
              <Fragment key={i}>
                <p>{b.p ? renderInline(b.p) : null}</p>
                {b.related && b.related.length > 0 && (
                  <p className="article__related">
                    <span>Related</span>
                    {b.related.map((r) => (
                      <Link key={r.to ?? r.slug} to={r.to ?? `/blog/${r.slug}`}>
                        {r.text}
                      </Link>
                    ))}
                  </p>
                )}
              </Fragment>
            )
          )}

          {/* The service this post maps to. Posts used to link only to other
              posts, so nothing in the blog ever pointed back at a commercial
              page. */}
          {linkedService && (
            <p className="article__service">
              <span>Our service</span>
              <Link to={routes.servicePage(linkedService.slug)}>{linkedService.title}</Link>
            </p>
          )}
        </article>
      </section>

      {/* CTA */}
      <section className="svc-cta" data-surface="accent">
        <div className="grain" aria-hidden />
        <div className="shell svc-cta__inner">
          <div className="section__intro">
            <h2 className="lines t-mega" data-reveal=""><span><span>Planning something extraordinary?</span></span></h2>
            <p className="svc-cta__copy">
              Book a complimentary consultation with our atelier in Gulberg &mdash; we'll bring the venue intelligence, you bring the vision.
            </p>
          </div>
          <div className="btn-pair">
            <Btn href="#contact" variant="ink">Book consultation</Btn>
            <Btn href={WHATSAPP_URL} variant="white" external>WhatsApp us</Btn>
          </div>
        </div>
      </section>

      {/* related */}
      {related.length > 0 && (
        <section className="section" data-surface="light">
          <div className="shell">
            <div className="section__head">
              <div className="section__intro">
                <Eyebrow>Keep reading</Eyebrow>
                <h2 className="lines t-display" data-reveal=""><span><span>More from the Journal</span></span></h2>
              </div>
              <Link to="/blog" className="link-arrow">All posts <Arrow /></Link>
            </div>
            <div className="posts">
              {related.map((p, i) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="post" data-reveal="" style={{ ['--d' as string]: i % 3 }}>
                  <span className="post__media">
                    <img src={p.image} {...galleryImgProps(p.image, GALLERY_SIZES.card)} alt={p.imageAlt} loading="lazy" />
                  </span>
                  <span className="post__body">
                    <span className="post__meta"><span>{p.category}</span><span>{p.readTime}</span></span>
                    <h3 className="post__title">{p.title}</h3>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
