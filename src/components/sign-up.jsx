import React, { useState } from 'react';
import { useAuth, validateEmail, validatePassword, validateName, Toast} from '../constants/contants.jsx';
import {AlertCircle, TicketCheckIcon } from 'lucide-react';

function Signup({ onAuthSuccess, onBack }) {
const {signup}= useAuth();
// ✅ ADD ALL MISSING STATE VARIABLES
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({ name: '', email: '', password: '' });
  const [toast, setToast] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ HANDLE INPUT CHANGE
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  // ✅ VALIDATE FORM
  const validateForm = () => {
    const newErrors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password)
    };
    
    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== '');
  };

  // ✅ HANDLE FORM SUBMISSION
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      setToast({ type: 'error', message: 'Please fix the errors in the form' });
      return;
    }

    setIsSubmitting(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const result = signup(formData.name, formData.email, formData.password);

    setIsSubmitting(false);

    if (result.success) {
      setToast({ 
        type: 'success', 
        message: 'Account created! Redirecting...' 
      });
      setTimeout(() => onAuthSuccess(result.user), 1500);
    } else {
      setToast({ type: 'error', message: result.error });
    }
  };
// const AuthPage = ({ onAuthSuccess, onBack }) => {
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState({ name: '', email: '', password: '' });
//   const [errors, setErrors] = useState({ name: '', email: '', password: '' });
//   const [toast, setToast] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);
  
//   const { login, signup } = useAuth();

//   // HANDLE INPUT CHANGE
//   const handleChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//     // Clear error for this field when user starts typing
//     setErrors(prev => ({ ...prev, [field]: '' }));
//   };

//   // VALIDATE FORM
//   const validateForm = () => {
//     const newErrors = {
//       email: validateEmail(formData.email),
//       password: validatePassword(formData.password),
//       name: isLogin ? '' : validateName(formData.name)
//     };
    
//     setErrors(newErrors);
//     return !Object.values(newErrors).some(error => error !== '');
//   };

//   // HANDLE FORM SUBMISSION
//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     // Validate form
//     if (!validateForm()) {
//       setToast({ type: 'error', message: 'Please fix the errors in the form' });
//       return;
//     }

//     setIsSubmitting(true);

//     // Simulate API delay
//     await new Promise(resolve => setTimeout(resolve, 800));

//     let result;
//     if (isLogin) {
//       result = login(formData.email, formData.password);
//     } else {
//       result = signup(formData.name, formData.email, formData.password);
//     }

//     setIsSubmitting(false);

//     if (result.success) {
//       setToast({ 
//         type: 'success', 
//         message: isLogin ? 'Login successful! Redirecting...' : 'Account created! Redirecting...' 
//       });
//       setTimeout(() => onAuthSuccess(result.user), 1500);
//     } else {
//       setToast({ type: 'error', message: result.error });
//     }
//   };

//   // SWITCH BETWEEN LOGIN AND SIGNUP
//   const toggleMode = () => {
//     setIsLogin(!isLogin);
//     setFormData({ name: '', email: '', password: '' });
//     setErrors({ name: '', email: '', password: '' });
//     setToast(null);
//   };
//};
    return(
        <>
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-6 py-12">
      {/* Toast Notification */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type}
          onClose={() => setToast(null)} 
        />
      )}

      <div className="max-w-md w-full">
        {/* Auth Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <TicketCheckIcon className="w-10 h-10 text-indigo-600" />
              <span className="text-3xl font-bold text-gray-800">TicketFlow</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Create Account
            </h2>
            <p className="text-gray-600">
                Sign up to get started
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Field (Signup only) */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    errors.name 
                      ? 'border-red-400 focus:border-red-500' 
                      : 'border-gray-300 focus:border-indigo-500'
                  }`}
                  placeholder="John Doe"
                />
                {/* Inline Error Message */}
                {errors.name && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.name}
                  </p>
                )}
              </div>
            

            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                  errors.email 
                    ? 'border-red-400 focus:border-red-500' 
                    : 'border-gray-300 focus:border-indigo-500'
                }`}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                  errors.password 
                    ? 'border-red-400 focus:border-red-500' 
                    : 'border-gray-300 focus:border-indigo-500'
                }`}
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3.5 bg-indigo-600 text-white rounded-lg font-semibold transition-all ${
                isSubmitting 
                  ? 'opacity-70 cursor-not-allowed' 
                  : 'hover:bg-indigo-700 hover:shadow-lg hover:scale-[1.02]'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </span>
              ) : (
                 'Create Account'
              )}
            </button>
          </form>

          {/* Toggle Login/Signup */}
          <p className="mt-6 text-center text-gray-600">
            {"Already have an account? "}
            <button
              onClick={() => onBack('login')}
              className="text-indigo-600 hover:text-indigo-700 font-semibold hover:underline"
            >
              {'Sign In'}
            </button>
          </p>

          {/* Back to Home */}
          <button
            onClick={onBack}
            className="mt-4 w-full py-2 text-gray-600 hover:text-gray-800 transition-colors font-medium"
          >
            ← Back to Home
          </button>

          {/* Demo Credentials (for testing) */}
          {(
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 font-semibold mb-2">Demo Account:</p>
              <p className="text-xs text-blue-700">Email: demo@ticketflow.com</p>
              <p className="text-xs text-blue-700">Password: demo123</p>
            </div>
          )}
        </div>

        {/* Additional Info */}
        <p className="text-center mt-6 text-sm text-gray-600">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>

        </>
    );
}
export default Signup;