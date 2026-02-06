import { createContext, useContext, ReactNode } from 'react';
import { useAuth } from './AuthContext';

// ⚠️ WARNING: This is for DEMO purposes only!
// In production, admin roles should be stored server-side (database)
// and validated with proper backend authentication.
const ADMIN_EMAIL = 'mona@gmail.com';

interface AdminContextType {
  isAdmin: boolean;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  
  // Demo mode: check if logged in user email matches admin email
  const isAdmin = user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  return (
    <AdminContext.Provider value={{ isAdmin }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
