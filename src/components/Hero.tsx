import type {ReactNode} from 'react';
import { Picture, type PictureSource } from './Picture';
import { TextMarker } from './TextMarker';
import styles from './Hero.module.css';

interface HeroProps {
  title: string;
  markedWord?: string;
  subtitle?: string;
  image?: PictureSource;
  imageAlt?: string;
}

export const Hero = ({ title, markedWord, subtitle, image, imageAlt }: HeroProps): ReactNode => {
    const renderTitle = () => {
    if (!markedWord) {
      return title;
    }

    const parts = title.split(markedWord);
    if (parts.length === 1) {
      return title;
    }

    return (
      <>
        {parts[0]}
        <TextMarker>{markedWord}</TextMarker>
        {parts[1]}
      </>
    );
  };

  return (
    <section
      className={`${styles.heroSection} ${!image ? styles.textOnly : ''}`}
    >
      <div className={styles.heroContent}>
        {image && (
          <div className={styles.heroImageColumn}>
            <Picture
              image={image}
              // Querformat, quadratisch beschnitten: Bild ist 1,5x so breit wie der Rahmen
              sizes="(min-width: 1024px) 525px, (min-width: 768px) 450px, 420px"
              priority
              alt={imageAlt || ''}
              className={styles.profileImage}
            />
          </div>
        )}
        <div className={styles.heroText}>
          <h1 className={styles.mainHeading}>
            {renderTitle()}
          </h1>
          {subtitle && (
            <p className={styles.heroSubtext}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
