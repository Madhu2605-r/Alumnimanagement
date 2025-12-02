import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';
import * as yup from 'yup';

const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter a valid email')
    .required('Email is required'),
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .required('Password is required'),
});

const LoginPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: location.state?.email || '',
    password: '',
  });
  const [formErrors, setFormErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
    // Clear general error when user starts typing
    if (error) {
      setError('');
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setFormErrors({});

    try {
      // Validate form data
      await loginSchema.validate(formData, { abortEarly: false });
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Get users from localStorage with enhanced error handling
      let users = [];
      try {
        const usersData = localStorage.getItem('users');
        
        // If no users data exists, initialize with empty array
        if (!usersData) {
          console.log('No users found in localStorage, initializing empty users array');
          localStorage.setItem('users', JSON.stringify([]));
          users = [];
        } else {
          // Parse existing users data
          const parsedUsers = JSON.parse(usersData);
          
          // Validate that we have a valid array
          if (!Array.isArray(parsedUsers)) {
            console.warn('Users data is not an array, resetting to empty array');
            localStorage.setItem('users', JSON.stringify([]));
            users = [];
          } else {
            // Filter out any invalid user entries
            users = parsedUsers.filter(user => 
              user && 
              typeof user === 'object' &&
              user.email && 
              user.password &&
              user.role
            );
            
            // If we filtered out invalid users, save the cleaned array
            if (users.length !== parsedUsers.length) {
              console.log(`Filtered out ${parsedUsers.length - users.length} invalid user entries`);
              localStorage.setItem('users', JSON.stringify(users));
            }
          }
        }
        
        console.log('Loaded users from localStorage:', users.length, 'valid users found');
      } catch (error) {
        console.error('Error processing users data:', error);
        // Reset to empty users array if there's an error
        localStorage.setItem('users', JSON.stringify([]));
        users = [];
      }

      // Check if any users exist
      if (users.length === 0) {
        setError('No registered users found. Please create an account first.');
        setIsLoading(false);
        return;
      }

      // Find user by email (case insensitive)
      const user = users.find(
        (u) => u && u.email && u.email.toLowerCase() === formData.email.toLowerCase()
      );

      console.log('Found user:', user ? { 
        id: user.id,
        email: user.email,
        hasPassword: !!user.password,
        passwordLength: user.password ? user.password.length : 0,
        role: user.role
      } : 'No user found');

      // Check if user exists
      if (!user) {
        setError('No account found with this email. Please check your email or register.');
        setIsLoading(false);
        return;
      }

      // Verify user data integrity
      if (!user || typeof user !== 'object') {
        console.error('Invalid user data structure:', user);
        setError('Account data is invalid. Please try registering again.');
        setIsLoading(false);
        return;
      }

      // Verify required fields
      const requiredFields = ['id', 'email', 'password', 'role'];
      const missingFields = requiredFields.filter(field => !user[field]);
      
      if (missingFields.length > 0) {
        console.error('User is missing required fields:', missingFields, 'User data:', user);
        setError('Your account is missing required information. Please register again.');
        setIsLoading(false);
        return;
      }

      // Verify password is valid
      if (typeof user.password !== 'string' || user.password.length < 8) {
        console.error('User has invalid password format:', { 
          userId: user.id, 
          email: user.email,
          passwordLength: user.password ? user.password.length : 0,
          passwordType: typeof user.password
        });
        setError('Your account has an invalid password. Please reset your password or register again.');
        setIsLoading(false);
        return;
      }

      // Get passwords for comparison
      const enteredPassword = formData.password;
      const storedPassword = user.password;
      
      // Enhanced logging for debugging
      console.log('Password comparison:', {
        match: enteredPassword === storedPassword,
        enteredLength: enteredPassword.length,
        storedLength: storedPassword.length,
      });
      
      // Compare passwords (exact match)
      if (enteredPassword !== storedPassword) {
        console.error('Password mismatch');
        setError('Incorrect email or password');
        setIsLoading(false);
        return;
      }

      // Determine user role with validation
      let userRole = 'student';
      if (user.role && ['alumni', 'admin', 'student'].includes(user.role)) {
        userRole = user.role;
      } else if (user.isAlumni) {
        userRole = 'alumni';
      } else if (user.isAdmin) {
        userRole = 'admin';
      }
      
      // Prepare user session data with consistent structure
      const userData = {
        id: user.id || Date.now().toString(),
        email: user.email,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        name: user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'User',
        role: userRole,
        isAuthenticated: true,
        isAlumni: userRole === 'alumni',
        isAdmin: userRole === 'admin',
        lastLogin: new Date().toISOString(),
        graduationYear: user.graduationYear || null,
      };
      
      console.log('User role determined:', userRole, 'Full user data:', { ...userData, password: '***' });

      console.log('Login successful, user data:', { ...userData, password: undefined });
      
      // Save user session with error handling
      try {
        localStorage.setItem('user', JSON.stringify(userData));
        
        // Verify the save was successful
        const savedUser = localStorage.getItem('user');
        if (!savedUser) {
          throw new Error('Failed to save session');
        }
      } catch (storageError) {
        console.error('Error saving user session:', storageError);
        setError('Failed to save login session. Please check your browser settings.');
        setIsLoading(false);
        return;
      }
      
      // Determine redirect path based on role with fallbacks
      const rolePath = {
        alumni: '/alumni',
        admin: '/admin',
        student: '/student'
      };
      
      const redirectPath = rolePath[userRole] || '/';
      console.log('Redirecting to:', redirectPath, 'for role:', userRole);
      
      // Use navigate instead of window.location.href for better UX
      navigate(redirectPath, { replace: true });

    } catch (err) {
      if (err.name === 'ValidationError') {
        const errors = {};
        err.inner.forEach((error) => {
          errors[error.path] = error.message;
        });
        setFormErrors(errors);
      } else {
        setError('An unexpected error occurred. Please try again.');
        console.error('Login error:', err);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
              <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
              <p className="text-blue-100 mt-1">Sign in to your account</p>
            </div>

            <div className="p-8">
              {location.state?.registrationSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg text-sm"
                >
                  <p>Registration successful! Please log in with your credentials.</p>
                  {location.state?.email && (
                    <p className="mt-1">Email: {location.state.email}</p>
                  )}
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg text-sm"
                >
                  {error}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiMail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-3 py-3 border ${
                        formErrors.email ? 'border-red-300' : 'border-gray-300'
                      } rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200`}
                      placeholder="you@example.com"
                      disabled={isLoading}
                    />
                  </div>
                  {formErrors.email && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
                  )}
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                      Password
                    </label>
                    <Link
                      to="/forgot-password"
                      className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiLock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-10 py-3 border ${
                        formErrors.password ? 'border-red-300' : 'border-gray-300'
                      } rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200`}
                      placeholder="••••••••"
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      onClick={togglePasswordVisibility}
                      disabled={isLoading}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <FiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-500" />
                      ) : (
                        <FiEye className="h-5 w-5 text-gray-400 hover:text-gray-500" />
                      )}
                    </button>
                  </div>
                  {formErrors.password && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.password}</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                  className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 ${
                    isLoading ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign in
                      <FiArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </motion.button>
              </form>

              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Don't have an account?</span>
                  </div>
                </div>

                <div className="mt-6">
                  <Link
                    to="/register"
                    className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
                  >
                    Create new account
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default LoginPage;
