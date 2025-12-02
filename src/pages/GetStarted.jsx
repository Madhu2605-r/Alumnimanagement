import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiUsers, FiBook, FiBriefcase, FiUserCheck } from 'react-icons/fi';

const features = [
  {
    icon: <FiUsers className="w-8 h-8 text-blue-600" />,
    title: 'Connect with Alumni',
    description: 'Build your professional network by connecting with alumni from your institution.'
  },
  {
    icon: <FiBook className="w-8 h-8 text-blue-600" />,
    title: 'Access Resources',
    description: 'Get access to exclusive resources, job postings, and career advice.'
  },
  {
    icon: <FiBriefcase className="w-8 h-8 text-blue-600" />,
    title: 'Career Opportunities',
    description: 'Discover job opportunities and internships from top companies.'
  },
  {
    icon: <FiUserCheck className="w-8 h-8 text-blue-600" />,
    title: 'Mentorship Program',
    description: 'Get guidance from experienced professionals in your field of interest.'
  }
];

const GetStarted = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Welcome to Our Alumni Network
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Join thousands of alumni who are already building their professional network and advancing their careers.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition-all duration-200 transform hover:-translate-y-1"
            >
              Get Started
              <FiArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-blue-700 bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10 transition-all duration-200"
            >
              Sign In
            </Link>
          </div>
        </motion.div>

        {/* Features Section */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Why Join Our Network?
            </h2>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              Connect, learn, and grow with our powerful alumni platform.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-50 mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="px-8 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between">
            <div className="lg:w-2/3">
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Ready to get started?
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Join our growing community of professionals and unlock new opportunities today.
              </p>
            </div>
            <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
              <div className="inline-flex rounded-md shadow">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition-all duration-200"
                >
                  Create Account
                  <FiArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;