import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';

const navItems = [
  { to: '/ueber-mich', label: 'Über mich' },
  { to: '/projekte', label: 'Projekte' },
  { to: '/webinare', label: 'Webinare' },
];

// Grün markiert nur die aktive Seite, alles andere bleibt neutral
const pillClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full transition-colors duration-200 whitespace-nowrap ${
    isActive
      ? 'bg-primary-100 text-primary-700 dark:bg-primary-800 dark:text-primary-200'
      : 'text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400'
  }`;

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-6 right-6 xl:top-8 xl:right-8 2xl:top-10 2xl:right-10 z-50">
      <nav className="bg-white/85 dark:bg-gray-900/80 backdrop-blur-md border border-white/20 dark:border-gray-700/30 rounded-3xl shadow-lg overflow-hidden">
        {/* Header Top Section */}
        <div className="flex items-center justify-between gap-x-2 md:gap-x-6 xl:gap-x-8 2xl:gap-x-10 pl-1 pr-3 md:px-3 xl:px-4 py-3">
          <div className="flex items-center gap-x-1 xl:gap-x-2">
            {/* Logo / Title - Always visible on desktop, conditional on mobile based on scroll */}
            {/* Desktop: Always show */}
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={(state) =>
                `hidden md:block px-3 py-1 xl:px-4 font-display font-bold text-sm sm:text-base xl:text-lg 2xl:text-xl ${pillClass(state)}`
              }
            >
              Moritz
            </NavLink>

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

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-x-1 xl:gap-x-2">
              {navItems.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={(state) =>
                    `px-3 py-1 xl:px-4 text-sm xl:text-base 2xl:text-lg font-medium ${pillClass(state)}`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </div>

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
