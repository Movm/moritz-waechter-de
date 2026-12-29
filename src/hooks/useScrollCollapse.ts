import { useEffect, useRef, useState, type RefObject } from 'react';

const TOP_ZONE = 80; // Ganz oben ist die Leiste immer ausgeklappt
const THRESHOLD = 12; // Kleine Wackler beim Scrollen ignorieren

const isInUse = (element: HTMLElement | null): boolean =>
  !!element &&
  (element.querySelector(':focus-visible') !== null ||
    // Auf Touchgeräten bleibt :hover nach dem Antippen hängen, daher nur mit Maus
    (window.matchMedia('(hover: hover)').matches && element.matches(':hover')));

/**
 * Klappt beim Runterscrollen ein und beim Hochscrollen wieder aus,
 * aber nicht, solange das Element per Maus oder Tastatur benutzt wird.
 */
export const useScrollCollapse = (ref: RefObject<HTMLElement | null>) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const anchor = useRef(0);

  useEffect(() => {
    // Safari federt über den Seitenrand hinaus, das zählt nicht als Scrollen
    const position = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return Math.max(0, Math.min(window.scrollY, max));
    };
    anchor.current = position();

    const onScroll = () => {
      const y = position();
      const delta = y - anchor.current;

      if (y < TOP_ZONE) {
        anchor.current = y;
        setIsCollapsed(false);
      } else if (Math.abs(delta) >= THRESHOLD) {
        anchor.current = y;
        setIsCollapsed(delta > 0 && !isInUse(ref.current));
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ref]);

  return { isCollapsed, expand: () => setIsCollapsed(false) };
};
