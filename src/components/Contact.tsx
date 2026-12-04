import { useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { trackLead } from '../lib/leadTracking';
import { WHATSAPP_URL } from '../lib/whatsapp';
import { members } from '../lib/team';
import { Eyebrow, Lines, Arrow } from './ui';

// Set in Vercel (and .env for local testing) as VITE_FORMSPREE_ENDPOINT,
// e.g. https://formspree.io/f/xxxxxxxx. Without it the form has nowhere real
// to send submissions, so it fails loudly instead of faking success.
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

const EVENT_TYPES = ['Wedding (Mehndi · Baraat · Nikkah · Walima)', 'Corporate Event', 'Private Celebration', 'Destination-Style Wedding', 'Other'];

const NEEDS = [
  { value: 'Full planning', desc: 'The whole event, start to finish.' },
  { value: 'Decor & design', desc: 'Stage, florals and lighting.' },
  { value: 'Catering', desc: 'A set menu from our kitchen.' },
  { value: 'Venue booking', desc: 'Shortlist and book a venue.' },
  { value: 'Day-of coordination', desc: 'Vendors and timing on the day.' },
  { value: 'Not sure yet', desc: 'Help me work out what I need.' },
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [params] = useSearchParams();
  // /contact?type=corporate (the corporate service page's quote button) opens with Corporate Event selected.
  const [eventType, setEventType] = useState(params.get('type') === 'corporate' ? 'Corporate Event' : '');
  const [needs, setNeeds] = useState<string[]>([]);
  const busy = useRef(false);
  const btn = useRef<HTMLButtonElement>(null);
  const corporate = eventType === 'Corporate Event';
  const founder = members[0];

  const toggleNeed = (v: string, on: boolean) => {
    if (v === 'Not sure yet') setNeeds(on ? ['Not sure yet'] : []);
    else setNeeds((cur) => (on ? [...cur.filter((x) => x !== 'Not sure yet'), v] : cur.filter((x) => x !== v)));
  };

  const shake = () => {
    const b = btn.current;
    if (!b) return;
    b.classList.remove('is-error');
    void b.offsetWidth;
    b.classList.add('is-error');
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy.current) return;
    if (!FORMSPREE_ENDPOINT) {
      console.error('[Contact] VITE_FORMSPREE_ENDPOINT is not set — form has nowhere to send submissions.');
      setStatus('error');
      shake();
      return;
    }
    busy.current = true;
    setStatus('sending');
    const form = e.currentTarget;
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      setStatus('sent');
      // The one real conversion moment: a consultation request actually reached us.
      // Official Contact conversion action under AW-18442458153.
      window.gtag?.('event', 'conversion', { send_to: 'AW-18442458153/hs6BCLvMnPUcEKmohtpE' });
      trackLead('contact_form');
      form.reset();
      setNeeds([]);
      setEventType('');
    } catch (err) {
      console.error('[Contact] submission failed:', err);
      setStatus('error');
      shake();
    } finally {
      busy.current = false;
    }
  };

  return (
    <section id="contact" className="section" data-surface="paper" aria-labelledby="contact-heading">
      <div className="shell contact">
        <div className="contact__head">
          <div className="section__intro">
            <Eyebrow>Contact</Eyebrow>
            <Lines id="contact-heading" lines={['Planning something?', 'Let’s talk.']} />
          </div>
          <p className="section__aside" data-reveal="">
            A wedding, a corporate event, a private celebration: tell us the basics and we will get back to you within one business day
            to arrange a free consultation, in person or by video.
          </p>
          <div className="avatars" data-reveal="">
            <span className="avatar"><img src={founder.image} alt={`${founder.name}, ${founder.role}`} width={128} height={128} loading="lazy" /></span>
          </div>
          <div className="contact__facts" data-reveal="">
            <span className="status">Open for bookings</span>
            <span>Replies within one business day</span>
            <a href="mailto:Booking@barakaevents.com">Booking@barakaevents.com</a>
            <a href="tel:+923139999039">+92 313 9999039</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            <span>LG 13A, Big City Plaza, Liberty Roundabout, Main Boulevard, Gulberg III, Lahore</span>
          </div>
        </div>

        <div className="contact__form" data-reveal="">
          <form className="cform" onSubmit={onSubmit} noValidate={false}>
            <div className="cform__row">
              <label className="cfield">
                <span className="cfield__label">Full name</span>
                <input id="name" name="name" required placeholder="Ayesha Khan" autoComplete="name" />
              </label>
              <label className="cfield">
                <span className="cfield__label">Email</span>
                <input id="email" name="email" type="email" required placeholder="you@email.com" autoComplete="email" />
              </label>
            </div>
            <div className="cform__row">
              <label className="cfield">
                <span className="cfield__label">Event type</span>
                <span className="cfield__select">
                  <select id="type" name="eventType" required value={eventType} onChange={(e) => setEventType(e.target.value)}>
                    <option value="" disabled>Select an occasion</option>
                    {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </span>
              </label>
              <label className="cfield">
                <span className="cfield__label">Preferred date</span>
                <input id="date" name="preferredDate" type="date" />
              </label>
            </div>
            <label className="cfield">
              <span className="cfield__label">{corporate ? 'Event brief' : 'Tell us your vision'}</span>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder={corporate
                  ? 'Company, event type, date or date range, venue if fixed, expected headcount range, invoicing requirements…'
                  : 'Guest count, functions, venue ideas, atmosphere: anything that inspires you…'}
              />
            </label>

            <fieldset className="cservice">
              <legend className="cservice__legend">What do you need? <span className="cservice__hint">(select all that apply)</span></legend>
              <div className="cservice__grid">
                {NEEDS.map((n) => {
                  const on = needs.includes(n.value);
                  return (
                    <label key={n.value} className="cservice__card">
                      <input type="checkbox" name="services" value={n.value} checked={on} onChange={(e) => toggleNeed(n.value, e.target.checked)} />
                      <span className="cservice__name">{n.value}</span>
                      <span className="cservice__desc">{n.desc}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="cform__foot">
              <button
                ref={btn}
                type="submit"
                className={`btn cform__submit${status === 'sending' ? ' is-sending' : ''}${status === 'sent' ? ' is-sent' : ''}`}
                data-variant="primary"
                disabled={status === 'sending'}
                onAnimationEnd={(e) => e.currentTarget.classList.remove('is-error')}
              >
                <span className="btn__copy">
                  <span className="cform__labels">
                    <span className="cform__submit-label">{corporate ? 'Send brief' : 'Request consultation'}</span>
                    <span className="cform__state cform__state--sending" aria-hidden>Sending<i>.</i><i>.</i><i>.</i></span>
                    <span className="cform__state cform__state--sent" aria-hidden>Sent</span>
                  </span>
                </span>
                <span className="btn__reveal" aria-hidden><span className="btn__copy">{corporate ? 'Send brief' : 'Request consultation'}</span></span>
                <span className="btn__arrow" aria-hidden>
                  <span className="cform__icon cform__icon--arrow"><Arrow /></span>
                  <svg className="cform__icon cform__icon--spin" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 3a7 7 0 1 1-7 7" /></svg>
                  <svg className="cform__icon cform__icon--check" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3 3L13 4.5" /></svg>
                </span>
              </button>
              <p className={`cform__status${status === 'sent' ? ' is-success' : ''}${status === 'error' ? ' is-error' : ''}`} role={status === 'error' ? 'alert' : 'status'}>
                {status === 'sent' && 'Shukriya — your consultation request is with our team. Expect a personal reply within one business day.'}
                {status === 'error' && (
                  <>
                    Something went wrong sending your request. Please email <a href="mailto:Booking@barakaevents.com">Booking@barakaevents.com</a>, call{' '}
                    <a href="tel:+923139999039">+92 313 9999039</a> or use <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
                  </>
                )}
                {status === 'sending' && 'Sending your request…'}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
