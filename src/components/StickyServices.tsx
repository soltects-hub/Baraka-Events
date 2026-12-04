import { Link } from 'react-router-dom';

const services = [
  {
    index: '01',
    title: 'Weddings',
    tagline: 'Every function, one plan',
    description:
      'Mehndi, baraat, nikkah and walima planned as one production instead of four separate events. We handle venue selection, stage and floral design, catering coordination and guest logistics, so the story stays consistent from the first night to the last.',
    image: '/media/gallery/wedding-13.webp',
    imageAlt: 'Baraat lounge seating on a patterned carpet facing a stage of hanging chandeliers and greenery between red drapes',
    details: ['Mehndi · Baraat · Nikkah · Walima', 'Destination & Multi-Day Weddings', 'Stage, Floral & Lighting Design'],
    link: { to: '/services/wedding-planning', text: 'Wedding planning' },
  },
  {
    index: '02',
    title: 'Corporate Events',
    tagline: 'Built to run on schedule',
    description:
      "Product launches, executive summits and award nights for brands that cannot afford a technical delay. We handle stage design, AV, run-of-show timing and hospitality across Lahore's hotels, expo halls and private venues.",
    image: '/media/gallery/corporate-3.webp',
    imageAlt: 'Ballroom conference set-up with a lighting truss, LED stage screen, red carpet aisle and round tables',
    details: ['Launches, Summits & Award Nights', 'Stage Design & AV Production', 'Guest & Executive Hospitality'],
    link: { to: '/services/corporate-events', text: 'Corporate events' },
  },
  {
    index: '03',
    title: 'Private Celebrations',
    tagline: 'Sized to the guest list',
    description:
      'Birthdays, aqeeqahs, anniversaries and family mehfils, planned with the same attention whether it is fifteen guests or a hundred and fifty. A smaller guest list gets more design detail per guest, not less.',
    image: '/media/private-celebrations-dinner.webp',
    imageAlt: 'Long candlelit dining table in a timber pavilion, with white draped fabric overhead, string lights, a cream table runner and candles in glass holders on the floor',
    focus: '50% 42%',
    details: ['Milestone Birthdays & Anniversaries', 'Rooftop Dinners & Garden Mehfils', 'Private & Intimate Gatherings'],
    link: { to: '/services/birthday-events', text: 'Private celebrations' },
  },
];

// Corporate event types (not client names: no client list has been supplied, and none is invented).
const corporateTypes = [
  'Product Launches',
  'Award Nights',
  'Annual Dinners',
  'Conferences',
  'Executive Summits',
  'Leadership Offsites',
  'AGMs',
  'Client Dinners',
  'Team Celebrations',
];

/** Services: three editorial rows (formerly a 340vh scroll-locked panel), then the corporate event types. */
export default function StickyServices() {
  return (
    <section id="experiences" data-scene="03 · SERVICES" className="tone-white relative py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid gap-6 border-b-2 border-coal pb-10 md:grid-cols-12 md:items-end md:pb-14">
          <h2 className="text-[52px] leading-[0.95] md:col-span-7 md:text-[88px]">What we plan</h2>
          <p className="max-w-md text-[16px] leading-relaxed text-mist md:col-span-5 md:justify-self-end">
            Three kinds of event, one team. The same people design, book and run each one, from the
            first meeting to the last guest leaving.
          </p>
        </div>

        <div>
          {services.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={s.index} className="reveal grid gap-8 border-b-2 border-coal py-12 md:grid-cols-12 md:gap-10 md:py-16">
                <div className={`md:col-span-7 ${flip ? 'md:order-2' : ''}`}>
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                    style={s.focus ? { objectPosition: s.focus } : undefined}
                    className="aspect-[4/3] w-full object-cover md:aspect-[16/11]"
                  />
                </div>
                <div className={`flex flex-col md:col-span-5 ${flip ? 'md:order-1' : ''}`}>
                  <span aria-hidden className="flex h-14 w-14 items-center justify-center bg-flame font-serif-display text-2xl text-coal">
                    {s.index}
                  </span>
                  <h3 className="mt-6 text-[40px] leading-none md:text-[56px]">{s.title}</h3>
                  <p className="mt-3 font-serif-display text-[22px] italic text-coal md:text-[26px]">{s.tagline}</p>
                  <p className="mt-5 text-[16px] leading-relaxed text-mist">{s.description}</p>
                  <ul className="mt-6 border-t-2 border-coal">
                    {s.details.map((d) => (
                      <li key={d} className="border-b border-coal/20 py-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-coal">
                        {d}
                      </li>
                    ))}
                  </ul>
                  <Link to={s.link.to} className="gold-underline mt-6 self-start text-[15px] font-semibold text-coal">
                    {s.link.text} &rarr;
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* the corporate side, as a plain list */}
        <div className="grid gap-8 pt-14 md:grid-cols-12 md:pt-20">
          <h2 className="text-[34px] leading-[1.05] md:col-span-4 md:text-[44px]">The kinds of corporate events we plan</h2>
          <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3 md:col-span-8">
            {corporateTypes.map((t) => (
              <li key={t} className="border-t-2 border-coal py-4 font-serif-display text-[22px] leading-tight text-coal md:text-[26px]">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
