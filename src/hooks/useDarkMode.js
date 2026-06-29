import { useEffect, useState, useCallback } from 'react';

const getInitialTheme = () => {
  if (typeof window === 'undefined') return false;
  const stored = window.localStorage.getItem('veltra-theme');
  if (stored) return stored === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

export const useDarkMode = () => {
  const [isDark, setIsDark] = useState(getInitialTheme);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('veltra-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleDarkMode = useCallback(() => setIsDark((prev) => !prev), []);

  return { isDark, toggleDarkMode };
};
