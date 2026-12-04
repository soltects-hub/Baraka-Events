// Real Google reviews, quoted as written. Shown together: no carousel, no star icons.
const testimonials = [
  {
    quote:
      "My sister's wedding was recently, and although I checked many online event planners, my communication was with Baraka Events. They managed our Mehndi function as well as the Barat very professionally. We didn't face any kind of tension, and the decor was extremely beautiful.",
    name: 'Noreiz Ahmad',
    role: 'Google review — Mehndi & Barat, Lahore',
  },
  {
    quote: 'My birthday experience with Baraka Events was excellent, they did an amazing job.',
    name: 'Noman Khan',
    role: 'Google review — birthday celebration',
  },
  {
    quote: 'Had a great experience over here.',
    name: 'Almas Kousar',
    role: 'Google review',
  },
];

export default function Testimonials() {
  const [lead, ...rest] = testimonials;
  return (
    <section id="testimonials" data-scene="10 · REVIEWS" className="tone-white relative py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <h2 className="border-b-2 border-coal pb-8 text-[44px] leading-none md:text-[72px]">What clients said</h2>

        <div className="grid gap-12 pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-16">
          <figure className="reveal lg:col-span-7">
            <span aria-hidden className="block font-serif-display text-[120px] leading-[0.6] text-flame">&ldquo;</span>
            <blockquote className="mt-4 font-serif-display text-[26px] leading-[1.3] text-coal md:text-[34px]">{lead.quote}</blockquote>
            <figcaption className="mt-8 border-l-[6px] border-flame pl-4">
              <span className="block text-[15px] font-semibold text-coal">{lead.name}</span>
              <span className="block text-[13px] text-mist">{lead.role}</span>
            </figcaption>
          </figure>

          <div className="grid content-start gap-10 lg:col-span-5 lg:border-l-2 lg:border-coal lg:pl-10">
            {rest.map((t) => (
              <figure key={t.name} className="reveal border-t-2 border-coal pt-6 lg:first:border-t-0 lg:first:pt-0">
                <blockquote className="font-serif-display text-[24px] leading-[1.3] text-coal md:text-[28px]">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5">
                  <span className="block text-[15px] font-semibold text-coal">{t.name}</span>
                  <span className="block text-[13px] text-mist">{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
