import { lazy, Suspense, useEffect, useState, type ComponentType } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Home from './pages/index';
import { Header } from './components/Header';
import { nichtGefunden, seiten, SITE_URL } from './data/seo';

type PageModule = { default: ComponentType };

// Alle Seiten außer der Startseite liegen in eigenen Chunks.
// Neue Seiten brauchen auch einen Eintrag in data/seo.ts.
const pages: Record<string, { source: string; load: () => Promise<PageModule> }> = {
  '/ueber-mich': { source: 'src/pages/ueber-mich.tsx', load: () => import('./pages/ueber-mich') },
  '/projekte': { source: 'src/pages/projekte.tsx', load: () => import('./pages/projekte') },
  '/webinare': { source: 'src/pages/webinare.tsx', load: () => import('./pages/webinare') },
  '/impressum': { source: 'src/pages/impressum.tsx', load: () => import('./pages/impressum') },
  '/privacy': { source: 'src/pages/privacy.tsx', load: () => import('./pages/privacy') },
  '/webinare/ki-basics': {
    source: 'src/pages/webinare/ki-basics.mdx',
    load: () => import('./pages/webinare/ki-basics.mdx'),
  },
  '/webinare/gruenerator-basics': {
    source: 'src/pages/webinare/gruenerator-basics.mdx',
    load: () => import('./pages/webinare/gruenerator-basics.mdx'),
  },
  '/webinare/gruenerator-basics/danke': {
    source: 'src/pages/webinare/gruenerator-basics-danke.tsx',
    load: () => import('./pages/webinare/gruenerator-basics-danke'),
  },
  '/webinare/gruenerator-advanced': {
    source: 'src/pages/webinare/gruenerator-advanced.mdx',
    load: () => import('./pages/webinare/gruenerator-advanced.mdx'),
  },
  '/webinare/gruenerator-advanced/danke': {
    source: 'src/pages/webinare/gruenerator-advanced-danke.tsx',
    load: () => import('./pages/webinare/gruenerator-advanced-danke'),
  },
};

/** Quelldatei je Route, damit scripts/prerender.mjs die passenden Styles findet */
export const pageSources = Object.fromEntries(
  Object.entries(pages).map(([path, { source }]) => [path, source]),
);

const loadedPages: Record<string, ComponentType> = {};
const lazyPages = Object.fromEntries(
  Object.entries(pages).map(([path, { load }]) => [path, lazy(load)]),
);

/** Lädt den Chunk einer Seite vorab, sodass sie ohne Ladeanzeige gerendert werden kann. */
export const loadPage = async (path: string): Promise<void> => {
  const key = path.replace(/\/+$/, '');
  if (pages[key]) {
    loadedPages[key] = (await pages[key].load()).default;
  }
};

const LazyPage = ({ path }: { path: string }) => {
  // Einmal wählen: Ein späterer Wechsel würde die Seite neu aufbauen
  const [Page] = useState<ComponentType>(() => loadedPages[path] ?? lazyPages[path]);
  return <Page />;
};

// Seiten aus der Hauptnavigation, die nach dem Laden im Hintergrund geholt werden
const preloadedPages = ['/ueber-mich', '/projekte', '/webinare'];

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
  </div>
);

// 404 Page component
const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-dark px-4">
      <h1 className="text-6xl font-display font-bold text-primary-600 dark:text-primary-400 mb-4">
        404
      </h1>
      <p className="text-2xl text-gray-700 dark:text-gray-300 mb-8">
        Seite nicht gefunden
      </p>
      <a
        href="/"
        className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-medium transition-colors"
      >
        Zurück zur Startseite
      </a>
    </div>
  );
};

function App() {
  const { pathname } = useLocation();
  const currentPath = pathname.replace(/\/+$/, '') || '/';

  // Beim Seitenwechsel im Browser mitziehen, das HTML bringt die Angaben sonst schon mit
  useEffect(() => {
    const meta = seiten[currentPath] ?? nichtGefunden;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE_URL}${currentPath}`);
  }, [currentPath]);

  useEffect(() => {
    const preload = () => {
      // Fehler sind hier egal: Beim Klick wird erneut geladen
      preloadedPages.forEach((path) => loadPage(path).catch(() => undefined));
    };

    if (document.readyState === 'complete') {
      preload();
      return;
    }

    window.addEventListener('load', preload, { once: true });
    return () => window.removeEventListener('load', preload);
  }, []);

  return (
    <>
      {/* Außerhalb der Seiten, damit die Leiste beim Wechsel stehen bleibt. Die 404-Seite hat keine. */}
      {(currentPath === '/' || pages[currentPath]) && <Header />}
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          {Object.keys(pages).map((path) => (
            <Route key={path} path={path} element={<LazyPage key={path} path={path} />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
