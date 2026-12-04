const steps = [
  {
    n: '01',
    title: 'Discovery',
    text: 'A first conversation about your guest count, budget range, dates and what you actually want the day to feel like. This shapes everything that follows.',
  },
  {
    n: '02',
    title: 'Concept & Design',
    text: 'We put together a design direction for the space — layout, florals, lighting, stage and table setup. You see and approve it before any vendor is booked.',
  },
  {
    n: '03',
    title: 'Vendor Coordination',
    text: 'We bring in caterers, musicians, decor teams and technicians from our own network, or work with vendors you already trust and hold them to the same brief.',
  },
  {
    n: '04',
    title: 'Production',
    text: 'A detailed run-of-show with timings and backup plans. Rehearsals, load-ins and technical checks happen before the event, not during it.',
  },
  {
    n: '05',
    title: 'The Event',
    text: 'On the day, our team handles vendor calls, timing and problem-solving so you do not have to. You attend your own event as a guest, not a project manager.',
  },
];

export default function Process() {
  return (
    <section id="process" data-scene="08 · PROCESS" className="tone-white relative py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid gap-6 border-b-2 border-coal pb-10 md:grid-cols-12 md:items-end md:pb-14">
          <h2 className="text-[44px] leading-[0.98] md:col-span-7 md:text-[72px]">How a Baraka event actually comes together</h2>
          <p className="max-w-md text-[16px] leading-relaxed text-mist md:col-span-5 md:justify-self-end">
            Five stages, from the first conversation to the event itself. It is the same process
            whether the guest count is fifty or fifteen hundred.
          </p>
        </div>

        <ol className="grid md:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <li
              key={step.n}
              className={`reveal border-b-2 border-coal py-8 md:pr-8 lg:border-b-0 lg:py-10 ${i > 0 ? 'lg:border-l-2 lg:pl-6' : ''}`}
            >
              <span className="block font-serif-display text-[64px] leading-none text-coal">{step.n}</span>
              <span aria-hidden className="mt-4 block h-[6px] w-12 bg-flame" />
              <h3 className="mt-5 text-[26px] leading-tight md:text-[28px]">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-mist">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
