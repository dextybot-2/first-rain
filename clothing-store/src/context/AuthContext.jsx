import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const ADMIN_CREDENTIALS = [
  { email: 'akash.dhiren@cmr.edu.in', password: 'dex3005t' },
  { email: 'pcnikhitha944@gmail.com', password: 'pcnikhitha944' }
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('firstRainUser');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('firstRainUser', JSON.stringify(user));
  }, [user]);

  const login = (email, password) => {
    const isValidAdmin = ADMIN_CREDENTIALS.some(
      (cred) => cred.email === email && cred.password === password
    );

    if (isValidAdmin) {
      setUser({ email, isAdmin: true, name: 'Admin' });
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => setUser(null);

  const isAdmin = user?.isAdmin || false;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
