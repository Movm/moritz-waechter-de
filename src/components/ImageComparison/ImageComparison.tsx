import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import {
  ReactCompareSlider,
  styleFitContainer,
  useReactCompareSliderRef,
} from 'react-compare-slider';
import { Picture, type PictureSource } from '../Picture';
import styles from './ImageComparison.module.css';

interface ImageComparisonProps {
  imageBefore: PictureSource;
  imageAfter: PictureSource;
  altBefore: string;
  altAfter: string;
  sizes: string;
}

const imageStyle = styleFitContainer();

export const ImageComparison = ({
  imageBefore,
  imageAfter,
  altBefore,
  altAfter,
  sizes,
}: ImageComparisonProps): ReactNode => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useReactCompareSliderRef();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    let frame: number | null = null;
    let lastPosition = 50;

    // Setzt die Position direkt am Slider, ohne React neu zu rendern
    const updatePosition = () => {
      frame = null;
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
      const position = (1 - Math.min(Math.max(progress, 0), 1)) * 100;

      if (Math.abs(lastPosition - position) >= 0.5) {
        lastPosition = position;
        sliderRef.current?.setPosition(position);
      }
    };

    const scheduleUpdate = () => {
      frame ??= requestAnimationFrame(updatePosition);
    };

    const stopListening = () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };

    // Nur mitlaufen, solange der Vergleich sichtbar ist
    const observer = new IntersectionObserver(([entry]) => {
      stopListening();
      if (entry.isIntersecting) {
        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate);
        scheduleUpdate();
      }
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      stopListening();
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, [sliderRef]);

  return (
    <div className={styles.container} ref={containerRef}>
      <ReactCompareSlider
        ref={sliderRef}
        itemOne={<Picture image={imageBefore} alt={altBefore} sizes={sizes} style={imageStyle} />}
        itemTwo={<Picture image={imageAfter} alt={altAfter} sizes={sizes} style={imageStyle} />}
        className={styles.slider}
      />
    </div>
  );
};
