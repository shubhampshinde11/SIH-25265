
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USERS: { [key in Role]: User } = {
  Farmer: { id: 'farmer-01', name: 'Ram Singh', email: 'ram@test.com', role: 'Farmer', location: 'Uttarakhand' },
  SHG: { id: 'shg-01', name: 'Annapurna SHG', email: 'shg@test.com', role: 'SHG', location: 'Andhra Pradesh' },
  FPO: { id: 'fpo-01', name: 'Sahyadri FPO', email: 'fpo@test.com', role: 'FPO', location: 'Maharashtra' },
  Processor: { id: 'proc-01', name: 'Healthy Bites', email: 'proc@test.com', role: 'Processor', location: 'Karnataka' },
  Startup: { id: 'start-01', name: 'Millet Magic', email: 'start@test.com', role: 'Startup', location: 'Bengaluru' },
  Consumer: { id: 'cons-01', name: 'Anjali P.', email: 'anjali@test.com', role: 'Consumer', location: 'Mumbai' },
  Admin: { id: 'admin-01', name: 'Admin User', email: 'admin@test.com', role: 'Admin', location: 'New Delhi' },
};


export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, role: Role) => {
    // In a real app, this would involve an API call.
    // Here, we'll use a mock user based on the selected role.
    if (MOCK_USERS[role]) {
      setUser({ ...MOCK_USERS[role], email });
    }
  };

  const logout = () => {
    setUser(null);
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
