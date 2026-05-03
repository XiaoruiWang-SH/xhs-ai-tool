export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceHover: string;
  border: string;
  text: string;
  textMuted: string;
  textSecondary: string;
  primary: string;
  primaryHover: string;
  primaryLight: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  shadow: string;
  cardBg: string;
  cardBorder: string;
  inputBg: string;
  inputBorder: string;
  overlay: string;
}

export interface ThemeConfig {
  mode: ThemeMode;
  colors: ThemeColors;
}

export const lightColors: ThemeColors = {
  background: '#ffffff',
  surface: '#f9fafb',
  surfaceHover: '#f3f4f6',
  border: '#e5e7eb',
  text: '#1a1a1a',
  textMuted: '#4a4a4a',
  textSecondary: '#6b7280',
  primary: '#ff2442',
  primaryHover: '#e6203a',
  primaryLight: '#ffe8eb',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  shadow: 'rgba(0, 0, 0, 0.1)',
  cardBg: '#ffffff',
  cardBorder: '#e5e7eb',
  inputBg: '#ffffff',
  inputBorder: '#d1d5db',
  overlay: 'rgba(0, 0, 0, 0.6)',
};

export const darkColors: ThemeColors = {
  background: '#0f172a',
  surface: '#1e293b',
  surfaceHover: '#334155',
  border: '#334155',
  text: '#f8fafc',
  textMuted: '#cbd5e1',
  textSecondary: '#94a3b8',
  primary: '#60a5fa',
  primaryHover: '#1d4ed8',
  primaryLight: '#1e3a5f',
  success: '#4ade80',
  warning: '#fbbf24',
  error: '#f87171',
  info: '#38bdf8',
  shadow: 'rgba(0, 0, 0, 0.3)',
  cardBg: '#1e293b',
  cardBorder: '#334155',
  inputBg: '#1e293b',
  inputBorder: '#334155',
  overlay: 'rgba(0, 0, 0, 0.8)',
};

export function getThemeColors(mode: ThemeMode): ThemeColors {
  if (mode === 'system') {
    return typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
      ? darkColors
      : lightColors;
  }
  return mode === 'dark' ? darkColors : lightColors;
}

export type ThemeAction =
  | { type: 'setMode'; mode: ThemeMode }
  | { type: 'toggleMode' };

export function themeReducer(
  state: ThemeMode,
  action: ThemeAction
): ThemeMode {
  switch (action.type) {
    case 'setMode': {
      return action.mode;
    }
    case 'toggleMode': {
      if (state === 'light') return 'dark';
      if (state === 'dark') return 'light';
      return typeof window !== 'undefined' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'light'
        : 'dark';
    }
    default: {
      throw Error('Unknown action: ' + (action as any).type);
    }
  }
}

export function getInitialThemeMode(): ThemeMode {
  try {
    const stored = localStorage.getItem('themeMode');
    if (stored && ['light', 'dark', 'system'].includes(stored)) {
      return stored as ThemeMode;
    }
  } catch (error) {
    console.error('Failed to parse stored theme mode:', error);
  }
  return 'light';
}

export function saveThemeModeToStorage(mode: ThemeMode): void {
  try {
    localStorage.setItem('themeMode', mode);
  } catch (error) {
    console.error('Failed to save theme mode to localStorage:', error);
  }
}
