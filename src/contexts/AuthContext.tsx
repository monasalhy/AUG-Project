import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: { email: string; password: string; firstName: string; lastName: string }) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'cleaning_magic_auth';
const USERS_STORAGE_KEY = 'cleaning_magic_users';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for existing session on mount
    const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
    if (storedAuth) {
      try {
        const parsedAuth = JSON.parse(storedAuth);
        setUser(parsedAuth);
      } catch (e) {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
  }, []);

  const getStoredUsers = (): Record<string, { password: string; user: User }> => {
    const stored = localStorage.getItem(USERS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    const users = getStoredUsers();
    const userRecord = users[email.toLowerCase()];
    
    if (userRecord && userRecord.password === password) {
      setUser(userRecord.user);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userRecord.user));
      return true;
    }
    return false;
  };

  const signup = async (userData: { email: string; password: string; firstName: string; lastName: string }): Promise<boolean> => {
    const users = getStoredUsers();
    const emailLower = userData.email.toLowerCase();
    
    if (users[emailLower]) {
      return false; // User already exists
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      email: emailLower,
      firstName: userData.firstName,
      lastName: userData.lastName,
    };

    users[emailLower] = {
      password: userData.password,
      user: newUser,
    };

    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout }}>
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
