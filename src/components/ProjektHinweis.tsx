import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { projekte } from '@/data/projekte';
import { TextMarker } from './TextMarker';
import styles from './ProjektHinweis.module.css';

// Entwurf: VITE_V=2 baut die Kacheln, sonst die Liste. Entfällt nach der Auswahl.
const kacheln = import.meta.env.VITE_V === '2';

export const ProjektHinweis = (): ReactNode => (
  <div className={styles.inner}>
    <h2 className={styles.heading}>
      Vier Projekte. <strong>Alle <TextMarker>Open Source</TextMarker>.</strong>
    </h2>
    {!kacheln ? (
      <ul className={styles.list}>
        {projekte.map(({ id, name, claim, marker }) => (
          <li key={id}>
            <Link to={`/projekte#${id}`}>
              <span className={styles.name}><TextMarker color={marker}>{name}</TextMarker></span>
              <span className={styles.claim}>{claim}</span>
            </Link>
          </li>
        ))}
      </ul>
    ) : (
      <ul className={styles.tiles}>
        {projekte.map(({ id, name, claim, farbe, bild }) => (
          <li key={id}>
            <Link to={`/projekte#${id}`}>
              <span className={styles.field} style={{ '--farbe': farbe } as CSSProperties}>
                <img src={bild.src} alt="" width={bild.width} height={bild.height} loading="lazy" />
              </span>
              <span className={styles.tileName}>{name}</span>
              <span className={styles.claim}>{claim}</span>
            </Link>
          </li>
        ))}
      </ul>
    )}
    <Link to="/projekte" className={styles.all}>Alle Projekte ansehen</Link>
  </div>
);
