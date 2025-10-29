import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'admin' | 'waste-picker' | 'citizen' | null;

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  zone?: string;
  pickerId?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('waste_management_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem('waste_management_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    
    // Mock authentication - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock user data based on role
    const mockUsers = {
      admin: {
        id: 'admin_001',
        name: 'Admin User',
        email: email,
        role: 'admin' as UserRole,
      },
      'waste-picker': {
        id: 'picker_001',
        name: 'Waste Picker',
        email: email,
        role: 'waste-picker' as UserRole,
        zone: 'Zone A',
        pickerId: 'WP001',
      },
      citizen: {
        id: 'citizen_001',
        name: 'Citizen User',
        email: email,
        role: 'citizen' as UserRole,
      }
    };

    // Simple validation (replace with real authentication)
    if (password === 'demo123' && role && mockUsers[role]) {
      const userData = mockUsers[role];
      setUser(userData);
      localStorage.setItem('waste_management_user', JSON.stringify(userData));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('waste_management_user');
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};