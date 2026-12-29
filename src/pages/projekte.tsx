import { useEffect, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useInView } from 'framer-motion';
import { HiExternalLink } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import { Layout, TextMarker } from '@/components';
import { projekte, type Projekt } from '@/data/projekte';
import styles from './projekte.module.css';

const ProjektAbschnitt = ({ projekt }: { projekt: Projekt }): ReactNode => {
  const { id, name, satz, marker, text, details, hinweis, bild, farbe, website, github } = projekt;
  const satzRef = useRef<HTMLParagraphElement>(null);
  const sichtbar = useInView(satzRef, { once: true, amount: 'all' });

  return (
    <article
      id={id}
      className={styles.project}
      style={{ '--farbe': farbe } as CSSProperties}
      aria-labelledby={`${id}-titel`}
    >
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 id={`${id}-titel`}>{name}</h2>
          <p ref={satzRef} className={`${styles.statement} ${sichtbar ? styles.marked : ''}`}>
            {satz.anfang}{' '}
            <strong><TextMarker color={marker}>{satz.markiert}</TextMarker></strong>.
          </p>
        </div>
        <div className={styles.visual}>
          <img
            src={bild.src}
            alt={bild.alt}
            width={bild.width}
            height={bild.height}
            loading="lazy"
          />
        </div>
        <div className={styles.body}>
          <p className={styles.text}>{text}</p>
          <ul className={styles.details}>
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          {hinweis && <p className={styles.note}>{hinweis}</p>}
          <div className={styles.links}>
            {website && (
              <a href={website} target="_blank" rel="noopener noreferrer" className={styles.primaryLink} aria-label={`${name} öffnen`}>
                Öffnen
                <HiExternalLink aria-hidden="true" />
              </a>
            )}
            <a href={github} target="_blank" rel="noopener noreferrer" className={styles.secondaryLink} aria-label={`${name} auf GitHub`}>
              <FaGithub aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

export default function ProjektePage(): ReactNode {
  const { hash } = useLocation();

  // Direktlinks wie /projekte#ggraphic: Der Browser springt vor dem Rendern, daher hier nachholen.
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash]);

  return (
    <Layout
      title="Projekte"
      description="Grünerator, Bundestag Wrapped, ggraphic und Prechterator: Open-Source-Projekte von Moritz Wächter">
      <div className={styles.container}>
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <h1>Meine <TextMarker>Projekte</TextMarker>.</h1>
            <p className={styles.lead}>
              Werkzeuge für politische Arbeit, offene Daten zum Durchklicken und ein bisschen Quatsch. Alles Open Source.
            </p>
          </div>
        </header>

        {projekte.map((projekt) => (
          <ProjektAbschnitt key={projekt.id} projekt={projekt} />
        ))}
      </div>
    </Layout>
  );
}
