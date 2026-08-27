import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { getStoredItem, setStoredItem, STORAGE_KEYS, initLocalStorage } from '../utils/storage';
import { DEMO_USERS } from '../utils/seedData';
import { useToast } from './ToastContext';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { success, error, info } = useToast();

  useEffect(() => {
    // Initialize storage seed data on mount
    initLocalStorage();
    const storedUser = authService.getCurrentUser();
    if (storedUser) {
      setUser(storedUser);
    } else {
      // Default to customer demo user for immediate browsing ease
      const defaultUser = DEMO_USERS.find(u => u.role === 'customer');
      setUser(defaultUser);
      setStoredItem(STORAGE_KEYS.AUTH_USER, defaultUser);
    }
    setLoading(false);
  }, []);

  const login = async (email, password, role) => {
    try {
      const data = await authService.login(email, password, role);
      setUser(data.user);
      success(`Welcome back, ${data.user.name}!`);
      return data.user;
    } catch (err) {
      error(err.message || 'Login failed. Please verify credentials.');
      throw err;
    }
  };

  const register = async (userData) => {
    try {
      const data = await authService.register(userData);
      setUser(data.user);
      success(`Account registered successfully as ${data.user.role}!`);
      return data.user;
    } catch (err) {
      error(err.message || 'Registration failed.');
      throw err;
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    info('You have been logged out.');
  };

  const updateUser = async (updatedFields) => {
    if (!user) return;
    try {
      const updated = await authService.updateProfile(user.id, updatedFields);
      setUser(updated);
      success('Profile updated successfully.');
      return updated;
    } catch (err) {
      error('Failed to update profile.');
      throw err;
    }
  };

  /**
   * Helper to quickly switch roles (Customer / Seller / Admin) for testing
   */
  const switchDemoRole = (role) => {
    const target = DEMO_USERS.find(u => u.role === role);
    if (target) {
      setUser(target);
      setStoredItem(STORAGE_KEYS.AUTH_USER, target);
      setStoredItem(STORAGE_KEYS.AUTH_TOKEN, `mdc_demo_token_${target.id}`);
      success(`Switched active session to ${role.toUpperCase()}: ${target.name}`);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateUser,
        switchDemoRole,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        isSeller: user?.role === 'seller',
        isCustomer: user?.role === 'customer',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
