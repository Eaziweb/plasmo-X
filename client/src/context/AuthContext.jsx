import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api'; 

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Wrap logout in useCallback so it's safe to use inside useEffect
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userRole'); 
    
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    delete api.defaults.headers.common['Authorization'];
  }, []);

  const login = useCallback((newToken, userData) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('userId', userData.id);
    localStorage.setItem('userRole', userData.role);
    
    setToken(newToken);
    setUser(userData);
    setIsAuthenticated(true);
    
    api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        try {
          api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
          const response = await api.get('/auth/profile');
          setUser(response.data.user);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Session expired', error);
          logout(); 
        }
      }
      setLoading(false); // Make sure this runs regardless of try/catch outcome
    };

    checkAuth();
  }, [logout]); // logout is now a safe dependency

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);