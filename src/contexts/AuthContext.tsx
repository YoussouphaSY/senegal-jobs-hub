import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { login, signup, getUserProfile } from '../lib/api';

interface User {
  id: string;
  email?: string;
  name?: string;
  avatar?: string;
  profile?: {
    bio: string;
    skills: string[];
  };
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (email: string, password_not_used: string) => Promise<any>;
  signOut: () => void;
  signUp: (email: string, password_not_used: string) => Promise<any>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const sessionUser = JSON.parse(localStorage.getItem('sessionUser') || 'null');
        if (sessionUser) {
          // Optionally re-validate user session here
          const profile = await getUserProfile(sessionUser.id);
          if(profile){
            setUser(profile as User);
          }
        }
      } catch (error) {
        console.error('Failed to parse session user from localStorage', error);
        localStorage.removeItem('sessionUser');
      }
      setIsLoading(false);
    };

    checkSession();
  }, []);

  const signIn = async (email: string, password) => {
    setIsLoading(true);
    const response = await login(email, password);
    if (response.success) {
      setUser(response.user as User);
      localStorage.setItem('sessionUser', JSON.stringify(response.user));
    }
    setIsLoading(false);
    return response;
  };

  const signUp = async (email: string, password) => {
    setIsLoading(true);
    const response = await signup({ email, password });
    if (response.success) {
      setUser(response.user as User);
      localStorage.setItem('sessionUser', JSON.stringify(response.user));
    }
    setIsLoading(false);
    return response;
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('sessionUser');
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    signIn,
    signOut,
    signUp,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
