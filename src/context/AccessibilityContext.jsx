import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const AccessibilityContext = createContext(null);
const FONT_SCALES = [87.5, 100, 112.5, 125];

function readTheme() {
  try {
    const saved = localStorage.getItem('askfor.theme');
    if (saved === 'claro' || saved === 'escuro') return saved;
  } catch (_) { /* localStorage may be unavailable */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro';
}

export function AccessibilityProvider({ children }) {
  const [theme, setTheme] = useState(readTheme);
  const [colorblind, setColorblind] = useState(() => {
    try { return localStorage.getItem('askfor.colorblind') === 'true'; } catch (_) { return false; }
  });
  const [fontScale, setFontScale] = useState(() => {
    try {
      const saved = Number(localStorage.getItem('askfor.fontScale'));
      return FONT_SCALES.includes(saved) ? saved : 100;
    } catch (_) { return 100; }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-tema', theme);
    try { localStorage.setItem('askfor.theme', theme); } catch (_) { /* no-op */ }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-daltonismo', colorblind ? 'ativo' : 'inativo');
    try { localStorage.setItem('askfor.colorblind', String(colorblind)); } catch (_) { /* no-op */ }
  }, [colorblind]);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale}%`;
    try { localStorage.setItem('askfor.fontScale', String(fontScale)); } catch (_) { /* no-op */ }
  }, [fontScale]);

  const toggleTheme = useCallback(() => setTheme((current) => current === 'escuro' ? 'claro' : 'escuro'), []);
  const toggleColorblind = useCallback(() => setColorblind((current) => !current), []);
  const decreaseFont = useCallback(() => setFontScale(87.5), []);
  const resetFont = useCallback(() => setFontScale(100), []);
  const increaseFont = useCallback(() => setFontScale((current) => current <= 100 ? 112.5 : 125), []);

  const value = useMemo(() => ({
    theme, colorblind, fontScale, toggleTheme, toggleColorblind,
    decreaseFont, resetFont, increaseFont,
  }), [theme, colorblind, fontScale, toggleTheme, toggleColorblind, decreaseFont, resetFont, increaseFont]);

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) throw new Error('useAccessibility deve ser usado dentro de AccessibilityProvider.');
  return context;
}
