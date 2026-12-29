import React, { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react';
import { useHydrated } from '@/hooks/useHydrated';

export type Theme = 'light' | 'dark';
export type ThemePreference = 'system' | Theme;

const THEME_STORAGE_KEY = 'theme-preference';
const LEGACY_THEME_STORAGE_KEY = 'theme';

const isBrowser = typeof window !== 'undefined';

const getSystemTheme = (): Theme =>
  isBrowser && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const getStoredPreference = (): ThemePreference => {
  const stored = isBrowser ? localStorage.getItem(THEME_STORAGE_KEY) : null;

  if (stored === 'light' || stored === 'dark') {
    return stored;
  }

  return 'system';
};

interface ThemeContextType {
  theme: Theme;
  preference: ThemePreference;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preference, setPreference] = useState<ThemePreference>(getStoredPreference);
  const [systemTheme, setSystemTheme] = useState<Theme>(getSystemTheme);
  const theme = preference === 'system' ? systemTheme : preference;
  const hydrated = useHydrated();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark';

    root.classList.toggle('dark', isDark);
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    // The previous implementation stored the resolved theme even when it came
    // from the operating system. Ignore that legacy value so everyone starts
    // with the new system default once.
    localStorage.removeItem(LEGACY_THEME_STORAGE_KEY);

    if (preference === 'system') {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
    }
  }, [preference]);

  const cycleTheme = () => {
    setPreference(current => {
      if (current === 'system') return 'light';
      if (current === 'light') return 'dark';
      return 'system';
    });
  };

  return (
    <ThemeContext.Provider value={{ theme: hydrated ? theme : 'light', preference: hydrated ? preference : 'system', cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
