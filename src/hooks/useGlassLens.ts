import { useEffect, type RefObject } from 'react';

const FILTER_ID = 'glass-lens';
const SVG_NS = 'http://www.w3.org/2000/svg';
/** Breite des gewölbten Rands und stärkste Verschiebung, beides in px */
const BEZEL = 16;
const STRENGTH = 26;

/**
 * Verschiebungskarte einer Glaspille: Rot verschiebt waagerecht, Grün senkrecht, 128 heißt keine Verschiebung.
 * Zum Rand hin holt die Linse den Hintergrund immer weiter aus der Mitte, wie eine gewölbte Glaskante.
 */
const createLensMap = (width: number, height: number): string => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) return '';
  const image = context.createImageData(width, height);
  const radius = height / 2;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const px = x + 0.5;
      const dx = px - Math.min(Math.max(px, radius), width - radius);
      const dy = y + 0.5 - radius;
      const distance = Math.hypot(dx, dy) || 1;
      const curve = Math.min(Math.max(1 - (radius - distance) / BEZEL, 0), 1) ** 2;
      const index = (y * width + x) * 4;
      image.data[index] = 128 - (dx / distance) * curve * 127;
      image.data[index + 1] = 128 - (dy / distance) * curve * 127;
      image.data[index + 2] = 128;
      image.data[index + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
};

const createElement = (name: string, attributes: Record<string, string | number>) => {
  const element = document.createElementNS(SVG_NS, name);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
  return element;
};

/**
 * Bricht den Hintergrund am Rand der Leiste wie Apples Liquid Glass.
 * SVG-Filter in `backdrop-filter` stellen nur Chromium-Browser dar. Safari und Firefox behalten das Glas aus dem CSS.
 */
export const useGlassLens = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const element = ref.current;
    // Safari nimmt url() an, zeigt dann aber gar kein Glas. @supports hilft also nicht weiter.
    const isChromium = 'userAgentData' in navigator || /\bChrome\/\d/.test(navigator.userAgent);
    if (!element || !isChromium) return;
    if (window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return;

    const svg = createElement('svg', { width: 0, height: 0, 'aria-hidden': 'true' });
    svg.style.position = 'absolute';
    document.body.append(svg);

    let timer = 0;
    const update = () => {
      const width = Math.round(element.offsetWidth);
      const height = Math.round(element.offsetHeight);
      const area = { x: 0, y: 0, width, height };
      const filter = createElement('filter', {
        id: FILTER_ID,
        filterUnits: 'userSpaceOnUse',
        'color-interpolation-filters': 'sRGB',
        ...area,
      });
      filter.append(
        createElement('feImage', { href: createLensMap(width, height), result: 'map', ...area }),
        createElement('feDisplacementMap', {
          in: 'SourceGraphic',
          in2: 'map',
          scale: STRENGTH * 2,
          xChannelSelector: 'R',
          yChannelSelector: 'G',
        }),
      );
      svg.replaceChildren(filter);
      element.style.backdropFilter = `url(#${FILTER_ID}) blur(3px) saturate(180%)`;
    };

    // Die Karte passt nur zu einer Größe. Beim Ein- und Ausklappen gilt deshalb kurz das Glas aus dem CSS.
    const observer = new ResizeObserver(() => {
      element.style.backdropFilter = '';
      window.clearTimeout(timer);
      timer = window.setTimeout(update, 80);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      element.style.backdropFilter = '';
      svg.remove();
    };
  }, [ref]);
};
