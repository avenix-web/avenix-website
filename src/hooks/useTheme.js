import { useEffect, useState, useCallback } from 'react';

/**
 * Manages the dark/light theme by toggling the `dark` class on <html>.
 * Defaults to dark (matches the premium SaaS aesthetic requested).
 */
export function useTheme() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = useCallback(() => setIsDark((prev) => !prev), []);

  return { isDark, toggleTheme };
}
