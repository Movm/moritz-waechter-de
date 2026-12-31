import React, { useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useGlassLens } from '../hooks/useGlassLens';
import { useScrollCollapse } from '../hooks/useScrollCollapse';
import { useSlidingPill } from '../hooks/useSlidingPill';

const navItems = [
  { to: '/', label: 'Moritz', isBrand: true },
  { to: '/projekte', label: 'Projekte' },
  { to: '/webinare', label: 'Webinare' },
];

// Mobil teilen sich die Punkte die ganze Breite (höchstens 28rem, je 1rem Rand)
const listStyle = {
  '--item-width': `calc((min(100vw, 28rem) - 2rem) / ${navItems.length})`,
} as React.CSSProperties;

// Mindestens 3:1 zur Leiste, damit die aktive Seite gut erkennbar ist (WCAG 1.4.11)
const pillColor = 'bg-primary-700 dark:bg-primary-200';

// Grün markiert nur die aktive Seite, alles andere bleibt neutral.
// Eingeklappt steht sie allein da und braucht keine Pille.
// Mobil füllt die Pille die Leiste bis zum Rand, ab md bleiben ringsum 6px frei (md:p-1.5 der Leiste).
const linkClass = (isActive: boolean, isCollapsed: boolean, isBrand = false) =>
  [
    'relative flex items-center justify-center rounded-full px-2 md:px-4 xl:px-5 whitespace-nowrap',
    'transition-[color,background-color,height,min-width] duration-300 ease-out motion-reduce:transition-none',
    'focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4',
    isBrand
      ? 'font-display font-bold text-base xl:text-lg 2xl:text-xl'
      : 'font-semibold md:font-medium text-base md:text-sm xl:text-base 2xl:text-lg',
    isCollapsed
      ? 'h-11 min-w-[7.5rem] md:h-7 md:min-w-0 xl:h-8'
      : 'h-14 min-w-[var(--item-width)] md:h-9 md:min-w-0 xl:h-10 2xl:h-11',
    isActive && !isCollapsed
      ? `text-white dark:text-primary-950 focus-visible:outline-white dark:focus-visible:outline-primary-950 ${pillColor}`
      : 'focus-visible:outline-primary-700 dark:focus-visible:outline-primary-200',
    isActive && isCollapsed && 'text-primary-950 dark:text-primary-50',
    !isActive && 'text-gray-900 dark:text-white hover:text-primary-950 dark:hover:text-primary-50',
  ]
    .filter(Boolean)
    .join(' ');

interface CollapsibleProps {
  isHidden: boolean;
  children: React.ReactNode;
}

// Klappt in der Breite ein. Der Link bleibt per Tastatur erreichbar, Fokus klappt die Leiste aus.
const Collapsible: React.FC<CollapsibleProps> = ({ isHidden, children }) => (
  <div
    className={`grid transition-[grid-template-columns,opacity] duration-300 ease-out motion-reduce:transition-none ${
      isHidden ? 'grid-cols-[0fr] opacity-0' : 'grid-cols-[1fr] opacity-100'
    }`}
  >
    {/* 1px Spielraum, sonst schneidet das Runden auf ganze Pixel die Pille an */}
    <div className="-mx-px min-w-0 overflow-hidden px-px">{children}</div>
  </div>
);

/** Mobil schwebt die Leiste unten, ab md oben rechts. Eingeklappt wird immer nach rechts, in Daumennähe. */
export const Header: React.FC = () => {
  const navRef = useRef<HTMLElement>(null);
  const { isCollapsed, expand } = useScrollCollapse(navRef);
  useGlassLens(navRef);
  const { pathname } = useLocation();

  const listRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  useSlidingPill(listRef, pillRef, pathname, isCollapsed);

  // Eingeklappt bleibt nur die aktive Seite stehen, ohne Treffer "Moritz"
  const visibleItem =
    navItems.find(({ to }) => to !== '/' && (pathname === to || pathname.startsWith(`${to}/`)))
      ?.to ?? '/';

  // Der erste Tipp auf die eingeklappte Leiste klappt sie nur aus
  const expandOnClick = (event: React.MouseEvent) => {
    if (isCollapsed) {
      event.preventDefault();
      expand();
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-4 bottom-5 z-50 mx-auto flex max-w-[26rem] justify-end md:inset-x-auto md:bottom-auto md:mx-0 md:max-w-none md:right-6 md:top-6 xl:right-8 xl:top-8 2xl:right-10 2xl:top-10">
      <nav
        ref={navRef}
        aria-label="Hauptnavigation"
        onPointerEnter={(event) => event.pointerType === 'mouse' && expand()}
        onFocus={(event) => event.target.matches(':focus-visible') && expand()}
        className="liquid-glass pointer-events-auto relative overflow-hidden rounded-full md:p-1.5"
      >
        <div ref={listRef} style={listStyle} className="relative flex items-center">
          <span
            ref={pillRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 rounded-full opacity-0 ${pillColor}`}
          />
          {navItems.map(({ to, label, isBrand }) => (
            <Collapsible key={to} isHidden={isCollapsed && visibleItem !== to}>
              <NavLink
                to={to}
                end={to === '/'}
                onClick={expandOnClick}
                className={({ isActive }) => linkClass(isActive, isCollapsed, isBrand)}
              >
                {label}
              </NavLink>
            </Collapsible>
          ))}
        </div>
      </nav>
    </header>
  );
};
