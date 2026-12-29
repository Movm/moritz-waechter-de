import type {ReactNode} from 'react';
import { Layout, Hero, RevealSection } from '@/components';
import portraitImage from '@/assets/img/portrait-politics.jpg?w=480;800;1200&format=avif;webp&as=picture';
import styles from './ueber-mich.module.css';

// Texte sind veraltet und vorerst ausgeblendet. Nach dem Aktualisieren auf true setzen.
const TEXTE_ANZEIGEN: boolean = false;

export default function UeberMich(): ReactNode {
  return (
    <Layout>
      <div className={styles.container}>
        {/* Hero Section */}
        <Hero
          title="Über mich"
          markedWord="mich"
          subtitle="Ich bin Moritz. Ich studiere, mache Politik bei den Grünen und bin überzeugt: Veränderung beginnt vor Ort."
          image={portraitImage}
          imageAlt="Moritz Wächter"
        />

        {/* Content Section */}
        {TEXTE_ANZEIGEN && (
          <RevealSection className={styles.contentSection}>
            <div className={styles.contentGrid}>
              <div className={styles.contentText}>
                <h3>Facts</h3>
                <p>
                  Ich bin Student, 1997 geboren und lebe in Alfter im Rhein-Sieg-Kreis.
                  Ich liebe Politik und Kommunikation. Ich bin in Detmold im Kreis Lippe geboren.
                  Das ist so ländlich, dass es weder ICE- noch Autobahnanschluss gibt. Aber dafür die{' '}
                  <a
                    href="https://de.wikipedia.org/wiki/Hermannsdenkmal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.textLink}
                  >
                    höchste Statue
                  </a> Deutschlands.
                </p>

                <h3>Beruf</h3>
                <p>
                  Ich studiere Politikwissenschaften an der Rheinischen Friedrich-Wilhelms-Universität
                  und bin nebenberuflich bei der bpb sowie Martin Metz, MdL. Vorher habe ich drei Jahre
                  lang als Assistent von Alexandra Geese, MdEP in Bonn gearbeitet. Im Rahmen meines
                  Bachelorstudiums der Sozialpolitik an der Hochschule Bonn-Rhein-Sieg forschte ich über
                  die soziale Mobilität von Kindertagesstätten. Ganzer Lebenslauf auf{' '}
                  <a
                    href="https://www.linkedin.com/in/moritz-w%C3%A4chter-6ab033210/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.textLink}
                  >
                    LinkedIn
                  </a>.
                </p>

                <h3>Politik</h3>
                <p>
                  Ich bin Mitglied der Grünen Jugend und Kreisvorsitzender der Grünen im Rhein-Sieg-Kreis.
                  Mein Herz schlägt für Sozial- und Familienpolitik, aber seit ich bei den Grünen bin,
                  kämpfe ich auch für Umwelt- und Klimaschutz.
                </p>

                <h3>Medien</h3>
                <p>
                  In meiner Freizeit mache ich Grafik- und Webdesign, unter anderem diese kleine Seite.
                  Wenn ich mal richtig viel Zeit habe, schreibe ich Texte. Häufiger{' '}
                  <a
                    href="https://x.com/MoritzWaech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.textLink}
                  >
                    hier
                  </a> in Kurzfassung.
                </p>
              </div>
            </div>
          </RevealSection>
        )}
      </div>
    </Layout>
  );
}
