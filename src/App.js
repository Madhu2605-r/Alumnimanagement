import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';
import GetStarted from './pages/GetStarted';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import StudentDashboard from './pages/dashboard/StudentDashboard';
import AlumniDashboard from './pages/dashboard/AlumniDashboard';
import AdminDashboard from './pages/dashboard/AdminDashboard';  // Corrected path for AdminDashboard
// Student pages
import StudentEventsPage from './pages/student/events/EventsPage';
import StudentCoursesPage from './pages/student/courses/CoursesPage';
import StudentNetworkPage from './pages/student/network/NetworkPage';
import StudentJobsPage from './pages/student/jobs/JobsPage';
import StudentProfilePage from './pages/student/profile/ProfilePage';
import StudentPostsPage from './pages/student/posts/PostsPage';

// Alumni pages
import AlumniEventsPage from './pages/alumni/events/EventsPage';
import AlumniJobsPage from './pages/alumni/jobs/JobsPage';
import MentoringPage from './pages/alumni/mentoring/MentoringPage';
import AlumniNetworkPage from './pages/alumni/network/NetworkPage';
import AlumniProfilePage from './pages/alumni/profile/ProfilePage';
import AlumniOpportunitiesPage from './pages/alumni/opportunities/OpportunitiesPage';
import PostsPage from './pages/alumni/posts/PostsPage';

// Admin pages - ✅ Changed from Staff pages
import Analytics from './pages/admin/Analytics';  // ✅ Changed path
import Announcement from './pages/admin/Announcement';  // ✅ Changed path
import EventApproval from './pages/admin/EventApproval';  // ✅ Changed path
import JobApproval from './pages/admin/JobApproval';  // ✅ Changed path
import Settings from './pages/admin/Settings';  // ✅ Changed path
import UserManagement from './pages/admin/UserManagement';  // ✅ Changed path

// ✅ Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  console.log('\n--- ProtectedRoute Check ---');
  console.log('Required role:', requiredRole);
  
  const userStr = localStorage.getItem('user');
  const location = useLocation();
  
  console.log('Raw user data from localStorage:', userStr);
  
  if (!userStr) {
    console.error('❌ No user data found in localStorage');
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  try {
    const user = JSON.parse(userStr);
    console.log('✅ Parsed user data:', user);
    
    if (!user.isAuthenticated) {
      console.error('❌ User is not authenticated');
      return <Navigate to="/login" replace state={{ from: location }} />;
    }

    console.log('🔑 User role:', user.role);
    console.log('🔒 Required role:', requiredRole);
    
    if (requiredRole && user.role !== requiredRole) {
      console.error(`❌ Access denied: User role "${user.role}" does not match required role "${requiredRole}"`);
      return <Navigate to="/unauthorized" replace />;
    }

    console.log('✅ Access granted!');
    return children;
  } catch (error) {
    console.error('❌ Error parsing user data:', error);
    return <Navigate to="/login" replace state={{ from: location, error: 'Invalid session data' }} />;
  }
};

// ✅ Dashboard Layout Component
const DashboardLayout = ({ children, onLogout }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Alumni Portal</h1>
          <Button 
            variant="contained" 
            color="primary"
            onClick={onLogout}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Logout
          </Button>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
};

// ✅ Main App Component
function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);

  // Check authentication status on component mount and location change
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    const isAuth = user?.isAuthenticated;
    setIsAuthenticated(!!isAuth);

    // Redirect to login if not authenticated and not on public routes
    const publicPaths = ['/', '/login', '/register'];
    if (!isAuth && !publicPaths.includes(location.pathname)) {
      navigate('/login', { state: { from: location }, replace: true });
    }
  }, [navigate, location]);

  // ✅ Handle logout
  const handleLogout = () => {
    const user = JSON.parse(localStorage.getItem('user')) || {};
    localStorage.setItem('user', JSON.stringify({ ...user, isAuthenticated: false }));
    navigate('/login');
  };

  // ✅ Unauthorized page component
  const Unauthorized = () => (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      textAlign: 'center',
      p: 3
    }}>
      <Typography variant="h4" color="error" gutterBottom>
        Unauthorized Access
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        You don't have permission to access this page.
      </Typography>
      <Button 
        variant="contained" 
        color="primary" 
        onClick={() => navigate('/')}
        sx={{ mt: 2 }}
      >
        Back to Home
      </Button>
    </Box>
  );

  return (
    <Routes>
      {/* ✅ Public Routes */}
      <Route path="/" element={<GetStarted />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* ✅ Student Dashboard Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute requiredRole="student">
            <DashboardLayout onLogout={handleLogout}>
              <StudentDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/events"
        element={
          <ProtectedRoute requiredRole="student">
            <DashboardLayout onLogout={handleLogout}>
              <StudentEventsPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/courses"
        element={
          <ProtectedRoute requiredRole="student">
            <DashboardLayout onLogout={handleLogout}>
              <StudentCoursesPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/network"
        element={
          <ProtectedRoute requiredRole="student">
            <DashboardLayout onLogout={handleLogout}>
              <StudentNetworkPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/posts"
        element={
          <ProtectedRoute requiredRole="student">
            <DashboardLayout onLogout={handleLogout}>
              <StudentPostsPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/jobs"
        element={
          <ProtectedRoute requiredRole="student">
            <DashboardLayout onLogout={handleLogout}>
              <StudentJobsPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/profile"
        element={
          <ProtectedRoute requiredRole="student">
            <DashboardLayout onLogout={handleLogout}>
              <StudentProfilePage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* ✅ ADMIN Routes - Changed from Staff */}
      <Route 
        path="/admin"  // ✅ Changed from /staff
        element={
          <ProtectedRoute requiredRole="admin">  {/* ✅ Changed from 'staff' */}
            <DashboardLayout onLogout={handleLogout}>
              <AdminDashboard />  {/* ✅ Changed from StaffDashboard */}
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/dashboard"  // ✅ Changed from /staff/dashboard
        element={
          <ProtectedRoute requiredRole="admin">  {/* ✅ Changed from 'staff' */}
            <DashboardLayout onLogout={handleLogout}>
              <AdminDashboard />  {/* ✅ Changed from StaffDashboard */}
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/analytics"  // ✅ Changed from /staff/analytics
        element={
          <ProtectedRoute requiredRole="admin">  {/* ✅ Changed from 'staff' */}
            <DashboardLayout onLogout={handleLogout}>
              <Analytics />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/announcement"  // ✅ Changed from /staff/announcement
        element={
          <ProtectedRoute requiredRole="admin">  {/* ✅ Changed from 'staff' */}
            <DashboardLayout onLogout={handleLogout}>
              <Announcement />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/event-approval"  // ✅ Changed from /staff/event-approval
        element={
          <ProtectedRoute requiredRole="admin">  {/* ✅ Changed from 'staff' */}
            <DashboardLayout onLogout={handleLogout}>
              <EventApproval />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/job-approval"  // ✅ Changed from /staff/job-approval
        element={
          <ProtectedRoute requiredRole="admin">  {/* ✅ Changed from 'staff' */}
            <DashboardLayout onLogout={handleLogout}>
              <JobApproval />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/settings"  // ✅ Changed from /staff/settings
        element={
          <ProtectedRoute requiredRole="admin">  {/* ✅ Changed from 'staff' */}
            <DashboardLayout onLogout={handleLogout}>
              <Settings />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/user-management"  // ✅ Changed from /staff/user-management
        element={
          <ProtectedRoute requiredRole="admin">  {/* ✅ Changed from 'staff' */}
            <DashboardLayout onLogout={handleLogout}>
              <UserManagement />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />

      {/* ✅ Alumni Routes */}
      <Route path="/alumni">
        <Route
          index
          element={
            <ProtectedRoute requiredRole="alumni">
              <DashboardLayout onLogout={handleLogout}>
                <AlumniDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="events"
          element={
            <ProtectedRoute requiredRole="alumni">
              <DashboardLayout onLogout={handleLogout}>
                <AlumniEventsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="jobs"
          element={
            <ProtectedRoute requiredRole="alumni">
              <DashboardLayout onLogout={handleLogout}>
                <AlumniJobsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="opportunities"
          element={
            <ProtectedRoute requiredRole="alumni">
              <DashboardLayout onLogout={handleLogout}>
                <AlumniOpportunitiesPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="profile"
          element={
            <ProtectedRoute requiredRole="alumni">
              <DashboardLayout onLogout={handleLogout}>
                <AlumniProfilePage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="posts"
          element={
            <ProtectedRoute requiredRole="alumni">
              <DashboardLayout onLogout={handleLogout}>
                <PostsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="network"
          element={
            <ProtectedRoute requiredRole="alumni">
              <DashboardLayout onLogout={handleLogout}>
                <AlumniNetworkPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="mentoring"
          element={
            <ProtectedRoute requiredRole="alumni">
              <DashboardLayout onLogout={handleLogout}>
                <MentoringPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
      </Route>

      {/* ✅ Catch-all route for admin */}
      <Route
        path="/admin/*"  // ✅ Changed from /staff/*
        element={
          <ProtectedRoute requiredRole="admin">  {/* ✅ Changed from 'staff' */}
            <Navigate to="/admin" replace />  {/* ✅ Changed from /staff */}
          </ProtectedRoute>
        }
      />

      {/* ✅ Catch all other routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
