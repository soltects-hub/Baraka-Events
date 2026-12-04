import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Eyebrow } from './ui';

type Crumb = { label: string; to?: string };

/**
 * The inner-page hero from the reference: a graphite (or void) panel with the
 * breadcrumb, an eyebrow, the page's H1, a lede, optional actions and an
 * optional right-hand visual, closed by a hairline footer row.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  children,
  side,
  crumbs,
  surface = 'graphite',
  foot,
  className = '',
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  side?: ReactNode;
  crumbs?: Crumb[];
  surface?: 'graphite' | 'void' | 'light';
  foot?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`page-hero ${side ? 'page-hero--split' : ''} ${className}`.trim()} data-surface={surface}>
      <div className="grain" aria-hidden />
      <div className="shell page-hero__grid">
        <div className="page-hero__copy">
          {crumbs && crumbs.length > 0 && (
            <nav aria-label="Breadcrumb">
              <ol className="crumbs">
                {crumbs.map((c, i) => (
                  <li key={i} aria-current={i === crumbs.length - 1 ? 'page' : undefined}>
                    {c.to && i < crumbs.length - 1 ? <Link to={c.to}>{c.label}</Link> : c.label}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="page-hero__title lines" data-reveal="">
            <span><span>{title}</span></span>
          </h1>
          {lede && <div className="page-hero__lede" data-reveal="" style={{ ['--d' as string]: 1 }}>{lede}</div>}
          {children && <div className="page-hero__extra" data-reveal="" style={{ ['--d' as string]: 2 }}>{children}</div>}
        </div>
        {side && <div className="page-hero__side" data-reveal="" style={{ ['--d' as string]: 2 }}>{side}</div>}
      </div>
      <div className="shell page-hero__foot">
        {foot ?? <span />}
        <span className="status">Open for bookings · Lahore</span>
      </div>
    </section>
  );
}
