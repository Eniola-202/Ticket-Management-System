import React from 'react';
import { useState } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

//============================================
// AUTHENTICATION LOGIC & HOOKS
// ============================================

// Custom hook for managing authentication
const useAuth = () => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  // LOGIN FUNCTION
  const login = (email, password) => {
    // Get all users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Find user with matching credentials
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      // Don't store password in current user session
      const userSession = { id: user.id, name: user.name, email: user.email };
      setCurrentUser(userSession);
      localStorage.setItem('currentUser', JSON.stringify(userSession));
      return { success: true, user: userSession };
    }
    
    return { success: false, error: 'Invalid email or password' };
  };

  // SIGNUP FUNCTION
  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'Email already registered' };
    }
    
    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto-login after signup
    const userSession = { id: newUser.id, name: newUser.name, email: newUser.email };
    setCurrentUser(userSession);
    localStorage.setItem('currentUser', JSON.stringify(userSession));
    
    return { success: true, user: userSession };
  };

  // LOGOUT FUNCTION
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  return { currentUser, login, signup, logout };
};

// ============================================
// FORM VALIDATION FUNCTIONS
// ============================================

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'Email is required';
  if (!emailRegex.test(email)) return 'Please enter a valid email';
  return '';
};

const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return '';
};

const validateName = (name) => {
  if (!name) return 'Name is required';
  if (name.length < 2) return 'Name must be at least 2 characters';
  return '';
};

// ============================================
// TOAST NOTIFICATION COMPONENT
// ============================================

const Toast = ({ message, type, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-6 right-6 z-50 max-w-md animate-slide-in ${
      type === 'error' ? 'bg-red-500' : 'bg-green-500'
    } text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3`}>
      {type === 'error' ? (
        <AlertCircle className="w-5 h-5 shrink-0" />
      ) : (
        <CheckCircle className="w-5 h-5 shrink-0" />
      )}
      <p className="flex-1 font-medium">{message}</p>
      <button onClick={onClose} className="hover:bg-white/20 rounded p-1 transition-colors">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

// ============================================
// AUTHENTICATION PAGE COMPONENT
// ============================================

export { useAuth, validateEmail, validatePassword, validateName, Toast};