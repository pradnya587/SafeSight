'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type UserRole = 'citizen' | 'family' | 'admin';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('safesight_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Mock user database
    const mockUsers: Record<string, { password: string; user: AuthUser }> = {
      'citizen@example.com': {
        password: 'password123',
        user: {
          id: '1',
          email: 'citizen@example.com',
          name: 'John Citizen',
          role: 'citizen',
          avatar: '👤',
        },
      },
      'family@example.com': {
        password: 'password123',
        user: {
          id: '2',
          email: 'family@example.com',
          name: 'Jane Family',
          role: 'family',
          avatar: '👨‍👩‍👧‍👦',
        },
      },
      'admin@example.com': {
        password: 'password123',
        user: {
          id: '3',
          email: 'admin@example.com',
          name: 'Admin User',
          role: 'admin',
          avatar: '🛡️',
        },
      },
    };

    const userRecord = mockUsers[email];
    if (!userRecord || userRecord.password !== password) {
      throw new Error('Invalid email or password');
    }

    setUser(userRecord.user);
    localStorage.setItem('safesight_user', JSON.stringify(userRecord.user));
  };

  const signup = async (email: string, password: string, name: string, role: UserRole) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    const newUser: AuthUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role,
      avatar: role === 'family' ? '👨‍👩‍👧‍👦' : role === 'admin' ? '🛡️' : '👤',
    };

    setUser(newUser);
    localStorage.setItem('safesight_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('safesight_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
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
