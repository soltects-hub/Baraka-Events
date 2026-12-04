import { useEffect, useRef, type CSSProperties } from 'react';
import { DotField, drawSeam, type ShapeDraw, type DotFieldOptions } from '../lib/dots';

/** A canvas of dots forming `shape`. Hidden from assistive tech: it is decoration. */
export function DotCanvas({ shape, options, className, style, onReady, fieldRef }: {
  shape: ShapeDraw;
  options?: DotFieldOptions;
  className?: string;
  style?: CSSProperties;
  onReady?: () => void;
  fieldRef?: (f: DotField | null) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let field: DotField | null = null;
    let cancelled = false;
    // text shapes need the face loaded before they are sampled
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (cancelled) return;
      field = new DotField(el, shape, options);
      fieldRef?.(field);
      onReady?.();
    });
    return () => {
      cancelled = true;
      field?.destroy();
      fieldRef?.(null);
    };
    // the shape is fixed for the life of the canvas; morphs go through fieldRef
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <canvas ref={ref} className={className} style={style} aria-hidden data-runtime-only="" />;
}

/** The dotted break from the surface above (`from`, a css colour) into this one. */
export function Seam({ from }: { from: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const paint = () => drawSeam(el, from, window.innerWidth < 768 ? 5 : 6);
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(el);
    return () => ro.disconnect();
  }, [from]);
  return <canvas ref={ref} className="seam" aria-hidden />;
}
