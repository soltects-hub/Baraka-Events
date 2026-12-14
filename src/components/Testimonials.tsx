import { Eyebrow, Lines } from './ui';
import { Seam } from './Dots';

// Real Google reviews, quoted as written.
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
  return (
    <section id="testimonials" className="section" data-surface="light" data-seam="" aria-labelledby="reviews-heading">
      {/* the dark event-reels section sits directly above */}
      <Seam from="#141414" />
      <div className="shell">
        <div className="section__head">
          <div className="section__intro">
            <Eyebrow>Reviews</Eyebrow>
            <Lines id="reviews-heading" lines={['In their words.', 'Quoted from Google.']} />
          </div>
          <p className="section__aside">Three reviews from our Google Business Profile, quoted exactly as they were written.</p>
        </div>
        <div className="reviews">
          {testimonials.map((t, i) => (
            <figure key={t.name} className="card review" data-reveal="" style={{ ['--d' as string]: i }}>
              <span className="review__mark" aria-hidden>&ldquo;</span>
              <blockquote className={i === 0 ? 't-narrative' : 't-heading'} style={{ lineHeight: i === 0 ? 1.12 : 1.2 }}>{t.quote}</blockquote>
              <figcaption><span>{t.name}</span><span>{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
