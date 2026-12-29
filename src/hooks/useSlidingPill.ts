import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';

// Beim Vorrendern gibt es kein Layout zu messen
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const DURATION = 350;

/**
 * Lässt die Pille beim Seitenwechsel vom alten zum neuen aktiven Link gleiten.
 * Im Ruhezustand ist sie der Hintergrund des Links selbst, `pillRef` ist nur während der Bewegung zu sehen.
 */
export const useSlidingPill = (
  listRef: RefObject<HTMLElement | null>,
  pillRef: RefObject<HTMLElement | null>,
  pathname: string,
  isCollapsed: boolean,
) => {
  const previousLink = useRef<HTMLElement | null>(null);

  useBrowserLayoutEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="page"]') ?? null;
    const previous = previousLink.current;
    previousLink.current = link;

    if (!list || !pill || !link || !previous || link === previous || isCollapsed) return;
    // Mobil ist die Liste ausgeblendet
    if (list.offsetParent === null && list.getClientRects().length === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Bei schnellen Klicks von dort weiter, wo die Pille gerade ist
    const isMoving = pill.getAnimations().length > 0;
    const start = (isMoving ? pill : previous).getBoundingClientRect();
    const end = link.getBoundingClientRect();
    const origin = list.getBoundingClientRect().left;
    const frame = (rect: DOMRect) => ({
      opacity: 1,
      transform: `translateX(${rect.left - origin}px)`,
      width: `${rect.width}px`,
    });

    const running = [pill, previous, link].flatMap((element) => element.getAnimations());
    running.filter((animation) => animation.id === 'pill').forEach((animation) => animation.cancel());

    pill.animate([frame(start), frame(end)], {
      id: 'pill',
      duration: DURATION,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    });
    [previous, link].forEach((element) =>
      element.animate([{ backgroundColor: 'transparent' }, { backgroundColor: 'transparent' }], {
        id: 'pill',
        duration: DURATION,
      }),
    );
    // Nur der Seitenwechsel zählt, nicht das Ein- und Ausklappen
  }, [pathname]);
};
