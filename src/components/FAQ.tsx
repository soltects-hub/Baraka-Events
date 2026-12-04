import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { faqs } from '../lib/faqs';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" data-scene="11 · FAQ" className="tone-white border-t-2 border-coal py-20 md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-[44px] leading-[0.98] md:text-[64px] lg:sticky lg:top-28">Questions people ask us</h2>
        </div>

        <div className="divide-y-2 divide-coal border-y-2 border-coal lg:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const hasRelated = !!f.related && f.related.length > 0;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                  >
                    <span className="text-[21px] leading-snug text-coal md:text-[25px]">
                      {f.q}
                    </span>
                    <span
                      aria-hidden
                      className={`relative flex h-10 w-10 shrink-0 items-center justify-center transition-colors ${isOpen ? 'bg-flame' : 'bg-coal'}`}
                    >
                      <span className={`absolute h-[2px] w-4 ${isOpen ? 'bg-coal' : 'bg-paper'}`} />
                      {!isOpen && <span className="absolute h-4 w-[2px] bg-paper" />}
                    </span>
                  </button>
                </h3>
                {/* Every answer stays mounted — collapsed to height 0, not removed.
                    Mounting only the open answer meant 7 of the 8 answers were never
                    in the prerendered HTML or in the DOM a crawler renders (they
                    existed only in the FAQPage JSON-LD), on the page that carries
                    most of the site's search impressions. `inert` keeps a collapsed
                    answer out of the tab order and the accessibility tree. */}
                <motion.div
                  id={`faq-a-${i}`}
                  initial={false}
                  animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                  inert={!isOpen}
                >
                  <p
                    className={`max-w-3xl border-l-[6px] border-flame pl-5 text-[16px] leading-relaxed text-mist ${
                      hasRelated ? 'mb-4' : 'mb-8'
                    }`}
                  >
                    {f.a}
                  </p>
                  {hasRelated && (
                    <p className="mb-8 max-w-3xl pl-[26px] text-[13px] font-semibold uppercase tracking-[0.1em] text-mist-dim">
                      Related:{' '}
                      {f.related!.map((l, j) => (
                        <span key={l.to}>
                          {j > 0 && ' · '}
                          <Link to={l.to} className="gold-underline text-gold hover:text-gold-soft">
                            {l.text}
                          </Link>
                        </span>
                      ))}
                    </p>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
