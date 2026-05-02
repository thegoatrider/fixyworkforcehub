import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('fixyUser');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = (email, password) => {
    // try to get users from localStorage (stored by DataContext)
    const storedUsers = JSON.parse(localStorage.getItem('fixyUsers'));
    
    if (storedUsers) {
      const foundUser = storedUsers.find(u => u.email === email && u.password === password && u.status === 'active');
      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('fixyUser', JSON.stringify(foundUser));
        return true;
      }
    } else {
      // Fallback
      if (email === 'admin@fixy.com' && password === 'admin') {
        const u = { id: 1, email, name: 'System Admin', role: 'admin' };
        setUser(u);
        localStorage.setItem('fixyUser', JSON.stringify(u));
        return true;
      } else if (email === 'employee@fixy.com' && password === 'employee') {
        const u = { id: 2, email, name: 'John Doe', role: 'employee', hourly_rate: 20 };
        setUser(u);
        localStorage.setItem('fixyUser', JSON.stringify(u));
        return true;
      }
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fixyUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
