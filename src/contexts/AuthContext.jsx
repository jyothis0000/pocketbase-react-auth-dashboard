import React, { createContext, useContext, useState, useEffect } from 'react';
import { login, register, logout, getCurrentUser, isAuthenticated } from '../lib/pb';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const currentUser = getCurrentUser();
    if (currentUser && isAuthenticated()) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const loginUser = async (email, password) => {
    try {
      const result = await login(email, password);
      if (result.success) {
        setUser(result.data);
      }
      return result;
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const registerUser = async (userData) => {
    try {
      const result = await register(userData);
      if (result.success) {
        setUser(result.data);
      }
      return result;
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logoutUser = async () => {
    try {
      const result = await logout();
      if (result.success) {
        setUser(null);
      }
      return result;
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    login: loginUser,
    register: registerUser,
    logout: logoutUser,
    loading,
    isAuthenticated: () => isAuthenticated()
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 