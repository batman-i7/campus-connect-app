'use client';

import type { User } from '@/lib/types';
import { users } from '@/lib/data';
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  login: (email: string, role: 'student' | 'admin') => void;
  logout: () => void;
  loading: boolean;
  setUserRole: (role: 'student' | 'admin') => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('campus-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user from localStorage', error);
      localStorage.removeItem('campus-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email: string, role: 'student' | 'admin') => {
    setLoading(true);
    const userToLogin = users.find((u) => u.role === role);
    if (userToLogin) {
      const loggedInUser = { ...userToLogin, email };
      localStorage.setItem('campus-user', JSON.stringify(loggedInUser));
      setUser(loggedInUser);
      router.push('/');
    }
    setLoading(false);
  };

  const logout = () => {
    localStorage.removeItem('campus-user');
    setUser(null);
    router.push('/');
  };
  
  const setUserRole = (role: 'student' | 'admin') => {
    if (user) {
      const newUserData = users.find(u => u.role === role);
      if (newUserData) {
        const updatedUser = {...newUserData, email: user.email};
        setUser(updatedUser);
        localStorage.setItem('campus-user', JSON.stringify(updatedUser));
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, setUserRole }}>
      {children}
    </AuthContext.Provider>
  );
}
