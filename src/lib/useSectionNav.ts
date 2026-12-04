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
/** Height of the fixed, solid navbar (64px, 76px from lg), so a section lands below it. */
export const navOffset = () => (typeof window !== 'undefined' && window.innerWidth >= 1024 ? 76 : 64);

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
