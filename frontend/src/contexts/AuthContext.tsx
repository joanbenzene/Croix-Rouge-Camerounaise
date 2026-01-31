import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  userRole: 'admin' | 'editeur' | 'support' | null;
  login: (email: string, password: string, role: 'admin' | 'editeur' | 'support') => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    // Check if user is already logged in (from localStorage)
    return localStorage.getItem('isAuthenticated') === 'true';
  });

  const [userRole, setUserRole] = useState<'admin' | 'editeur' | 'support' | null>(() => {
    const role = localStorage.getItem('userRole');
    return (role as 'admin' | 'editeur' | 'support') || null;
  });

  useEffect(() => {
    // Save auth state to localStorage
    localStorage.setItem('isAuthenticated', String(isAuthenticated));
    if (userRole) {
      localStorage.setItem('userRole', userRole);
    } else {
      localStorage.removeItem('userRole');
    }
  }, [isAuthenticated, userRole]);

  const login = (_email: string, _password: string, role: 'admin' | 'editeur' | 'support') => {
    // Simulation de connexion (à remplacer par une vraie API)
    // Pour le moment, n'importe quel email/password fonctionne
    setIsAuthenticated(true);
    setUserRole(role);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
