import { Link } from 'react-router-dom';

const facts = [
  { value: 'Full-service', label: 'Planning & production' },
  { value: 'One team', label: 'Start to finish' },
  { value: 'Lahore-wide', label: 'Venues & vendors' },
  { value: 'Direct line', label: 'To your coordinator' },
];

const inline = 'gold-underline font-semibold text-coal';

export default function About() {
  return (
    <section id="about" data-scene="02 · ABOUT" className="tone-orange relative py-20 md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="mb-8 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-coal">
            <span aria-hidden className="block h-[2px] w-10 bg-coal" />
            About us
          </p>
          <div className="relative">
            <img
              src="/media/about.webp"
              alt="White roses and gold candle holders along a long wedding table beneath draped ivory fabric and crystal chandeliers"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
            <img
              src="/media/gallery/detail-4.webp"
              alt="Floor seating with sage-green bolsters, pink satin cushions and a flower hoop arch under chandeliers"
              className="absolute -bottom-10 -right-4 hidden w-[48%] border-[10px] border-flame object-cover md:block lg:-right-10"
              loading="lazy"
            />
          </div>
        </div>

        <div className="flex flex-col lg:col-span-7 lg:pl-10">
          <h2 className="text-[46px] leading-[0.98] md:text-[76px]">We don&rsquo;t just plan your event. We run it.</h2>
          <div className="mt-10 grid gap-6 text-[17px] leading-[1.7] text-coal md:grid-cols-2 md:gap-8">
            <p>
              Baraka Events is an{' '}
              <Link to="/services/event-management" className={inline}>
                event planning and management company
              </Link>{' '}
              based in Gulberg, Lahore. We plan and produce weddings, corporate events and{' '}
              <Link to="/services/birthday-events" className={inline}>
                private celebrations
              </Link>{' '}
              across the city — from the havelis of the Walled City to the
              marquees of DHA and the ballrooms of Gulberg.
            </p>
            <p>
              As a{' '}
              <Link to="/services/wedding-planning" className={inline}>
                wedding planner in Lahore
              </Link>
              , we plan a shaadi's mehndi, baraat, nikkah and walima as one continuous
              production, not four separate bookings. As a{' '}
              <Link to="/services/corporate-events" className={inline}>
                corporate event planner
              </Link>
              , we handle stage design, lighting and hospitality with the same people who
              do this for weddings, so nothing feels improvised. Either way, the same team
              stays with you from the first meeting to the last guest leaving.
            </p>
          </div>

          <dl className="mt-auto grid grid-cols-2 pt-12 md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="border-t-2 border-coal py-4 pr-4">
                <dt className="font-serif-display text-[28px] leading-tight text-coal md:text-[30px]">{f.value}</dt>
                <dd className="mt-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-coal">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
