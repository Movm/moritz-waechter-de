export const SITE_URL = 'https://moritz-waechter.de';

export interface SeitenMeta {
  title: string;
  description: string;
  /** Nicht in Suchmaschinen und Sitemap aufnehmen */
  noindex?: boolean;
}

/**
 * Titel und Beschreibung aller Seiten. `scripts/prerender.mjs` erzeugt daraus
 * das fertige HTML und die Sitemap. Jede Route in `App.tsx` braucht einen Eintrag.
 */
export const seiten: Record<string, SeitenMeta> = {
  '/': {
    title: 'Moritz Wächter – Politik und Kommunikation',
    description:
      'Kreisvorsitzender der Grünen im Rhein-Sieg-Kreis, Entwickler des Grünerators und Webinar-Trainer für KI und politische Kommunikation.',
  },
  '/ueber-mich': {
    title: 'Über mich | Moritz Wächter',
    description:
      'Erfahre mehr über Moritz Wächter – Student der Politikwissenschaft, Grünen-Politiker und Kommunikationsexperte aus dem Rhein-Sieg-Kreis.',
  },
  '/projekte': {
    title: 'Projekte: Grünerator, Bundestag Wrapped & mehr | Moritz Wächter',
    description:
      'Grünerator, Bundestag Wrapped, ggraphic und Prechterator: Open-Source-Projekte von Moritz Wächter.',
  },
  '/webinare': {
    title: 'Webinare zu KI und Grünerator | Moritz Wächter',
    description:
      'Online-Webinare zu Künstlicher Intelligenz und zum Grünerator: KI Basics, Grünerator Basics und Grünerator Advanced, je 90 Minuten.',
  },
  '/webinare/ki-basics': {
    title: 'KI-Basics-Webinar für Ehrenamtliche | Moritz Wächter',
    description:
      'Künstliche Intelligenz für die ehrenamtliche Arbeit: Inhalte des 90-minütigen Webinars und Einladungstext zum Kopieren. Keine Vorkenntnisse nötig.',
  },
  '/webinare/gruenerator-basics': {
    title: 'Grünerator-Webinar für Einsteiger*innen | Moritz Wächter',
    description:
      'Den Grünerator für die kommunalpolitische Arbeit nutzen: Inhalte des 90-minütigen Webinars und Einladungstext zum Kopieren.',
  },
  '/webinare/gruenerator-advanced': {
    title: 'Grünerator-Webinar für Fortgeschrittene | Moritz Wächter',
    description:
      'Notebooks, eigene Agents, Gruppen und Boards im Grünerator: Inhalte des 90-minütigen Webinars und Einladungstext zum Kopieren.',
  },
  '/webinare/gruenerator-basics/danke': {
    title: 'Danke für deine Teilnahme | Moritz Wächter',
    description: 'Die Präsentation zum Grünerator Basics Webinar herunterladen und nochmals ansehen.',
    noindex: true,
  },
  '/webinare/gruenerator-advanced/danke': {
    title: 'Danke für deine Teilnahme | Moritz Wächter',
    description: 'Die Präsentation zum Grünerator Advanced Webinar herunterladen und nochmals ansehen.',
    noindex: true,
  },
  '/impressum': {
    title: 'Impressum | Moritz Wächter',
    description: 'Impressum von Moritz Wächter',
  },
  '/privacy': {
    title: 'Datenschutz | Moritz Wächter',
    description: 'Datenschutzerklärung von Moritz Wächter',
  },
};

export const nichtGefunden: SeitenMeta = {
  title: 'Seite nicht gefunden | Moritz Wächter',
  description: 'Diese Seite gibt es nicht.',
  noindex: true,
};

/** Strukturierte Daten für die Startseite */
export const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Moritz Wächter',
      inLanguage: 'de',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Moritz Wächter',
      jobTitle: 'Kreisvorsitzender Bündnis 90/Die Grünen Rhein-Sieg-Kreis & KI-Entwickler',
      description:
        'Kreisvorsitzender der Grünen im Rhein-Sieg-Kreis, Entwickler des Grünerators und Webinar-Trainer für KI & politische Kommunikation',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/img/portrait-politics.jpg`,
      email: 'info@moritz-waechter.de',
      sameAs: [
        'https://www.linkedin.com/in/moritz-w%C3%A4chter-6ab033210/',
        'https://x.com/MoritzWaech',
        'https://www.instagram.com/moritz_waechter/',
        'https://github.com/Movm',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Rhein-Sieg-Kreis',
        addressRegion: 'Nordrhein-Westfalen',
        addressCountry: 'DE',
      },
      affiliation: { '@type': 'Organization', name: 'Bündnis 90/Die Grünen' },
      knowsAbout: [
        'Künstliche Intelligenz',
        'Kommunalpolitik',
        'Politische Kommunikation',
        'Webinar-Training',
        'Softwareentwicklung',
      ],
    },
  ],
};
