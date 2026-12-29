import { useLayoutEffect, useRef, type ReactNode } from 'react';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Blendet Abschnitte beim Hereinscrollen ein. Was beim Laden schon sichtbar
 * ist, bleibt sofort sichtbar, damit die Animation den Aufbau nicht verzögert.
 */
export const RevealSection = ({ children, className }: RevealSectionProps): ReactNode => {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || element.getBoundingClientRect().top < window.innerHeight) {
      return;
    }

    element.dataset.reveal = 'hidden';
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Auch einblenden, wenn der Abschnitt per Sprung schon überscrollt wurde
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          element.dataset.reveal = 'visible';
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -100px 0px' },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
};
