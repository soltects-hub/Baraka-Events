import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Eyebrow, Lines, CloseIcon } from './ui';
import { Seam } from './Dots';
import { useLenis } from '../lib/useLenis';

/**
 * "Moments in motion": short vertical reels from Baraka's own productions.
 *
 * Nothing here downloads video until a visitor asks for it: the cards are
 * plain poster images, and a reel's MP4 is only requested when its card is
 * pressed, inside a full-screen player that keeps the 9:16 frame. Only one
 * reel is ever loaded at a time.
 *
 * The web encodes carry no audio track (music licensing is unconfirmed), and
 * the player is muted as well. To add a reel, drop a 720×1280 H.264 MP4 and a
 * 360/720px WebP poster into /public/media/reels and add a row below.
 */
interface Reel {
  id: string;
  /** the function, shown as the card's label */
  tag: string;
  /** a plain description of what is on screen */
  title: string;
  src: string;
  /** poster base path, without the -360/-720 suffix */
  poster: string;
  seconds: number;
}

const REELS: Reel[] = [
  {
    id: 'walima',
    tag: 'Walima',
    title: 'Crystal chandeliers, white floral arches and a hanging-greenery ceiling',
    src: '/media/reels/walima-event-reel.mp4',
    poster: '/media/reels/walima-event-reel-poster',
    seconds: 22,
  },
  {
    id: 'mehndi',
    tag: 'Mehndi',
    title: 'A pink palace-facade stage, floral chandeliers and candlelit centrepieces',
    src: '/media/reels/mehndi-event-reel.mp4',
    poster: '/media/reels/mehndi-event-reel-poster',
    seconds: 20,
  },
];

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

const PlayIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden>
    <path d="M5 3.2v9.6c0 .5.5.8.9.5l7.2-4.8a.6.6 0 0 0 0-1L5.9 2.7c-.4-.3-.9 0-.9.5z" fill="currentColor" />
  </svg>
);

export default function MomentsInMotion() {
  const [open, setOpen] = useState<Reel | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const section = useRef<HTMLElement>(null);
  const posters = useNearViewport(section);

  const close = useCallback(() => {
    setOpen(null);
    // hand focus back to the card that opened the player
    window.requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  }, []);

  return (
    <section ref={section} id="moments" className="section moments" data-surface="void" data-seam="" aria-labelledby="moments-heading">
      <Seam from="#e2e2e2" />
      <div className="grain" aria-hidden />
      <div className="shell moments__layout">
        <div className="moments__intro">
          <Eyebrow>Event reels</Eyebrow>
          <Lines id="moments-heading" lines={['Moments in motion.', 'The atmosphere, in full.']} />
          <p className="moments__lede" data-reveal="">
            Beyond the photographs: the light, the detail and the feeling of walking into a celebration, from our own
            walima and mehndi productions.
          </p>
          <p className="moments__note" data-reveal="">Reels play muted.</p>
        </div>

        <ul className="moments__reels" aria-label="Event reels">
          {REELS.map((r, i) => (
            <li key={r.id} className="moments__item" data-reveal="" style={{ ['--d' as string]: i }}>
              <button
                type="button"
                className="reel"
                aria-haspopup="dialog"
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setOpen(r);
                }}
              >
                <span className="reel__media">
                  {posters && (
                    <img
                      src={`${r.poster}-360.webp`}
                      srcSet={`${r.poster}-360.webp 360w, ${r.poster}-720.webp 720w`}
                      sizes="(min-width: 1024px) 20rem, (min-width: 768px) 40vw, 68vw"
                      width={360}
                      height={640}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </span>
                <span className="reel__shade" aria-hidden />
                <span className="reel__play" aria-hidden><PlayIcon /></span>
                <span className="reel__meta">
                  {/* the spoken name starts with the action, then reads the card exactly as shown */}
                  <span className="sr-only">Play reel, muted: </span>
                  <span className="reel__tag">{r.tag}</span>
                  <span className="reel__title">{r.title}</span>
                  <span className="reel__time">{fmt(r.seconds)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && <ReelPlayer reel={open} onClose={close} />}
    </section>
  );
}

/**
 * True once `ref` is within a screen of the viewport, measured only after the
 * homepage sections above it (the Selected Work orbit, #portfolio) are on the
 * page. During start-up those sections are still arriving, so the page is
 * briefly short and this one looks "near"; without the wait, both poster
 * images joined the start-up downloads.
 */
function useNearViewport(ref: React.RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    let io: IntersectionObserver | undefined;
    let mo: MutationObserver | undefined;
    const watch = () => {
      const el = ref.current;
      if (!el || io) return;
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            setNear(true);
            io?.disconnect();
          }
        },
        { rootMargin: '100% 0px' }
      );
      io.observe(el);
    };
    const aboveIsIn = () => !!document.getElementById('portfolio');
    if (aboveIsIn()) watch();
    else {
      mo = new MutationObserver(() => {
        if (!aboveIsIn()) return;
        mo?.disconnect();
        // one frame later, so the arriving sections have been laid out
        requestAnimationFrame(watch);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
    return () => {
      mo?.disconnect();
      io?.disconnect();
    };
  }, [ref]);
  return near;
}

function ReelPlayer({ reel, onClose }: { reel: Reel; onClose: () => void }) {
  const lenis = useLenis();
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  // hold the page still underneath, and put focus inside the dialog
  useEffect(() => {
    lenis?.stop();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = 'hidden';
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = prev;
      lenis?.start();
    };
  }, [lenis]);

  // Everything behind the player is made inert while it is open, so Tab and
  // Shift+Tab move only through the close button and the video's own
  // controls (the same containment a native modal dialog gives).
  useEffect(() => {
    const self = dialog.current;
    const others = Array.from(document.body.children).filter((el) => el !== self && !el.hasAttribute('inert'));
    others.forEach((el) => el.setAttribute('inert', ''));
    return () => others.forEach((el) => el.removeAttribute('inert'));
  }, []);

  // Escape closes. Capture phase: the browser's own video controls swallow
  // Escape once they hold focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  // start playback once the visitor has asked for it (muted, inline on phones)
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    const p = v.play();
    if (p) p.catch(() => undefined); // the controls stay available if the browser declines
  }, [reel, attempt]);

  const retry = () => {
    setFailed(false);
    setAttempt((n) => n + 1);
  };

  return createPortal(
    <div
      ref={dialog}
      className="reel-player"
      data-surface="void"
      role="dialog"
      aria-modal="true"
      aria-label={`${reel.tag} reel`}
      onClick={onClose}
    >
      <div className="reel-player__frame" onClick={(e) => e.stopPropagation()}>
        {!failed && (
          <video
            key={attempt}
            ref={video}
            src={reel.src}
            poster={`${reel.poster}-720.webp`}
            controls
            muted
            playsInline
            preload="auto"
            controlsList="nodownload"
            onError={() => setFailed(true)}
            aria-label={`${reel.tag} reel: ${reel.title}`}
          />
        )}
        {failed && (
          <div className="reel-player__error" role="alert">
            <img src={`${reel.poster}-720.webp`} alt="" />
            <div>
              <p>This reel could not be loaded just now.</p>
              <button type="button" className="reel-player__retry" onClick={retry}>Try again</button>
            </div>
          </div>
        )}
      </div>
      <p className="reel-player__caption" onClick={(e) => e.stopPropagation()}>
        <span>{reel.tag}</span> {reel.title}
      </p>
      <button ref={closeBtn} type="button" className="reel-player__close" aria-label="Close video" onClick={onClose}>
        <CloseIcon />
      </button>
    </div>,
    document.body
  );
}
