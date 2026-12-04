import { faqs } from '../lib/faqs';
import { Btn, Eyebrow, Lines, SmartLink } from './ui';

// The on-page grouping only; the FAQPage schema still mirrors lib/faqs.ts in order.
const groups = [
  { title: 'Planning & booking', items: [0, 1, 8, 9] },
  { title: 'What we do', items: [2, 3, 4, 6] },
  { title: 'Where we work & what it costs', items: [5, 7] },
];

export default function FAQ() {
  return (
    <section id="faq" className="section" data-surface="light" aria-labelledby="faq-heading">
      <div className="shell faq">
        <div className="faq__head">
          <div className="section__intro">
            <Eyebrow>FAQ</Eyebrow>
            <Lines id="faq-heading" lines={['Your questions.', 'Our answers.']} />
          </div>
          <p className="section__aside" data-reveal="">Not on the list? Ask it in the form below or on WhatsApp; we reply within one business day.</p>
          <div data-reveal=""><Btn href="#contact" variant="secondary">Ask a question</Btn></div>
        </div>

        <div className="faq__list">
          {groups.map((g) => (
            <div key={g.title} className="faq__group" data-reveal="">
              <h3 className="faq__group-title">{g.title}</h3>
              {g.items.map((i) => {
                const f = faqs[i];
                if (!f) return null;
                return (
                  <details key={f.q} className="qa" name="faq" open={i === 0}>
                    <summary>
                      <span>{f.q}</span>
                      <span className="qa__icon" aria-hidden />
                    </summary>
                    <div className="qa__answer">
                      <p>{f.a}</p>
                      {f.related && f.related.length > 0 && (
                        <p style={{ marginTop: '.875rem', display: 'flex', flexWrap: 'wrap', gap: '.5rem 1.25rem', fontSize: '.875rem' }}>
                          {f.related.map((l) => (
                            <SmartLink key={l.to} to={l.to}>{l.text}</SmartLink>
                          ))}
                        </p>
                      )}
                    </div>
                  </details>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
