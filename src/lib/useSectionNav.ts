import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLenis } from './useLenis';
import { revealAllLazyMounts } from './lazyMountRegistry';
import { glideToSection } from './glide';

/**
 * Navigate to a section anchor (works from any route) or a route path.
 * - '#about' on home  -> smooth-scroll
 * - '#about' elsewhere -> go home, then scroll (Home handles the hash)
 * - '/blog'            -> route navigation
 */
export function useSectionNav() {
  const lenis = useLenis();
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (href: string) => {
      if (href.startsWith('#')) {
        if (location.pathname === '/') {
          revealAllLazyMounts();
          glideToSection(lenis, href);
        } else {
          navigate('/' + href);
        }
      } else if (href === '/' || href === '#top') {
        if (location.pathname === '/') {
          if (lenis) lenis.scrollTo(0, { duration: 1.2, force: true });
          else window.scrollTo(0, 0);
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
