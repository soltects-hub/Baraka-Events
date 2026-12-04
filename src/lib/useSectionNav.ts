import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLenis } from './useLenis';
import { revealAllLazyMounts } from './lazyMountRegistry';

/**
 * Navigate to a section anchor (works from any route) or a route path.
 * - '#about' on home  -> smooth-scroll
 * - '#about' elsewhere -> go home, then scroll (Home handles the hash)
 * - '/blog'            -> route navigation
 */
/**
 * Room for the floating header (--header-h: two gutters plus the 3rem pill), so a
 * section lands below it. The gutter is clamp(1.5rem, 1.0628rem + 1.7937vw, 3rem).
 */
export const navOffset = () => {
  if (typeof window === 'undefined') return 96;
  const gutter = Math.min(48, Math.max(24, 17.0048 + 0.017937 * window.innerWidth));
  return Math.round(gutter * 2 + 48) - 16;
};

export function useSectionNav() {
  const lenis = useLenis();
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (href: string) => {
      if (href.startsWith('#')) {
        if (location.pathname === '/') {
          revealAllLazyMounts();
          requestAnimationFrame(() => lenis?.scrollTo(href, { duration: 1.2, offset: -navOffset() }));
        } else {
          navigate('/' + href);
        }
      } else if (href === '/' || href === '#top') {
        if (location.pathname === '/') {
          lenis?.scrollTo(0, { duration: 1.2 });
        } else {
          navigate('/');
        }
      } else {
        navigate(href);
      }
    },
    [lenis, navigate, location.pathname]
  );
}
