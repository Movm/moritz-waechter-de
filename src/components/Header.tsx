import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { useScrollCollapse } from '../hooks/useScrollCollapse';
import { useSlidingPill } from '../hooks/useSlidingPill';

const navItems = [
  { to: '/ueber-mich', label: 'Über mich' },
  { to: '/projekte', label: 'Projekte' },
  { to: '/webinare', label: 'Webinare' },
];

const pillColor = 'bg-primary-100 dark:bg-primary-800';

// Grün markiert nur die aktive Seite, alles andere bleibt neutral.
// Eingeklappt steht sie allein da und braucht keine Pille.
const pillClass = ({ isActive }: { isActive: boolean }, isCollapsed = false) =>
  `relative flex items-center rounded-full transition-[color,background-color,height] duration-200 motion-reduce:transition-none whitespace-nowrap focus-visible:-outline-offset-2 ${
    isActive
      ? `text-primary-700 dark:text-primary-200 ${
          isCollapsed ? '' : pillColor
        }`
      : 'text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400'
  }`;

// Maße der Leiste: ringsum 6px (5px + 1px Rahmen) um die Pille.
// Mobil 44px Pille + 2 x 6px = 56px, also 28px Radius. Ab md ist die Leiste voll gerundet.
const desktopItemClass = (isCollapsed: boolean) =>
  `px-4 xl:px-5 ${isCollapsed ? 'h-8 xl:h-9' : 'h-9 xl:h-10 2xl:h-11'}`;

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
    <div className="min-w-0 overflow-hidden">{children}</div>
  </div>
);

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const navRef = useRef<HTMLElement>(null);
  const { isCollapsed, expand } = useScrollCollapse(navRef);
  const { pathname } = useLocation();

  const listRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  useSlidingPill(listRef, pillRef, pathname, isCollapsed);

  const toggleMenu = () => {
    expand();
    setIsMenuOpen(!isMenuOpen);
  };

  // Eingeklappt bleibt nur die aktive Seite stehen, ohne Treffer "Moritz"
  const visibleItem =
    navItems.find(({ to }) => pathname === to || pathname.startsWith(`${to}/`))?.to ?? '/';

  useEffect(() => {
    if (isCollapsed) setIsMenuOpen(false);
  }, [isCollapsed]);

  // Auch bei Zurück/Vor im Browser schließen
  useEffect(() => setIsMenuOpen(false), [pathname]);

  // Der erste Tipp auf die eingeklappte Leiste klappt sie nur aus
  const expandOnClick = (event: React.MouseEvent) => {
    if (isCollapsed) {
      event.preventDefault();
      expand();
    }
  };

  return (
    <header className="fixed top-6 right-6 xl:top-8 xl:right-8 2xl:top-10 2xl:right-10 z-50">
      <nav
        ref={navRef}
        onPointerEnter={(event) => event.pointerType === 'mouse' && expand()}
        onFocus={(event) => event.target.matches(':focus-visible') && expand()}
        className={`origin-top-right transition-transform duration-300 ease-out motion-reduce:transition-none md:scale-100 ${
          isCollapsed ? 'scale-[0.8]' : ''
        } bg-white/85 dark:bg-dark/85 backdrop-blur-md border border-white/20 dark:border-white/10 rounded-[28px] md:rounded-full shadow-lg overflow-hidden`}
      >
        {/* Header Top Section */}
        <div
          className={`flex items-center justify-between p-[5px] transition-[padding] duration-300 ease-out motion-reduce:transition-none ${
            isCollapsed ? 'md:p-[3px]' : ''
          }`}
        >
          {/* Desktop: Logo und Links */}
          <div ref={listRef} className="relative hidden md:flex items-center">
            <span
              ref={pillRef}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 rounded-full opacity-0 ${pillColor}`}
            />
            <Collapsible isHidden={isCollapsed && visibleItem !== '/'}>
              <NavLink
                to="/"
                end
                onClick={expandOnClick}
                className={(state) =>
                  `${desktopItemClass(isCollapsed)} font-display font-bold text-base xl:text-lg 2xl:text-xl ${pillClass(state, isCollapsed)}`
                }
              >
                Moritz
              </NavLink>
            </Collapsible>
            {navItems.map(({ to, label }) => (
              <Collapsible key={to} isHidden={isCollapsed && visibleItem !== to}>
                <NavLink
                  to={to}
                  onClick={expandOnClick}
                  className={(state) =>
                    `${desktopItemClass(isCollapsed)} text-sm xl:text-base 2xl:text-lg font-medium ${pillClass(state, isCollapsed)}`
                  }
                >
                  {label}
                </NavLink>
              </Collapsible>
            ))}
          </div>

          {/* Mobile: Show only when menu is open */}
          {isMenuOpen && (
            <Link
              to="/"
              onClick={closeMenu}
              className="md:hidden pl-4 animate-fade-in-fast font-display font-bold text-base text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 whitespace-nowrap"
            >
              Moritz
            </Link>
          )}

          {/* Mobile Hamburger/Close Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex h-11 w-11 items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-200 ease-in-out"
            aria-label={isMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <HiX className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            ) : (
              <HiMenu className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          inert={!isMenuOpen}
          className={`md:hidden grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
            isMenuOpen
              ? 'grid-rows-[1fr] opacity-100'
              : 'w-0 grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden" style={{ minHeight: 0 }}>
            <div className="px-[5px] pb-[5px]">
              {[{ to: '/', label: 'Home' }, ...navItems].map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={closeMenu}
                  className={(state) =>
                    `h-11 px-4 text-sm font-medium ${pillClass(state)}`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
