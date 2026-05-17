import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('booking_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem('booking_user', JSON.stringify(user));
    else localStorage.removeItem('booking_user');
  }, [user]);

  const login = (email, password) => {
    if (email === 'admin@book.com' && password === 'admin123') {
      setUser({ name: 'System Admin', role: 'admin', email });
      return true;
    } else if (email === 'client@book.com' && password === 'user123') {
      setUser({ name: 'Juan Dela Cruz', role: 'customer', email });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};