import { members } from '../lib/team';

/** The single leadership profile: portrait, name, role, bio. Static (parallax and glows removed in the 2027 redesign). */
export default function LeadershipProfile() {
  const leader = members[0];

  return (
    <div className="mx-auto grid max-w-[1440px] gap-10 px-6 pt-12 md:grid-cols-12 md:items-end md:gap-10 md:px-10 md:pt-16">
      <figure className="reveal relative md:col-span-5">
        <img
          src={leader.image}
          alt={`${leader.name}, ${leader.role} of Baraka Events`}
          className="aspect-[4/5] w-full object-cover"
          loading="lazy"
        />
        <span aria-hidden className="absolute -bottom-3 left-0 block h-3 w-1/3 bg-flame" />
      </figure>

      <div className="md:col-span-7 md:pb-4 md:pl-6">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-flame">Founder &amp; Chief Executive</p>
        <h3 className="mt-4 text-[52px] leading-[0.95] md:text-[96px]">{leader.name}</h3>
        <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-mist-dim">
          {leader.role} &middot; Baraka Events
        </p>
        <p className="mt-8 max-w-xl border-l-[6px] border-flame pl-5 text-[18px] leading-relaxed text-paper">{leader.bio}</p>
      </div>
    </div>
  );
}
