
import React, { createContext, useState, useContext, ReactNode } from 'react';
import type { User } from '../types';
import { users } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    // Mock persistent login
    const savedUser = localStorage.getItem('localplay_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email: string) => {
    // Mock login logic, find user by email
    const foundUser = users.find(u => u.email === email) || users[0];
    setUser(foundUser);
    localStorage.setItem('localplay_user', JSON.stringify(foundUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('localplay_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
