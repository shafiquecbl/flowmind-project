'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api } from './api';

interface User {
  userId: string;
  email: string;
  isOnboardingComplete: boolean;
  profile: any;
  hasApiKeys: { anthropic: boolean; google: boolean; openai: boolean };
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string, userId: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null, loading: true, login: () => {}, logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('fm_token');
    if (!token) { setLoading(false); return; }

    api.get<User>('/auth/me')
      .then(setUser)
      .catch(() => {
        localStorage.removeItem('fm_token');
        localStorage.removeItem('fm_userId');
      })
      .finally(() => setLoading(false));
  }, []);

  const login = (token: string, userId: string) => {
    localStorage.setItem('fm_token', token);
    localStorage.setItem('fm_userId', userId);
  };

  const logout = () => {
    api.post('/auth/logout').catch(() => {});
    localStorage.removeItem('fm_token');
    localStorage.removeItem('fm_userId');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
