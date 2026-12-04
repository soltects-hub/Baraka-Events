import LeadershipProfile from './LeadershipProfile';

export default function Team() {
  return (
    <section id="team" data-scene="09 · TEAM" className="tone-black relative py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid gap-6 border-b-2 border-paper/20 pb-10 md:grid-cols-12 md:items-end md:pb-14">
          <h2 className="text-[44px] leading-[0.98] md:col-span-7 md:text-[72px]">The face behind Baraka</h2>
          <p className="max-w-sm text-[16px] leading-relaxed text-mist md:col-span-5 md:justify-self-end">
            Every Baraka production is reviewed personally, from stage layout
            to final vendor sign-off, before it goes live.
          </p>
        </div>
      </div>
      <LeadershipProfile />
    </section>
  );
}
