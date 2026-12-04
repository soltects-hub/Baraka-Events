import { useEffect, useState } from 'react';
import { archMark } from '../lib/dots';
import { DotCanvas } from './Dots';
import { Btn } from './ui';
import { lahoreTime } from '../lib/time';

const WORD = 'BARAKA EVENTS';

export default function Hero() {
  const [time, setTime] = useState(lahoreTime);
  useEffect(() => {
    const t = window.setInterval(() => setTime(lahoreTime()), 30_000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section id="top" className="hero" data-surface="light">
      <DotCanvas
        shape={archMark}
        className="hero__particles"
        style={{ ['--dot-color' as string]: '#ff960b' }}
        options={{ step: (w) => (w < 1100 ? 5 : 5.5), size: 0.56, repel: 110, intro: 'scatter' }}
      />

      <div className="hero__grid grid-page shell">
        <p className="hero__meta" data-enter="" style={{ ['--d' as string]: 0 }}>
          <span className="status">Open for bookings</span>
          <span>Gulberg III, Lahore</span>
          <span>{time ? `${time} in Lahore` : 'Lahore, Pakistan'}</span>
        </p>

        <h1 className="hero__title" data-enter="" style={{ ['--d' as string]: 1 }}>
          Event planners in Lahore.{' '}
          <span className="sheen">Weddings, corporate events and private celebrations, planned and run by one team.</span>
        </h1>

        <div className="hero__offer" data-enter="" style={{ ['--d' as string]: 2 }}>
          <div className="btn-pair">
            <Btn href="#contact" caption="Free · in person or by video">Book a consultation</Btn>
            <Btn href="#portfolio" variant="secondary">See our work</Btn>
          </div>
        </div>
      </div>

      <div className="wordmark" aria-hidden>
        <div className="wordmark__inner shell">
          <p className="wordmark__word">
            {WORD.split('').map((ch, i) => (
              <span key={i} style={{ ['--i' as string]: i }}>{ch === ' ' ? ' ' : ch}</span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
