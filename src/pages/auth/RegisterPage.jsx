import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiCalendar } from 'react-icons/fi';
import * as yup from 'yup';

// ✅ USER TYPES - Staff changed to Admin
const userTypes = [
  { value: 'student', label: 'Current Student' },
  { value: 'alumni', label: 'Alumni' },
  { value: 'admin', label: 'Admin' }  // ✅ Changed from 'Staff' to 'Admin'
];

// ✅ VALIDATION SCHEMA - Updated
const registerSchema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Please enter a valid email').required('Email is required'),
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Must contain at least one uppercase, one lowercase, and one number'
    )
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Please confirm your password'),
  userType: yup.string().required('Please select a user type'),
  graduationYear: yup.mixed().when('userType', {
    is: (val) => val === 'admin',  // ✅ Changed from 'staff' to 'admin'
    then: () => yup.mixed().notRequired(),
    otherwise: () => yup.number()
      .required('Graduation year is required')
      .min(1950, 'Year must be after 1950')
      .max(new Date().getFullYear() + 6, 'Year cannot be more than 6 years in the future')
  })
});

const RegisterPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: '',
    graduationYear: ''
  });
  const [formErrors, setFormErrors] = useState({});

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 30 }, (_, i) => currentYear - 5 + i);

  // ✅ Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // ✅ Handle user type change - Updated
  const handleUserTypeChange = (e) => {
    const userType = e.target.value;
    setFormData(prev => ({
      ...prev,
      userType,
      graduationYear: userType === 'admin' ? '' : prev.graduationYear  // ✅ Changed from 'staff' to 'admin'
    }));
    
    if (formErrors.userType) {
      setFormErrors(prev => ({
        ...prev,
        userType: ''
      }));
    }
  };

  // ✅ Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const formDataCopy = {
        ...formData,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        password: formData.password,
        confirmPassword: formData.confirmPassword
      };
      
      if (!formDataCopy.password || formDataCopy.password.length === 0) {
        setError('Password is required');
        setIsLoading(false);
        return;
      }
      
      console.log('Registration data:', {
        ...formDataCopy,
        password: '***',
        confirmPassword: '***',
        hasPassword: !!formDataCopy.password,
        passwordLength: formDataCopy.password.length
      });
      
      await registerSchema.validate(formDataCopy, { abortEarly: false });
      
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
      
      if (existingUsers.some(u => u.email && u.email.toLowerCase() === formDataCopy.email.toLowerCase())) {
        setError('An account with this email already exists');
        setIsLoading(false);
        return;
      }
      
      // ✅ Determine user role - Updated
      const userRole = formDataCopy.userType === 'alumni' ? 'alumni' : 
                      formDataCopy.userType === 'admin' ? 'admin' : 'student';  // ✅ Changed from 'staff' to 'admin'
      
      const newUser = {
        id: Date.now().toString(),
        email: formDataCopy.email.toLowerCase(),
        password: formDataCopy.password,
        firstName: formDataCopy.firstName,
        lastName: formDataCopy.lastName,
        name: `${formDataCopy.firstName} ${formDataCopy.lastName}`.trim(),
        role: userRole,
        isAlumni: userRole === 'alumni',
        isAdmin: userRole === 'admin',  // ✅ Changed from 'isStaff' to 'isAdmin'
        isAuthenticated: true,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        ...(userRole !== 'admin' && formDataCopy.graduationYear && {  // ✅ Changed from 'staff' to 'admin'
          graduationYear: formDataCopy.graduationYear 
        })
      };
      
      console.log('Creating new user with role:', userRole, 'Data:', { 
        ...newUser, 
        password: '***',
        passwordLength: newUser.password.length 
      });
      
      if (!newUser.password || typeof newUser.password !== 'string' || newUser.password.length === 0) {
        console.error('CRITICAL: Password not set correctly', {
          hasPassword: !!newUser.password,
          passwordType: typeof newUser.password,
          passwordLength: newUser.password ? newUser.password.length : 0
        });
        setError('Failed to save password. Please try again.');
        setIsLoading(false);
        return;
      }
      
      console.log('Creating user with password length:', newUser.password.length);

      try {
        const userForStorage = {
          id: newUser.id,
          email: newUser.email.toLowerCase(),
          password: newUser.password,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          name: newUser.name,
          role: newUser.role,
          isAlumni: newUser.isAlumni,
          isAdmin: newUser.isAdmin,  // ✅ Changed from 'isStaff' to 'isAdmin'
          isAuthenticated: true,
          createdAt: newUser.createdAt,
          lastLogin: newUser.lastLogin,
          ...(newUser.graduationYear && { graduationYear: newUser.graduationYear })
        };

        try {
          const updatedUsers = [...existingUsers, userForStorage];
          localStorage.setItem('users', JSON.stringify(updatedUsers));
          
          const verifyUsers = JSON.parse(localStorage.getItem('users') || '[]');
          const savedUser = verifyUsers.find(u => u && u.id === userForStorage.id);
          
          if (!savedUser) {
            throw new Error('User not found after save');
          }
          
          const requiredFields = ['id', 'email', 'password', 'role'];
          const missingFields = requiredFields.filter(field => !savedUser[field]);
          
          if (missingFields.length > 0) {
            throw new Error(`Missing required fields after save: ${missingFields.join(', ')}`);
          }
          
          console.log('User registered successfully:', {
            id: savedUser.id,
            email: savedUser.email,
            role: savedUser.role,
            hasPassword: !!savedUser.password
          });
          
        } catch (error) {
          console.error('Error saving user data:', error);
          localStorage.setItem('users', JSON.stringify(existingUsers));
          throw new Error('Failed to save user data. Please try again.');
        }  
        
        console.log('✅ User saved successfully with password');
        
        localStorage.setItem('user', JSON.stringify({
          id: userForStorage.id,
          email: userForStorage.email,
          firstName: userForStorage.firstName,
          lastName: userForStorage.lastName,
          name: userForStorage.name,
          role: userForStorage.role,
          isAuthenticated: true,
          isAlumni: userForStorage.isAlumni,
          isAdmin: userForStorage.isAdmin,  // ✅ Changed from 'isStaff' to 'isAdmin'
          lastLogin: userForStorage.lastLogin
        }));
        
        const session = JSON.parse(localStorage.getItem('user') || '{}');
        if (!session.id || !session.email) {
          throw new Error('Failed to create user session');
        }
        
        console.log('✅ Session saved successfully');
        
        // ✅ Redirect based on role - Updated
        const redirectPath = {
          alumni: '/alumni',
          admin: '/admin',  // ✅ Changed from '/staff' to '/admin'
          student: '/student'
        }[userRole] || '/';
        
        console.log('Redirecting to:', redirectPath);
        window.location.href = redirectPath;
        
      } catch (storageError) {
        console.error('Storage error:', storageError);
        setError(`Failed to save: ${storageError.message}`);
        setIsLoading(false);
        return;
      }
      
    } catch (err) {
      if (err.name === 'ValidationError') {
        const errors = {};
        err.inner.forEach((error) => {
          errors[error.path] = error.message;
        });
        setFormErrors(errors);
      } else {
        setError(err.message || 'Registration failed. Please try again.');
        console.error('Registration error:', err);
      }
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
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
              <h1 className="text-2xl font-bold text-white">Create an Account</h1>
              <p className="text-blue-100 mt-1">Join our community today</p>
            </div>

            <div className="p-8">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg text-sm"
                >
                  {error}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* First Name and Last Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                      First Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiUser className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`block w-full pl-10 pr-3 py-2 border ${
                          formErrors.firstName ? 'border-red-300' : 'border-gray-300'
                        } rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200`}
                        disabled={isLoading}
                      />
                    </div>
                    {formErrors.firstName && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.firstName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiUser className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`block w-full pl-10 pr-3 py-2 border ${
                          formErrors.lastName ? 'border-red-300' : 'border-gray-300'
                        } rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200`}
                        disabled={isLoading}
                      />
                    </div>
                    {formErrors.lastName && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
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
                      className={`block w-full pl-10 pr-3 py-2 border ${
                        formErrors.email ? 'border-red-300' : 'border-gray-300'
                      } rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200`}
                      disabled={isLoading}
                    />
                  </div>
                  {formErrors.email && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiLock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      className={`block w-full pl-10 pr-10 py-2 border ${
                        formErrors.password ? 'border-red-300' : 'border-gray-300'
                      } rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200`}
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={isLoading}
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

                {/* Confirm Password */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiLock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-10 py-2 border ${
                        formErrors.confirmPassword ? 'border-red-300' : 'border-gray-300'
                      } rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200`}
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      disabled={isLoading}
                    >
                      {showConfirmPassword ? (
                        <FiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-500" />
                      ) : (
                        <FiEye className="h-5 w-5 text-gray-400 hover:text-gray-500" />
                      )}
                    </button>
                  </div>
                  {formErrors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.confirmPassword}</p>
                  )}
                </div>

                {/* User Type - UPDATED */}
                <div>
                  <label htmlFor="userType" className="block text-sm font-medium text-gray-700 mb-1">
                    I am a
                  </label>
                  <select
                    id="userType"
                    name="userType"
                    value={formData.userType}
                    onChange={handleUserTypeChange}
                    className={`block w-full px-3 py-2 border ${
                      formErrors.userType ? 'border-red-300' : 'border-gray-300'
                    } rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200`}
                    disabled={isLoading}
                  >
                    <option value="">Select user type</option>
                    {userTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                  {formErrors.userType && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.userType}</p>
                  )}
                </div>

                {/* Graduation Year - Conditional - UPDATED */}
                {formData.userType && formData.userType !== 'admin' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <label htmlFor="graduationYear" className="block text-sm font-medium text-gray-700 mb-1">
                      {formData.userType === 'student' ? 'Expected Graduation Year' : 'Graduation Year'}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiCalendar className="h-5 w-5 text-gray-400" />
                      </div>
                      <select
                        id="graduationYear"
                        name="graduationYear"
                        value={formData.graduationYear}
                        onChange={handleChange}
                        className={`block w-full pl-10 pr-3 py-2 border ${
                          formErrors.graduationYear ? 'border-red-300' : 'border-gray-300'
                        } rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200`}
                        disabled={isLoading}
                      >
                        <option value="">Select year</option>
                        {years.map((year) => (
                          <option key={year} value={year}>
                            {year}
                          </option>
                        ))}
                      </select>
                    </div>
                    {formErrors.graduationYear && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.graduationYear}</p>
                    )}
                  </motion.div>
                )}

                {/* Submit Button */}
                <div className="pt-2">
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
                        Creating Account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </motion.button>
                </div>
              </form>

              {/* Login Link */}
              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Already have an account?</span>
                  </div>
                </div>

                <div className="mt-6">
                  <Link
                    to="/login"
                    className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
                  >
                    Sign in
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

export default RegisterPage;
