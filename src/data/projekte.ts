export interface Projekt {
  /** Sprungmarke auf der Seite, z. B. /projekte#ggraphic */
  id: string;
  name: string;
  /** Ein Satz: Was ist das? Steht auch in der Übersicht oben. */
  claim: string;
  text: string;
  details: string[];
  /** Kleingedruckter Hinweis, z. B. zum Entwicklungsstand */
  hinweis?: string;
  bild: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  /** Überschrift wie auf der Startseite: leichter Anfang, markiertes Ende */
  satz: { anfang: string; markiert: string };
  /** Farbe des Textmarkers */
  marker: string;
  /** Farbe der Fläche hinter dem Bild */
  farbe: string;
  website?: string;
  github: string;
}

/**
 * Alle Projekte in der Reihenfolge, in der sie auf /projekte erscheinen.
 * Neues Projekt: Bild nach static/img/projekte/ legen und hier einen Eintrag ergänzen.
 */
export const projekte: Projekt[] = [
  {
    id: 'gruenerator',
    satz: { anfang: 'Weniger Schreibarbeit, mehr', markiert: 'Politik' },
    marker: '#8ac9b0',
    name: 'Grünerator',
    claim: 'KI-Werkzeug für grüne Politik',
    text: 'Der Grünerator nimmt Grünen in Deutschland und Österreich Schreibarbeit ab: Pressemitteilungen, Anträge, Social-Media-Beiträge, Sharepics und Untertitel für Reels. Sein Chat recherchiert in Programmen und Beschlüssen, und an Dokumenten, Tabellen und Präsentationen lässt sich gemeinsam arbeiten.',
    details: [
      'Läuft auf Servern in der EU, mit europäischen KI-Anbietern wie Mistral AI',
      'Hilft bei der Barrierefreiheit, etwa mit Untertiteln und barrierefreien PDFs',
      'Open Source, entwickelt mit der netzbegrünung',
    ],
    bild: {
      src: '/img/projekte/gruenerator.webp',
      alt: 'Startseite des Grünerators: „KI, die die Welt nicht brennen sehen will.“',
      width: 1600,
      height: 1000,
    },
    farbe: '#005538',
    website: 'https://gruenerator.eu/',
    github: 'https://github.com/netzbegruenung/Gruenerator',
  },
  {
    id: 'bundestag-wrapped',
    satz: { anfang: 'Ein Jahr Parlament zum', markiert: 'Durchklicken' },
    marker: '#c9a7f5',
    name: 'Bundestag Wrapped',
    claim: 'Jahresrückblick auf das Parlament',
    text: 'Wer hat am meisten geredet, welche Themen haben die Debatten bestimmt, welche Wörter sind typisch für welche Fraktion? Bundestag Wrapped macht aus den offenen Daten des Bundestags einen Rückblick zum Durchklicken, mit Quiz, Sharepics und Redensuche.',
    details: [
      'Profile von über 700 Redner:innen',
      'Beruht auf der offiziellen DIP-Schnittstelle des Bundestags',
      'Mit MCP-Server, über den KI-Assistenten Parlamentsdaten abfragen können',
    ],
    hinweis: 'Unabhängiges Projekt, kein Angebot des Deutschen Bundestags.',
    bild: {
      src: '/img/projekte/bundestag-wrapped.webp',
      alt: 'Titelbild von Bundestag Wrapped 2026: ein pinker Adler unter einem Plenarsaal aus Punkten',
      width: 1200,
      height: 630,
    },
    farbe: '#ff4f9a',
    website: 'https://bundestag-wrapped.de/',
    github: 'https://github.com/Movm/Bundestag_Wrapped',
  },
  {
    id: 'ggraphic',
    satz: { anfang: 'Der Grafikeditor für die', markiert: 'eigene App' },
    marker: '#ff8fc0',
    name: 'ggraphic',
    claim: 'Design-Editor zum Einbauen',
    text: 'Ein Grafikeditor im Stil von Canva, den Entwickler:innen in die eigene React-App einbauen. Farben, Schriften, Logo und Vorlagen bringt die App selbst mit. Wer nicht programmieren will, betreibt ggraphic Studio als fertige Anwendung auf dem eigenen Server.',
    details: [
      '79 freie Vorlagen zum Loslegen',
      'Export als PNG, SVG, PDF und bearbeitbare PowerPoint-Datei',
      'Gemeinsames Bearbeiten in Echtzeit',
    ],
    hinweis: 'Noch im Alpha-Stadium: Schnittstellen und Dateiformat können sich ändern.',
    bild: {
      src: '/img/projekte/ggraphic.webp',
      alt: 'Der ggraphic-Editor mit einem Plakat: Setzlinge in Händen, darauf „Samstag wird gepflanzt.“',
      width: 1600,
      height: 1067,
    },
    farbe: '#d6146f',
    website: 'https://ggraphic.eu/',
    github: 'https://github.com/Movm/ggraphic',
  },
  {
    id: 'prechterator',
    satz: { anfang: 'Du behauptest,', markiert: 'Precht antwortet' },
    marker: '#f9a873',
    name: 'Prechterator',
    claim: 'Precht antwortet auf alles',
    text: 'Du tippst eine These, und als Erwiderung läuft ein echter O-Ton von Richard David Precht aus dem Podcast „Lanz & Precht“. Leider nie ganz passend.',
    details: [
      'Nur echte Aussagen: Die KI wählt aus, sie erfindet keine Zitate',
      'Jede Antwort mit Folge, Datum und Zeitstempel',
      'Eingaben werden nicht gespeichert',
    ],
    hinweis:
      'Privates Spaßprojekt, nicht verbunden mit Richard David Precht, Markus Lanz, dem ZDF oder den Produzenten.',
    bild: {
      src: '/img/projekte/prechterator.webp',
      alt: 'Startseite des Prechterators: „Was bewegt dich?“ über einem Eingabefeld auf orangem Grund',
      width: 1600,
      height: 1036,
    },
    farbe: '#fcc9a6',
    website: 'https://prechterator.de/',
    github: 'https://github.com/Movm/prechterator',
  },
];
