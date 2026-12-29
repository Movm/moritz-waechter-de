import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { useScrollCollapse } from '../hooks/useScrollCollapse';

const navItems = [
  { to: '/ueber-mich', label: 'Über mich' },
  { to: '/projekte', label: 'Projekte' },
  { to: '/webinare', label: 'Webinare' },
];

// Grün markiert nur die aktive Seite, alles andere bleibt neutral.
// Eingeklappt steht sie allein da und braucht keine Pille.
const pillClass = ({ isActive }: { isActive: boolean }, isCollapsed = false) =>
  `rounded-full transition-colors duration-200 whitespace-nowrap focus-visible:-outline-offset-2 ${
    isActive
      ? `text-primary-700 dark:text-primary-200 ${
          isCollapsed ? '' : 'bg-primary-100 dark:bg-primary-800'
        }`
      : 'text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400'
  }`;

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
        } bg-white/85 dark:bg-gray-900/80 backdrop-blur-md border border-white/20 dark:border-gray-700/30 rounded-3xl shadow-lg overflow-hidden`}
      >
        {/* Header Top Section */}
        <div
          className={`flex items-center justify-between gap-x-2 pl-1 pr-3 py-3 transition-[padding] duration-300 ease-out motion-reduce:transition-none ${
            isCollapsed ? 'md:px-1 md:py-1.5' : 'md:px-3 xl:px-4'
          }`}
        >
          {/* Desktop: Logo und Links */}
          <div className="hidden md:flex items-center">
            <Collapsible isHidden={isCollapsed && visibleItem !== '/'}>
              <NavLink
                to="/"
                end
                onClick={expandOnClick}
                className={(state) =>
                  `block mx-0.5 xl:mx-1 px-3 py-1 xl:px-4 font-display font-bold text-base xl:text-lg 2xl:text-xl ${pillClass(state, isCollapsed)}`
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
                    `block mx-0.5 xl:mx-1 px-3 py-1 xl:px-4 text-sm xl:text-base 2xl:text-lg font-medium ${pillClass(state, isCollapsed)}`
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
              className="md:hidden pl-6 animate-fade-in-fast font-display font-bold text-base text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 whitespace-nowrap"
            >
              Moritz
            </Link>
          )}

          {/* Mobile Hamburger/Close Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden hover:scale-110 active:scale-95 transition-transform duration-200 ease-in-out p-1"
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
              ? 'grid-rows-[1fr] opacity-100 border-t border-white/20 dark:border-gray-700/30'
              : 'w-0 grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden" style={{ minHeight: 0 }}>
            <div className="px-3 py-4 space-y-2">
              {[{ to: '/', label: 'Home' }, ...navItems].map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={closeMenu}
                  className={(state) =>
                    `block px-4 py-2 text-sm font-medium ${pillClass(state)}`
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
