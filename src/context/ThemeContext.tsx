import React, { createContext, useContext, useState, useEffect } from 'react';
import { flushSync } from 'react-dom';

type Theme = 'light' | 'dark';

export interface ThemeOrigin {
  x: number;
  y: number;
}

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: (origin?: ThemeOrigin) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

const STORAGE_KEY = 'portfolio-theme';
const TRANSITION_ATTR = 'data-theme-transition';

type ViewTransitionLike = {
  finished: Promise<void>;
  updateCallbackDone: Promise<void>;
  ready: Promise<void>;
  skipTransition: () => void;
};

type ViewTransitionStarter = (callback: () => void | Promise<void>) => ViewTransitionLike;

let transitionInFlight = false;

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const applyTheme = (next: Theme) => {
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage disabled
    }
    document.documentElement.dataset.theme = next;
  };

  const setTheme = (newTheme: Theme) => {
    applyTheme(newTheme);
  };

  const toggleTheme = (origin?: ThemeOrigin) => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startViewTransition = (
      document as unknown as { startViewTransition?: ViewTransitionStarter }
    ).startViewTransition;

    if (!startViewTransition || prefersReducedMotion) {
      applyTheme(next);
      return;
    }

    // A view transition blocks page interaction, so a second toggle cannot
    // reach the button. Ignore keyboard-driven duplicates anyway.
    if (transitionInFlight) return;

    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? 0;

    // Distance from the toggle to the farthest viewport corner. The mask
    // circle is sized from this so it reaches full coverage at the very end
    // of the timeline instead of finishing in the first few milliseconds.
    const cornersX = [0, window.innerWidth];
    const cornersY = [0, window.innerHeight];
    let reach = 0;
    for (const cx of cornersX) {
      for (const cy of cornersY) {
        reach = Math.max(reach, Math.hypot(cx - x, cy - y));
      }
    }
    const size = reach * 3.2;

    root.style.setProperty('--tx-x', `${x}px`);
    root.style.setProperty('--tx-y', `${y}px`);
    root.style.setProperty('--tx-size', `${size}px`);
    root.style.setProperty('--tx-shift', `${size / 2}px`);
    root.setAttribute(TRANSITION_ATTR, next === 'dark' ? 'to-dark' : 'to-light');

    transitionInFlight = true;

    let transition: ViewTransitionLike;
    try {
      transition = startViewTransition.call(document, () => {
        flushSync(() => applyTheme(next));
      });
    } catch {
      transitionInFlight = false;
      root.removeAttribute(TRANSITION_ATTR);
      root.style.removeProperty('--tx-x');
      root.style.removeProperty('--tx-y');
      root.style.removeProperty('--tx-size');
      root.style.removeProperty('--tx-shift');
      applyTheme(next);
      return;
    }

    const cleanup = () => {
      transitionInFlight = false;
      root.removeAttribute(TRANSITION_ATTR);
      root.style.removeProperty('--tx-x');
      root.style.removeProperty('--tx-y');
      root.style.removeProperty('--tx-size');
      root.style.removeProperty('--tx-shift');
    };

    transition.finished.then(cleanup, cleanup);
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
