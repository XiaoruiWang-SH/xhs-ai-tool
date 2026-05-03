import React, { createContext, useContext, useReducer, useEffect, useMemo } from 'react';
import type { ThemeMode, ThemeColors, ThemeAction } from '../types/themeTypes';
import { getThemeColors, themeReducer, getInitialThemeMode, saveThemeModeToStorage } from '../types/themeTypes';

interface ThemeContextValue {
  mode: ThemeMode;
  colors: ThemeColors;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const ThemeDispatchContext = createContext<React.Dispatch<ThemeAction> | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, dispatch] = useReducer(themeReducer, getInitialThemeMode());
  const colors = useMemo(() => getThemeColors(mode), [mode]);
  const isDark = useMemo(() => {
    if (mode === 'system') {
      return typeof window !== 'undefined' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return mode === 'dark';
  }, [mode]);

  useEffect(() => {
    saveThemeModeToStorage(mode);
    document.documentElement.classList.toggle('dark', isDark);
  }, [mode, isDark]);

  useEffect(() => {
    if (mode !== 'system') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      document.documentElement.classList.toggle('dark', mediaQuery.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [mode]);

  const contextValue = useMemo(
    () => ({
      mode,
      colors,
      isDark,
    }),
    [mode, colors, isDark]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <ThemeDispatchContext.Provider value={dispatch}>
        {children}
      </ThemeDispatchContext.Provider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export function useThemeDispatch() {
  const context = useContext(ThemeDispatchContext);
  if (context === null) {
    throw new Error('useThemeDispatch must be used within a ThemeProvider');
  }
  return context;
}
