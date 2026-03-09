import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

const defaultPalette = {
  primary: '#2563eb',
  primaryDark: '#1d4ed8',
  accent: '#3b82f6',
  primaryLight: '#dbeafe'
};

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('firstRainDarkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [palette, setPalette] = useState(() => {
    const saved = localStorage.getItem('firstRainPalette');
    return saved ? JSON.parse(saved) : defaultPalette;
  });

  useEffect(() => {
    localStorage.setItem('firstRainDarkMode', JSON.stringify(isDark));
    document.body.classList.toggle('dark-mode', isDark);
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('firstRainPalette', JSON.stringify(palette));
    document.documentElement.style.setProperty('--primary', palette.primary);
    document.documentElement.style.setProperty('--primary-dark', palette.primaryDark);
    document.documentElement.style.setProperty('--accent', palette.accent);
    document.documentElement.style.setProperty('--primary-light', palette.primaryLight);
  }, [palette]);

  const toggleTheme = () => setIsDark(!isDark);
  const updatePalette = (updates) => setPalette((prev) => ({ ...prev, ...updates }));
  const resetPalette = () => setPalette(defaultPalette);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, palette, updatePalette, resetPalette }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
