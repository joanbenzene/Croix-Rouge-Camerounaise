import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface ThemeContextType {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    // Récupérer le thème sauvegardé dans localStorage
    const savedTheme = localStorage.getItem('dashboard-theme');
    console.log('🎨 ThemeProvider Init - Saved theme:', savedTheme);
    return (savedTheme === 'dark' ? 'dark' : 'light') as 'light' | 'dark';
  });

  useEffect(() => {
    console.log('🎨 Theme changed to:', theme);
    
    // Sauvegarder le thème dans localStorage
    localStorage.setItem('dashboard-theme', theme);
    
    // Appliquer la classe au document pour le thème sombre
    const root = document.documentElement;
    
    if (theme === 'dark') {
      root.classList.add('dark');
      console.log('✅ Dark class ADDED to HTML');
    } else {
      root.classList.remove('dark');
      console.log('✅ Dark class REMOVED from HTML');
    }
    
    // Vérification
    console.log('📋 Current HTML classes:', root.className);
  }, [theme]);

  const setTheme = (newTheme: 'light' | 'dark') => {
    console.log('🔄 setTheme called with:', newTheme);
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    console.log('🔄 toggleTheme called, switching to:', newTheme);
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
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
