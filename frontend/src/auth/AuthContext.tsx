import React, { createContext, useState, useEffect, useCallback, type ReactNode } from 'react';

export type UserRole = 'patient' | 'doctor' | 'researcher';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  login: async () => false,
  register: async () => false,
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Restore session from localStorage
    const stored = localStorage.getItem('vitalis_auth_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('vitalis_auth_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (_email: string, _password: string): Promise<boolean> => false, []);

  const register = useCallback(
    async (name: string, email: string, _password: string, role: UserRole): Promise<boolean> => {
      await new Promise((r) => setTimeout(r, 800));
      const newUser: User = {
        id: `u-${role}-${Date.now()}`,
        email,
        name,
        role,
      };
      setUser(newUser);
      localStorage.setItem('vitalis_auth_user', JSON.stringify(newUser));
      return true;
    },
    [],
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('vitalis_auth_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
