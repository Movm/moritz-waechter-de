import type {ReactNode} from 'react';
import { Link } from 'react-router-dom';
import { projekte } from '@/data/projekte';
import { Layout, TextMarker, ImageComparison, Picture, RevealSection } from '@/components';
import profileImage from '@/assets/img/IMG_2601-1365x2048.jpg?w=400;800;1200&format=avif;webp&as=picture';
import icebergsImage from '@/assets/img/icebergs-aerial.jpg?w=480;800;1200;1600&format=avif;webp&as=picture';
import comparisonBefore from '@/assets/img/imagine_old.jpg?w=720;1080;1392;2000&format=avif;webp&as=picture';
import comparisonAfter from '@/assets/img/gruenerator_imagine.png?w=720;1080;1392&format=avif;webp&as=picture';
import portraitImage from '@/assets/img/portrait-politics.jpg?w=480;800;1200;1536&format=avif;webp&as=picture';
import styles from './index.module.css';

export default function Home(): ReactNode {
  return (
    <Layout
      title="Moritz Wächter - Politik und Kommunikation"
      description="Hi, ich bin Moritz Wächter">
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className={styles.heroContent}>
            <div className={styles.heroImage}>
              <Picture
                image={profileImage}
                sizes="(min-width: 1024px) 400px, (min-width: 768px) 350px, 100vw"
                priority
                alt="Moritz Wächter"
                className={styles.profileImage}
              />
            </div>
            <div className={styles.heroText}>
              <h1 className={styles.mainHeading}>
                Hi, ich bin<br />
                <span className={styles.headingBrand}>Moritz <TextMarker>Wächter</TextMarker>.</span>
              </h1>
            </div>
          </div>
        </section>

        {/* Section 1: Künstliche Intelligenz */}
        <RevealSection className={`${styles.imageTextSection} ${styles.whiteBackground}`}>
          <div className={styles.imageTextGrid}>
            <div className={styles.textColumn}>
              <h2 className={styles.imageTextHeading}>
                Künstliche Intelligenz.{' '}
                <span className={styles.emphasisText}>Aber <strong><TextMarker>sinnvoll</TextMarker></strong>.</span>
              </h2>
              <p className={styles.imageTextBody}>
                KI kann vieles – aber nicht alles sollte sie auch tun. Ich nutze künstliche Intelligenz dort, wo sie <span className={styles.boldText}>echten Mehrwert</span> schafft: bei der Erstellung von Grafiken, beim Verfassen von Texten oder bei der Automatisierung repetitiver Aufgaben.
              </p>
            </div>
            <div className={styles.imageColumn}>
              <Picture
                image={icebergsImage}
                sizes="(min-width: 1536px) 720px, (min-width: 768px) 50vw, 100vw"
                alt="Aerial view of icebergs"
                className={styles.sectionImage}
              />
            </div>
          </div>
          <div className={styles.bottomAccentBar}></div>
        </RevealSection>

        {/* Section 2: Also, wirklich sinnvoll */}
        <RevealSection className={`${styles.imageTextSection} ${styles.secondary100WithSecondary200Line}`}>
          <div className={styles.verticalStackSection}>
            <div className={styles.verticalStackText}>
              <h2 className={styles.imageTextHeading}>
                Also, <span className={styles.emphasisText}>wirklich <strong>sinnvoll</strong>.</span>
              </h2>
              <p className={styles.imageTextBody}>
                Ich bin der <span className={styles.boldText}>Entwickler des Grünerators</span> – ein KI-Tool, das ich speziell für die Grünen entwickelt habe. Er erstellt grüne Texte, begrünt triste Innenstädte und erstellt Untertitel für Reels. Das Ergebnis: <span className={styles.boldText}>Weniger Zeitaufwand, mehr politische Wirkung.</span>
              </p>
            </div>
            <div className={styles.verticalStackImage}>
              <ImageComparison
                imageBefore={comparisonBefore}
                imageAfter={comparisonAfter}
                sizes="(min-width: 1536px) 1536px, (min-width: 1024px) max(100vw, 1068px), (min-width: 768px) 890px, 712px"
                altBefore="Original"
                altAfter="Optimiert"
              />
            </div>
          </div>
        </RevealSection>

        {/* Section 3: Politik */}
        <RevealSection className={`${styles.imageTextSection} ${styles.whiteBackground}`}>
          <div className={styles.verticalStackSection}>
            <div className={styles.verticalStackText}>
              <h2 className={styles.imageTextHeading}>
                Für eine Politik, die{' '}
                <span className={styles.emphasisText}>alle <strong><TextMarker>mitdenkt</TextMarker></strong>.</span>
              </h2>
              <p className={styles.imageTextBody}>
                Gute Politik vergisst niemanden. Ob <span className={styles.boldText}>Klimaschutz, soziale Gerechtigkeit oder Familienpolitik</span> – ich setze mich dafür ein, dass alle gehört werden und alle profitieren. Denn eine Gesellschaft ist nur stark, wenn es alle sind.
              </p>
            </div>
            <div className={styles.verticalStackImage}>
              <Picture
                image={portraitImage}
                sizes="(min-width: 1536px) 1536px, 100vw"
                alt="Portrait of Moritz Wächter"
                className={`${styles.sectionImage} ${styles.sectionImageOriginal}`}
              />
            </div>
          </div>
          <div className={styles.rightAccentBar}></div>
        </RevealSection>

        {/* Section 4: Projekte */}
        <RevealSection className={`${styles.imageTextSection} ${styles.secondary100WithSecondary200Line}`}>
          <div className={`${styles.imageTextGrid} ${styles.imageTextReverse}`}>
            <div className={styles.textColumn}>
              <h2 className={styles.imageTextHeading}>
                Was ich <span className={styles.noBreak}><strong><TextMarker>mache</TextMarker></strong>.</span>
              </h2>
              <p className={styles.imageTextBody}>
                Den <span className={styles.boldText}>Grünerator</span> für grüne Politik, <span className={styles.boldText}>Bundestag Wrapped</span> über das Jahr im Parlament und den <span className={styles.boldText}>Prechterator</span>, einfach zum Spaß. Und noch mehr, alles Open Source.
              </p>
              <Link to="/projekte" className={styles.projectsLink}>Meine Projekte ansehen</Link>
            </div>
            <div className={styles.imageColumn}>
              <Link to="/projekte" className={styles.projectsTile} aria-hidden="true" tabIndex={-1}>
                {projekte.map(({ id, bild }) => (
                  <img key={id} src={bild.src} alt="" width={bild.width} height={bild.height} loading="lazy" />
                ))}
              </Link>
            </div>
          </div>
        </RevealSection>

        {/* Section 5: Tue Gutes */}
        <RevealSection className={`${styles.imageTextSection} ${styles.lastSection}`}>
          <div className={styles.textOnlyContent}>
            <h2 className={styles.multiLineHeading}>
              Tue <strong>Gutes</strong>. Und sprich/schreib/poste/tweete darüber.
            </h2>
            <p className={styles.imageTextBody}>
              Kommunikation ist Politik. Wer Veränderung will, muss darüber reden – <span className={styles.boldText}>laut, klar und für alle verständlich</span>. Deshalb schreibe ich Texte, gestalte Grafiken und teile Ideen. Denn die beste Idee bringt nichts, wenn sie keiner kennt.
            </p>
          </div>
        </RevealSection>

        {/* Contact Section */}
        <RevealSection className={styles.contactSection}>
          <div className={styles.contactContent}>
            <h2 className={styles.contactHeading}>Sag <TextMarker>Hallo</TextMarker>.</h2>

            <div className={styles.alternativeButtons}>
              <a
                href="mailto:info@moritz-waechter.de"
                className={styles.alternativeButton}
                aria-label="E-Mail schreiben"
              >
                <svg className={styles.alternativeIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className={styles.alternativeButtonText}>E-Mail schreiben</span>
              </a>

              <a
                href="https://www.linkedin.com/in/moritz-w%C3%A4chter-6ab033210/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.alternativeButton}
                aria-label="Auf LinkedIn vernetzen"
              >
                <svg className={styles.alternativeIcon} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <span className={styles.alternativeButtonText}>Auf LinkedIn vernetzen</span>
              </a>
            </div>
          </div>
        </RevealSection>

      </div>
    </Layout>
  );
}
