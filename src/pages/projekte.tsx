import { useEffect } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { HiExternalLink } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import { Layout, TextMarker } from '@/components';
import { projekte, type Projekt } from '@/data/projekte';
import styles from './projekte.module.css';

const bildKlasse: Record<Projekt['bild']['art'], string> = {
  fenster: styles.window,
  auslaufend: styles.full,
  nahtlos: styles.seamless,
};

const ProjektKachel = ({ projekt }: { projekt: Projekt }): ReactNode => {
  const { id, name, claim, text, details, hinweis, bild, farbe, schrift, website, github } = projekt;
  const farben = { '--farbe': farbe, '--knopf': schrift, '--knopf-text': farbe } as CSSProperties;

  return (
    <article id={id} className={styles.tile} style={farben} aria-labelledby={`${id}-titel`}>
      <div className={bildKlasse[bild.art]}>
        <img src={bild.src} alt={bild.alt} width={bild.width} height={bild.height} />
      </div>
      <div className={styles.body}>
        <h2 id={`${id}-titel`}>{name}</h2>
        <p className={styles.claim}>{claim}</p>
        <details className={styles.more}>
          <summary>Mehr dazu</summary>
          <p>{text}</p>
          <ul>
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </details>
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
          <h1><TextMarker>Projekte</TextMarker></h1>
          <p className={styles.lead}>
            Werkzeuge für politische Arbeit, offene Daten zum Durchklicken und ein bisschen Quatsch. Alles Open Source.
          </p>
        </header>

        <div className={styles.mosaic}>
          {projekte.map((projekt) => (
            <ProjektKachel key={projekt.id} projekt={projekt} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
