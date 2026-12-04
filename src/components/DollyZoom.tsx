const BEFORE_IMAGE = '/media/corporate-transformation-before.webp';
const AFTER_IMAGE = '/media/corporate-transformation-after.webp';

/** Before and after: the two photographs side by side (the hover mask and 3D tilt were removed in the 2027 redesign). */
export default function DollyZoom() {
  return (
    <section data-scene="04 · BEFORE & AFTER" className="tone-white relative py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid gap-6 pb-10 md:grid-cols-12 md:items-end">
          <h2 className="text-[40px] leading-[1] md:col-span-8 md:text-[64px]">The same room, before and after we build.</h2>
          <p className="max-w-sm text-[16px] leading-relaxed text-mist md:col-span-4 md:justify-self-end">
            An empty hotel ballroom, and the same ballroom produced for a corporate launch.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { label: 'Before', src: BEFORE_IMAGE, alt: 'Empty hotel ballroom with crystal chandeliers, before setup begins' },
            {
              label: 'After',
              src: AFTER_IMAGE,
              alt: 'Same ballroom fully produced for a corporate product launch, with stage, lighting and table settings',
            },
          ].map((p, i) => (
            <figure key={p.label} className="reveal">
              <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <figcaption className="mt-3 flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-coal">
                <span aria-hidden className={`block h-3 w-3 ${i ? 'bg-flame' : 'bg-coal'}`} />
                {p.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
