import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/index';

// Alle Seiten außer der Startseite liegen in eigenen Chunks
const pages = {
  '/ueber-mich': () => import('./pages/ueber-mich'),
  '/projekte': () => import('./pages/projekte'),
  '/webinare': () => import('./pages/webinare'),
  '/impressum': () => import('./pages/impressum'),
  '/privacy': () => import('./pages/privacy'),
  '/webinare/ki-basics': () => import('./pages/webinare/ki-basics.mdx'),
  '/webinare/gruenerator-basics': () => import('./pages/webinare/gruenerator-basics.mdx'),
  '/webinare/gruenerator-basics/danke': () => import('./pages/webinare/gruenerator-basics-danke'),
  '/webinare/gruenerator-advanced': () => import('./pages/webinare/gruenerator-advanced.mdx'),
  '/webinare/gruenerator-advanced/danke': () => import('./pages/webinare/gruenerator-advanced-danke'),
};

const lazyPages = Object.entries(pages).map(([path, load]) => ({ path, Page: lazy(load) }));

// Seiten aus der Hauptnavigation, die nach dem Laden im Hintergrund geholt werden
const preloadedPages = [pages['/ueber-mich'], pages['/projekte'], pages['/webinare']];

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
  useEffect(() => {
    const preload = () => {
      // Fehler sind hier egal: Beim Klick wird erneut geladen
      preloadedPages.forEach((load) => load().catch(() => undefined));
    };

    if (document.readyState === 'complete') {
      preload();
      return;
    }

    window.addEventListener('load', preload, { once: true });
    return () => window.removeEventListener('load', preload);
  }, []);

  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={<Home />} />
        {lazyPages.map(({ path, Page }) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
