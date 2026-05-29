// UserContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: '',
    emoji: '',
    isOnboarded: false
  });

  // Load user data from localStorage on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem('skillbridge_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Save user data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('skillbridge_user', JSON.stringify(user));
  }, [user]);

  const updateUser = (userData) => {
    setUser(prev => ({ ...prev, ...userData }));
  };

  const completeOnboarding = (name, emoji) => {
    setUser({
      name,
      emoji,
      isOnboarded: true
    });
  };

  return (
    <UserContext.Provider value={{ user, updateUser, completeOnboarding }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};