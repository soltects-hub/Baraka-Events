import { Link } from 'react-router-dom';

type Shot = { src: string; alt: string; category: string; title: string; note?: string };

// Real Baraka Events productions from the approved Gallery library. The old homepage
// showed many of these four times over (portfolio pan, tilt cards, 3D archive, showreel);
// here each photograph appears once.
const work: Shot[] = [
  { src: '/media/gallery/wedding-17.webp', alt: 'Stage under a ceiling of blush flowers and hanging crystal garlands with a lotus-pattern lit floor', category: 'Walima reception', title: 'Arches and ambient light', note: 'A room reshaped with light, not just decor' },
  { src: '/media/showreel-3.webp', alt: 'Rows of hanging crystal chandeliers and bead curtains over a pink lounge beside a white aisle at night', category: 'Baraat', title: 'The chandelier canopy', note: 'Hundreds of point-lights hung by hand' },
  { src: '/media/gallery/corporate-1.webp', alt: 'Event hall with red truss arches, LED screens and a circular central platform', category: 'Corporate event', title: 'A branded LED stage', note: 'LED screens · truss lighting · stage platform' },
  { src: '/media/showreel-5.webp', alt: 'Pastel draped ceiling with tassels and fairy lights above pink velvet lounge sofas and parasols', category: 'Mehndi night', title: 'Canopy and colour', note: 'Draped fabric, fairy light and a working lounge floor' },
  { src: '/media/gallery/celebration-4.webp', alt: 'White flower wall with a Happy Birthday neon sign between two pink balloon columns', category: 'Private celebration', title: 'A birthday backdrop', note: 'Flower wall · neon sign · balloon columns' },
  { src: '/media/showreel-6.webp', alt: 'Orange and white draped canopy over white lattice sofas with yellow and pink cushions in daylight', category: 'Mehndi night', title: 'Daylight production', note: 'The same discipline, shot in full sun' },
  { src: '/media/showreel-4.webp', alt: 'Red arched panels, red flowers and a fairy-light ceiling of chandeliers around a round tufted sofa', category: 'Baraat', title: 'Colour as architecture', note: 'A full-red palette, built from floor to ceiling' },
  { src: '/media/gallery/corporate-2.webp', alt: 'Conference stage with a large LED screen, a branded lectern and a lit stage edge', category: 'Corporate event', title: 'A conference stage', note: 'LED screen · lectern · lit stage steps' },
];

function Frame({ s, className = '', imgClass = '' }: { s: Shot; className?: string; imgClass?: string }) {
  return (
    <figure className={`reveal group ${className}`}>
      <div className="overflow-hidden">
        <img
          src={s.src}
          alt={s.alt}
          loading="lazy"
          className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClass}`}
        />
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-paper/25 pt-3">
        <span className="text-[17px] text-paper">{s.title}</span>
        <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-flame">{s.category}</span>
      </figcaption>
    </figure>
  );
}

/** Selected work + the gallery preview, one black section (anchors #portfolio and #gallery). */
export default function HorizontalPortfolio() {
  return (
    <section id="portfolio" data-scene="05 · WORK" className="tone-black relative py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid gap-8 pb-12 md:grid-cols-12 md:items-end md:pb-16">
          <h2 className="text-[52px] leading-[0.95] md:col-span-7 md:text-[88px]">Selected work</h2>
          <div className="md:col-span-5 md:justify-self-end">
            <p className="max-w-md text-[16px] leading-relaxed text-mist">
              Weddings, corporate stages and private celebrations from our own productions in Lahore.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-semibold">
              <Link to="/portfolio" className="gold-underline text-paper">Full portfolio &rarr;</Link>
              <Link to="/gallery" className="gold-underline text-paper">Gallery &rarr;</Link>
            </div>
          </div>
        </div>

        {/* row 1: one large frame, two stacked */}
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-12">
          <Frame s={work[0]} className="md:col-span-8" imgClass="aspect-[4/3] md:aspect-[16/11]" />
          <div className="grid gap-y-10 md:col-span-4">
            <Frame s={work[1]} imgClass="aspect-[4/3]" />
            <Frame s={work[2]} imgClass="aspect-[4/3]" />
          </div>
        </div>

        {/* row 2: the gallery preview, three across, stepped */}
        <div id="gallery" className="mt-10 grid scroll-mt-24 gap-x-6 gap-y-10 md:mt-16 md:grid-cols-3">
          <Frame s={work[3]} imgClass="aspect-[3/4]" />
          <Frame s={work[4]} className="md:mt-20" imgClass="aspect-[3/4]" />
          <Frame s={work[5]} imgClass="aspect-[3/4]" />
        </div>

        {/* row 3: one narrow, one wide */}
        <div className="mt-10 grid gap-x-6 gap-y-10 md:mt-16 md:grid-cols-12">
          <Frame s={work[6]} className="md:col-span-5" imgClass="aspect-[4/5]" />
          <Frame s={work[7]} className="md:col-span-7 md:self-end" imgClass="aspect-[4/3]" />
        </div>
      </div>
    </section>
  );
}
