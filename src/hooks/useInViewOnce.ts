import { useEffect, useState, type RefObject } from 'react';

/** Wird true, sobald das Element einmal vollständig sichtbar war. */
export const useInViewOnce = (ref: RefObject<Element | null>): boolean => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      // Knapp unter 1, weil Browser bei krummen Pixelwerten 1 nicht immer melden
      { threshold: 0.99 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
};
