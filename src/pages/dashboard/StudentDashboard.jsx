// src/pages/student/dashboard/StudentDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FiCalendar, 
  FiBook, 
  FiUsers, 
  FiBriefcase, 
  FiMessageSquare,
  FiBell,
  FiUser,
  FiLogOut,
  FiX,
  FiCheck,
  FiCheckCircle,
  FiAlertCircle,
  FiInfo,
  FiTrendingUp,
  FiArrowRight,
  FiMessageSquare as FiPosts
} from 'react-icons/fi';
import { motion } from 'framer-motion';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const [quickActions] = useState([
    {
      id: 1,
      title: 'View Profile',
      icon: <FiUser className="w-6 h-6" />,
      color: 'bg-indigo-100 text-indigo-600',
      link: '/student/profile'
    },
    {
      id: 2,
      title: 'Upcoming Events',
      icon: <FiCalendar className="w-6 h-6" />,
      color: 'bg-blue-100 text-blue-600',
      link: '/student/events'
    },
    {
      id: 3,
      title: 'Course Registration',
      icon: <FiBook className="w-6 h-6" />,
      color: 'bg-green-100 text-green-600',
      link: '/student/courses'
    },
    {
      id: 4,
      title: 'Alumni Network',
      icon: <FiUsers className="w-6 h-6" />,
      color: 'bg-purple-100 text-purple-600',
      link: '/student/network'
    },
    {
      id: 5,
      title: 'Job Board',
      icon: <FiBriefcase className="w-6 h-6" />,
      color: 'bg-yellow-100 text-yellow-600',
      link: '/student/jobs'
    },
    {
      id: 6,
      title: 'Posts',
      icon: <FiPosts className="w-6 h-6" />,
      color: 'bg-pink-100 text-pink-600',
      link: '/student/posts'
    }
  ]);

  // ========== INITIALIZE NOTIFICATIONS ==========
  const initializeNotifications = () => {
    const savedNotifications = localStorage.getItem('notifications');
    if (!savedNotifications) {
      const defaultNotifications = [
        {
          id: 1,
          type: 'success',
          title: 'Welcome to Alumni Portal!',
          message: 'Your profile has been successfully created. Complete your profile to attract more connections.',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          isRead: false,
          actionLink: '/student/profile',
          actionText: 'Complete Profile'
        },
        {
          id: 2,
          type: 'info',
          title: 'New Job Posted',
          message: 'Senior React Developer position at Google - Check out the details!',
          timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
          isRead: false,
          actionLink: '/student/jobs',
          actionText: 'View Job'
        },
        {
          id: 3,
          type: 'alert',
          title: 'Event Reminder',
          message: 'Alumni Meet 2024 is happening tomorrow at 10:00 AM. Don\'t miss it!',
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          isRead: false,
          actionLink: '/student/events',
          actionText: 'View Event'
        },
        {
          id: 4,
          type: 'success',
          title: 'Connection Accepted',
          message: 'John Doe accepted your connection request.',
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
          isRead: false,
          actionLink: '/student/network',
          actionText: 'View Profile'
        },
        {
          id: 5,
          type: 'info',
          title: 'Course Registration Open',
          message: 'Course registration for Fall 2024 semester is now open.',
          timestamp: new Date(Date.now() - 5 * 60 * 1000),
          isRead: false,
          actionLink: '/student/courses',
          actionText: 'Register'
        }
      ];
      localStorage.setItem('notifications', JSON.stringify(defaultNotifications));
      return defaultNotifications;
    }
    return JSON.parse(savedNotifications);
  };

  useEffect(() => {
    // Fetch user data
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData || !userData.isAuthenticated) {
      navigate('/login');
      return;
    }
    setUser(userData);

    // Initialize notifications
    const notifs = initializeNotifications();
    setNotifications(notifs);
    
    // Count unread notifications
    const unread = notifs.filter(n => !n.isRead).length;
    setUnreadCount(unread);
  }, [navigate]);

  // ========== MARK NOTIFICATION AS READ ==========
  const handleMarkAsRead = (notificationId) => {
    const updatedNotifications = notifications.map(notif =>
      notif.id === notificationId ? { ...notif, isRead: true } : notif
    );
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
    
    const unread = updatedNotifications.filter(n => !n.isRead).length;
    setUnreadCount(unread);
  };

  // ========== MARK ALL AS READ ==========
  const handleMarkAllAsRead = () => {
    const updatedNotifications = notifications.map(notif => ({
      ...notif,
      isRead: true
    }));
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
    setUnreadCount(0);
  };

  // ========== DELETE NOTIFICATION ==========
  const handleDeleteNotification = (notificationId) => {
    const updatedNotifications = notifications.filter(notif => notif.id !== notificationId);
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
    
    const unread = updatedNotifications.filter(n => !n.isRead).length;
    setUnreadCount(unread);
  };

  // ========== CLEAR ALL NOTIFICATIONS ==========
  const handleClearAllNotifications = () => {
    setNotifications([]);
    localStorage.setItem('notifications', JSON.stringify([]));
    setUnreadCount(0);
    setShowNotifications(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  // ========== FORMAT TIME HELPER ==========
  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  // ========== GET NOTIFICATION ICON ==========
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <FiCheckCircle className="w-5 h-5 text-green-600" />;
      case 'alert':
        return <FiAlertCircle className="w-5 h-5 text-red-600" />;
      case 'info':
        return <FiInfo className="w-5 h-5 text-blue-600" />;
      default:
        return <FiBell className="w-5 h-5 text-gray-600" />;
    }
  };

  // ========== GET NOTIFICATION COLOR ==========
  const getNotificationBgColor = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-l-4 border-green-600';
      case 'alert':
        return 'bg-red-50 border-l-4 border-red-600';
      case 'info':
        return 'bg-blue-50 border-l-4 border-blue-600';
      default:
        return 'bg-gray-50 border-l-4 border-gray-600';
    }
  };

  // ========== NOTIFICATIONS MODAL ==========
  const NotificationsModal = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-xl z-50 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
          <button
            onClick={() => setShowNotifications(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Notifications List */}
        {notifications.length > 0 ? (
          <>
            <div className="max-h-[500px] overflow-y-auto">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`px-4 py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer ${
                    !notif.isRead ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div className="flex-shrink-0 mt-1">
                      {getNotificationIcon(notif.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex-1">
                          <p className={`text-sm font-semibold ${notif.isRead ? 'text-gray-900' : 'text-blue-900'}`}>
                            {notif.title}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                          <p className="text-xs text-gray-500 mt-2">{formatTimeAgo(new Date(notif.timestamp))}</p>
                        </div>
                        
                        {/* Actions */}
                        <div className="flex gap-2 flex-shrink-0">
                          {!notif.isRead && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMarkAsRead(notif.id);
                              }}
                              className="text-blue-600 hover:text-blue-700 p-1"
                              title="Mark as read"
                            >
                              <FiCheck className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteNotification(notif.id);
                            }}
                            className="text-red-600 hover:text-red-700 p-1"
                            title="Delete"
                          >
                            <FiX className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Action Link */}
                      {notif.actionLink && (
                        <Link
                          to={notif.actionLink}
                          onClick={() => setShowNotifications(false)}
                          className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium hover:bg-blue-200 transition-colors"
                        >
                          {notif.actionText} →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 flex gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllAsRead}
                  className="flex-1 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded transition-colors"
                >
                  Mark all as read
                </button>
              )}
              <button
                onClick={handleClearAllNotifications}
                className="flex-1 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded transition-colors"
              >
                Clear all
              </button>
            </div>
          </>
        ) : (
          <div className="px-4 py-12 text-center">
            <FiBell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No notifications yet</p>
          </div>
        )}
      </motion.div>
    );
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
          <div className="flex items-center space-x-6">
            {/* Notifications Button */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors relative"
              >
                <FiBell className="w-6 h-6" />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && <NotificationsModal />}
            </div>

            {/* User Menu */}
            <div className="relative group">
              <button className="flex items-center space-x-2 hover:opacity-75 transition-opacity">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <FiUser className="text-white w-5 h-5" />
                </div>
                <span className="font-medium text-gray-900">{user.name || 'Student'}</span>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-50 hidden group-hover:block">
                <Link
                  to="/student/profile"
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                >
                  <FiUser className="mr-2 w-4 h-4" /> View Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center border-t"
                >
                  <FiLogOut className="mr-2 w-4 h-4" /> Sign out
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg mb-8 overflow-hidden"
        >
          <div className="px-6 py-8 sm:px-8 text-white">
            <h2 className="text-3xl font-bold mb-2">
              Welcome back, {user.name || 'Student'}! 👋
            </h2>
            <p className="text-blue-100">
              You have {unreadCount} new notification{unreadCount !== 1 ? 's' : ''}. {notifications.length} total updates.
            </p>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FiTrendingUp className="w-5 h-5" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {quickActions.map((action, idx) => (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ 
                  y: -5,
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
                className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow duration-200"
              >
                <Link
                  to={action.link}
                  className="block p-6 h-full hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                >
                  <div className={`${action.color} w-12 h-12 rounded-full flex items-center justify-center mb-4`}>
                    {action.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{action.title}</h4>
                  <div className="mt-3 flex items-center text-blue-600 group">
                    <span className="text-sm font-medium">Explore</span>
                    <FiArrowRight className="ml-1 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 bg-white shadow rounded-lg overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <FiCalendar className="w-5 h-5" />
                Upcoming Events
              </h3>
            </div>
            <div className="px-6 py-6">
              <div className="space-y-4">
                <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                  <div className="flex-shrink-0 bg-blue-500 rounded-lg p-3">
                    <FiCalendar className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900">Alumni Meet 2024</h4>
                    <p className="text-sm text-gray-600 mt-1">November 15, 2024 • 10:00 AM</p>
                    <p className="text-sm text-gray-500 mt-2">Network with senior alumni and explore career opportunities.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 bg-green-500 rounded-lg p-3">
                    <FiBook className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900">Course Registration Opens</h4>
                    <p className="text-sm text-gray-600 mt-1">December 1, 2024 • Registration Portal</p>
                    <p className="text-sm text-gray-500 mt-2">Register for Spring 2025 semester courses.</p>
                  </div>
                </div>
              </div>
              <Link
                to="/student/events"
                className="inline-block mt-4 text-blue-600 hover:text-blue-700 font-medium"
              >
                View all events →
              </Link>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white shadow rounded-lg overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900">Your Stats</h3>
            </div>
            <div className="px-6 py-6 space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-sm font-medium text-gray-700">Profile Completion</p>
                  <p className="text-sm font-bold text-gray-900">85%</p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200">
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-gray-700">Connections</span>
                  <span className="text-lg font-bold text-gray-900">245</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-gray-700">Jobs Applied</span>
                  <span className="text-lg font-bold text-gray-900">12</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-gray-700">Unread Messages</span>
                  <span className="text-lg font-bold text-blue-600">{unreadCount}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recent Announcements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-white shadow rounded-lg overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <FiInfo className="w-5 h-5" />
              Recent Announcements
            </h3>
          </div>
          <div className="px-6 py-6">
            <div className="space-y-3">
              {notifications.slice(0, 3).map((notif) => (
                <div key={notif.id} className={`p-4 rounded-lg ${getNotificationBgColor(notif.type)}`}>
                  <p className="text-sm font-semibold text-gray-900">{notif.title}</p>
                  <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                  <p className="text-xs text-gray-500 mt-2">{formatTimeAgo(new Date(notif.timestamp))}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default StudentDashboard;
