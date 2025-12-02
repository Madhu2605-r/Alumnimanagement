import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box, Container, Grid, Paper, Typography, Avatar, Button, Chip,
  IconButton, Menu, MenuItem, Badge, Divider, Tooltip, LinearProgress,
  useTheme, useMediaQuery, AppBar, Toolbar, Drawer, List, ListItem,
  ListItemIcon, ListItemText, ListItemButton, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TablePagination, TextField,
  InputAdornment, Dialog, DialogTitle, DialogContent, DialogActions,
  FormControl, InputLabel, Select, Card, CardContent, CardActions,
  Switch, FormControlLabel, Alert, Snackbar, CircularProgress, Skeleton
} from '@mui/material';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, Legend, ResponsiveContainer, AreaChart, Area, LineChart, Line
} from 'recharts';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Work as WorkIcon,
  Event as EventIcon,
  Notifications as NotificationsIcon,
  Assessment as AssessmentIcon,
  Settings as SettingsIcon,
  ExitToApp as ExitToAppIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  FileDownload as FileDownloadIcon,
  Delete as DeleteIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  Email as EmailIcon,
  Refresh as RefreshIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  PersonAdd as PersonAddIcon,
  School as SchoolIcon,
  Business as BusinessIcon,
  Group as GroupIcon,
  Visibility as VisibilityIcon,
  Send as SendIcon,
  History as HistoryIcon,
  Security as SecurityIcon,
  Menu as MenuIcon,
  MoreVert as MoreVertIcon,
  Favorite as FavoriteIcon,
  Info as InfoIcon
} from '@mui/icons-material';

const drawerWidth = 260;

// ✅ Error Boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Dashboard Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="60vh">
          <Typography variant="h6" color="error" gutterBottom>Something went wrong</Typography>
          <Typography variant="body2" color="textSecondary" align="center" mb={2}>
            {this.state.error?.message}
          </Typography>
          <Button variant="contained" onClick={() => window.location.reload()}>Refresh Page</Button>
        </Box>
      );
    }
    return this.props.children;
  }
}

// ✅ Admin Dashboard Component
const AdminDashboard = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // ✅ State Management
  const [currentTab, setCurrentTab] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(!isMobile);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [stats, setStats] = useState({
    totalUsers: 0, totalStudents: 0, totalAlumni: 0, totalAdmin: 0,
    activeJobs: 0, pendingJobs: 0, upcomingEvents: 0, totalApplications: 0,
    newRegistrations: 0, activeConnections: 0
  });

  const [chartData, setChartData] = useState({
    userGrowth: [], alumniByYear: [], alumniByDepartment: [], 
    jobsByCompany: [], applicationStatus: []
  });

  const [recentActivities, setRecentActivities] = useState([]);
  const [pendingApprovals, setPendingApprovals] = useState({ jobs: [], events: [] });
  const [users, setUsers] = useState([]);
  const [userPage, setUserPage] = useState(0);
  const [userRowsPerPage, setUserRowsPerPage] = useState(10);
  const [userSearchTerm, setUserSearchTerm] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('all');
  const [userStatusFilter, setUserStatusFilter] = useState('all');

  const [announcementForm, setAnnouncementForm] = useState({
    subject: '', message: '', targetAudience: 'all', priority: 'normal'
  });
  const [sentAnnouncements, setSentAnnouncements] = useState([]);

  const [settings, setSettings] = useState({
    siteName: 'Alumni Portal',
    siteEmail: 'admin@alumniportal.com',
    allowRegistration: true,
    requireEmailVerification: true,
    autoApproveJobs: false,
    autoApproveEvents: false,
    maintenanceMode: false,
    emailNotifications: true,
    systemLanguage: 'en',
    timezone: 'Asia/Kolkata'
  });

  const [dialogs, setDialogs] = useState({
    details: { open: false, type: '', item: null },
    reject: { open: false, type: '', item: null, reason: '' }
  });

  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [notifications, setNotifications] = useState([]);

  // ✅ Fetch Dashboard Data
  const fetchDashboardData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setStats({
        totalUsers: 1247, totalStudents: 856, totalAlumni: 378, totalAdmin: 13,
        activeJobs: 45, pendingJobs: 8, upcomingEvents: 12, totalApplications: 234,
        newRegistrations: 23, activeConnections: 1089
      });

      setChartData({
        userGrowth: [
          { month: 'Jan', users: 120 }, { month: 'Feb', users: 180 },
          { month: 'Mar', users: 250 }, { month: 'Apr', users: 320 },
          { month: 'May', users: 400 }, { month: 'Jun', users: 520 },
          { month: 'Jul', users: 680 }, { month: 'Aug', users: 850 },
          { month: 'Sep', users: 980 }, { month: 'Oct', users: 1120 },
          { month: 'Nov', users: 1247 }
        ],
        alumniByYear: [
          { year: '2020', count: 45 }, { year: '2021', count: 67 },
          { year: '2022', count: 89 }, { year: '2023', count: 102 },
          { year: '2024', count: 75 }
        ],
        alumniByDepartment: [
          { name: 'CSE', value: 145, percentage: 38 },
          { name: 'ECE', value: 89, percentage: 24 },
          { name: 'ME', value: 67, percentage: 18 },
          { name: 'Civil', value: 45, percentage: 12 },
          { name: 'Others', value: 32, percentage: 8 }
        ],
        jobsByCompany: [
          { company: 'Google', jobs: 12 },
          { company: 'Microsoft', jobs: 10 },
          { company: 'Amazon', jobs: 8 },
          { company: 'TCS', jobs: 7 },
          { company: 'Infosys', jobs: 6 }
        ],
        applicationStatus: [
          { name: 'Applied', value: 145 },
          { name: 'Shortlisted', value: 67 },
          { name: 'Rejected', value: 22 }
        ]
      });

      setRecentActivities([
        { id: 1, type: 'registration', user: 'John Doe', action: 'registered as Student', time: '5 mins ago' },
        { id: 2, type: 'job', user: 'Sarah Smith', action: 'posted a new job at Google', time: '15 mins ago' },
        { id: 3, type: 'application', user: 'Mike Johnson', action: 'applied for Software Engineer', time: '1 hour ago' },
        { id: 4, type: 'event', user: 'Emily Brown', action: 'created Alumni Meetup event', time: '2 hours ago' },
        { id: 5, type: 'connection', user: 'David Wilson', action: 'connected with Jane Doe', time: '3 hours ago' }
      ]);

      setPendingApprovals({
        jobs: [
          {
            id: 1, title: 'Senior Software Engineer', company: 'Google',
            postedBy: 'Sarah Smith', date: '2025-11-01', type: 'Full-time',
            description: 'We are looking for an experienced Senior Software Engineer.',
            location: 'Mountain View, CA', salary: '$150,000 - $200,000',
            skills: ['React', 'Node.js', 'Python', 'AWS']
          },
          {
            id: 2, title: 'Data Analyst', company: 'Microsoft',
            postedBy: 'John Doe', date: '2025-10-31', type: 'Full-time',
            description: 'Join our data analytics team.',
            location: 'Redmond, WA', salary: '$90,000 - $120,000',
            skills: ['SQL', 'Python', 'Tableau']
          }
        ],
        events: [
          {
            id: 1, title: 'Alumni Networking Event 2025', organizer: 'David Wilson',
            date: '2025-12-15', type: 'Networking',
            description: 'Annual alumni networking event.',
            location: 'University Campus', maxAttendees: 200, isVirtual: false
          }
        ]
      });

      setUsers([
        {
          id: 1, name: 'John Doe', email: 'john@example.com', role: 'student',
          department: 'CSE', status: 'active', registeredOn: '2025-09-15',
          phone: '+1234567890', year: '3rd Year', rollNumber: 'CSE2022001'
        },
        {
          id: 2, name: 'Sarah Smith', email: 'sarah@example.com', role: 'alumni',
          department: 'ECE', status: 'active', registeredOn: '2025-08-20',
          phone: '+1234567891', graduationYear: '2020', company: 'Google'
        },
        {
          id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'student',
          department: 'ME', status: 'active', registeredOn: '2025-10-01',
          phone: '+1234567892', year: '2nd Year', rollNumber: 'ME2023045'
        },
        {
          id: 4, name: 'Emily Brown', email: 'emily@example.com', role: 'alumni',
          department: 'CSE', status: 'inactive', registeredOn: '2025-07-10',
          phone: '+1234567893', graduationYear: '2019', company: 'Microsoft'
        }
      ]);

      setNotifications([
        { id: 1, title: 'New Job Posted', message: 'Sarah Smith posted a new job at Google', time: '10 mins ago', read: false, type: 'job' },
        { id: 2, title: 'New User Registration', message: 'John Doe registered as Student', time: '1 hour ago', read: false, type: 'user' },
        { id: 3, title: 'Event Approval Needed', message: 'Alumni Networking Event needs approval', time: '2 hours ago', read: false, type: 'event' },
        { id: 4, title: 'System Update', message: 'Platform maintenance scheduled', time: '1 day ago', read: true, type: 'system' }
      ]);

      setSentAnnouncements([
        {
          id: 1, subject: 'Welcome to Alumni Portal 2025',
          message: 'Dear users, we are excited to announce the launch of our new alumni portal...',
          targetAudience: 'all', sentBy: 'Admin', sentDate: '2025-10-15 10:30 AM', recipientCount: 1247
        },
        {
          id: 2, subject: 'Upcoming Career Fair',
          message: 'Join us for the annual career fair on December 20th...',
          targetAudience: 'students', sentBy: 'Admin', sentDate: '2025-10-20 02:15 PM', recipientCount: 856
        }
      ]);

      if (!silent) setLoading(false);
      else setRefreshing(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      showSnackbar('Failed to load dashboard data', 'error');
      if (!silent) setLoading(false);
      else setRefreshing(false);
    }
  }, []);

  // ✅ Initialize & Auto-refresh
  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(() => fetchDashboardData(true), 30000);
    return () => clearInterval(interval);
  }, [fetchDashboardData]);

  // ✅ Utility Functions
  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleApprove = useCallback(async (type, id) => {
    showSnackbar(`${type} approved successfully`, 'success');
    await fetchDashboardData(true);
    setDialogs(prev => ({ ...prev, details: { open: false, type: '', item: null } }));
  }, [showSnackbar, fetchDashboardData]);

  const handleReject = useCallback(async () => {
    showSnackbar(`${dialogs.reject.type} rejected`, 'success');
    await fetchDashboardData(true);
    setDialogs(prev => ({ ...prev, reject: { open: false, type: '', item: null, reason: '' }, details: { open: false, type: '', item: null } }));
  }, [dialogs.reject.type, showSnackbar, fetchDashboardData]);

  const handleUserAction = useCallback(async (action, userId) => {
    showSnackbar(`User ${action}d successfully`, 'success');
    await fetchDashboardData(true);
  }, [showSnackbar, fetchDashboardData]);

  const handleNotificationClick = useCallback((notification) => {
    setNotifications(prev => prev.map(n => n.id === notification.id ? { ...n, read: true } : n));
    switch (notification.type) {
      case 'job': setCurrentTab(2); break;
      case 'event': setCurrentTab(3); break;
      case 'user': setCurrentTab(1); break;
      default: break;
    }
    setNotificationAnchor(null);
  }, []);

  const handleSendAnnouncement = useCallback(() => {
    if (!announcementForm.subject || !announcementForm.message) {
      showSnackbar('Please fill all required fields', 'error');
      return;
    }

    const newAnnouncement = {
      id: sentAnnouncements.length + 1,
      ...announcementForm,
      sentBy: 'Admin',
      sentDate: new Date().toLocaleString(),
      recipientCount: announcementForm.targetAudience === 'all' ? 1247 :
        announcementForm.targetAudience === 'students' ? 856 : 378
    };

    setSentAnnouncements(prev => [newAnnouncement, ...prev]);
    setAnnouncementForm({ subject: '', message: '', targetAudience: 'all', priority: 'normal' });
    showSnackbar('Announcement sent successfully!', 'success');
  }, [announcementForm, sentAnnouncements.length, showSnackbar]);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }, [navigate]);

  // Get current path to highlight active menu item
  const location = useLocation();
  const currentPath = location.pathname;

  // ✅ Constants
  const menuItems = [
    { text: 'Overview', icon: <DashboardIcon />, index: 0, path: '/admin/dashboard' },
    { text: 'User Management', icon: <PeopleIcon />, index: 1, path: '/admin/user-management' },
    { text: 'Job Approvals', icon: <WorkIcon />, index: 2, path: '/admin/job-approval' },
    { text: 'Event Approvals', icon: <EventIcon />, index: 3, path: '/admin/event-approval' },
    { text: 'Analytics', icon: <AssessmentIcon />, index: 4, path: '/admin/analytics' },
    { text: 'Announcements', icon: <EmailIcon />, index: 5, path: '/admin/announcement' },
    { text: 'Settings', icon: <SettingsIcon />, index: 6, path: '/admin/settings' }
  ];
  
  // Find active menu item based on current path
  const activeItem = menuItems.find(item => item.path === currentPath) || menuItems[0];

  const COLORS = ['#3f51b5', '#f50057', '#00bcd4', '#4caf50', '#ff9800'];
  const unreadCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications]);

  // ✅ Render Functions
  const renderStatCard = useCallback((title, value, icon, color, trend = null) => (
    <Card elevation={2} sx={{
      height: '100%',
      background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
      borderLeft: `4px solid ${color}`
    }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>{title}</Typography>
            <Typography variant="h4" fontWeight="bold" color={color}>{value}</Typography>
            {trend && (
              <Box display="flex" alignItems="center" mt={1}>
                {trend > 0 ? <TrendingUpIcon sx={{ color: '#4caf50', fontSize: 18 }} /> : <TrendingDownIcon sx={{ color: '#f44336', fontSize: 18 }} />}
                <Typography variant="caption" color={trend > 0 ? '#4caf50' : '#f44336'} ml={0.5}>
                  {Math.abs(trend)}% from last month
                </Typography>
              </Box>
            )}
          </Box>
          <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>{icon}</Avatar>
        </Box>
      </CardContent>
    </Card>
  ), []);

  const renderOverviewTab = useCallback(() => (
    <Box>
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>{renderStatCard('Total Users', stats.totalUsers, <PeopleIcon />, '#3f51b5', 12)}</Grid>
        <Grid item xs={12} sm={6} md={3}>{renderStatCard('Active Jobs', stats.activeJobs, <WorkIcon />, '#f50057', 8)}</Grid>
        <Grid item xs={12} sm={6} md={3}>{renderStatCard('Pending Approvals', stats.pendingJobs, <FilterListIcon />, '#ff9800', -5)}</Grid>
        <Grid item xs={12} sm={6} md={3}>{renderStatCard('Upcoming Events', stats.upcomingEvents, <EventIcon />, '#4caf50', 15)}</Grid>
      </Grid>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 3, height: 400 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>User Growth Over Time</Typography>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={chartData.userGrowth}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3f51b5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3f51b5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <RechartsTooltip />
                <Area type="monotone" dataKey="users" stroke="#3f51b5" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, height: 400 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>Alumni by Department</Typography>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={chartData.alumniByDepartment}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name} ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.alumniByDepartment.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight="bold" mb={2}>Recent Activities</Typography>
        <List>
          {recentActivities.map((activity, index) => (
            <React.Fragment key={activity.id}>
              <ListItem>
                <Avatar sx={{ mr: 2, bgcolor: '#3f51b5' }}>{activity.user.charAt(0)}</Avatar>
                <ListItemText
                  primary={<><strong>{activity.user}</strong> {activity.action}</>}
                  secondary={activity.time}
                />
                <Chip label={activity.type} size="small" />
              </ListItem>
              {index < recentActivities.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </Box>
  ), [stats, chartData, recentActivities, renderStatCard, COLORS]);

  const renderUserManagementTab = useCallback(() => {
    const filteredUsers = users.filter(user =>
      (userRoleFilter === 'all' || user.role === userRoleFilter) &&
      (userStatusFilter === 'all' || user.status === userStatusFilter) &&
      (user.name.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(userSearchTerm.toLowerCase()))
    );

    return (
      <Box>
        <Paper elevation={2} sx={{ p: 3 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
            <Typography variant="h6" fontWeight="bold">User Management</Typography>
            <Box display="flex" gap={2} flexWrap="wrap">
              <TextField
                size="small"
                placeholder="Search users..."
                value={userSearchTerm}
                onChange={(e) => setUserSearchTerm(e.target.value)}
                InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
              />
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Role</InputLabel>
                <Select value={userRoleFilter} onChange={(e) => setUserRoleFilter(e.target.value)} label="Role">
                  <MenuItem value="all">All Roles</MenuItem>
                  <MenuItem value="student">Student</MenuItem>
                  <MenuItem value="alumni">Alumni</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Status</InputLabel>
                <Select value={userStatusFilter} onChange={(e) => setUserStatusFilter(e.target.value)} label="Status">
                  <MenuItem value="all">All Status</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
              <Button variant="outlined" startIcon={<FileDownloadIcon />}>Export</Button>
            </Box>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell><strong>Name</strong></TableCell>
                  <TableCell><strong>Email</strong></TableCell>
                  <TableCell><strong>Role</strong></TableCell>
                  <TableCell><strong>Status</strong></TableCell>
                  <TableCell align="center"><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredUsers.slice(userPage * userRowsPerPage, userPage * userRowsPerPage + userRowsPerPage).map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Avatar sx={{ mr: 2, width: 32, height: 32, bgcolor: '#3f51b5' }}>{user.name.charAt(0)}</Avatar>
                        {user.name}
                      </Box>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell><Chip label={user.role.toUpperCase()} size="small" /></TableCell>
                    <TableCell><Chip label={user.status.toUpperCase()} size="small" color={user.status === 'active' ? 'success' : 'error'} /></TableCell>
                    <TableCell align="center">
                      <Tooltip title="View">
                        <IconButton size="small" onClick={() => setDialogs(prev => ({ ...prev, details: { open: true, type: 'user', item: user } }))}>
                          <VisibilityIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={user.status === 'active' ? 'Deactivate' : 'Activate'}>
                        <IconButton size="small" color={user.status === 'active' ? 'warning' : 'success'} onClick={() => handleUserAction(user.status === 'active' ? 'deactivate' : 'activate', user.id)}>
                          {user.status === 'active' ? <CloseIcon fontSize="small" /> : <CheckIcon fontSize="small" />}
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredUsers.length}
            rowsPerPage={userRowsPerPage}
            page={userPage}
            onPageChange={(e, newPage) => setUserPage(newPage)}
            onRowsPerPageChange={(e) => { setUserRowsPerPage(parseInt(e.target.value, 10)); setUserPage(0); }}
          />
        </Paper>
      </Box>
    );
  }, [users, userPage, userRowsPerPage, userSearchTerm, userRoleFilter, userStatusFilter, handleUserAction]);

  const renderJobApprovalsTab = useCallback(() => (
    <Box>
      <Paper elevation={2} sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h6" fontWeight="bold">
            Pending Job Approvals
            <Badge badgeContent={pendingApprovals.jobs.length} color="error" sx={{ ml: 2 }} />
          </Typography>
          <Button startIcon={<RefreshIcon />} onClick={() => fetchDashboardData(true)}>Refresh</Button>
        </Box>

        {pendingApprovals.jobs.length === 0 ? (
          <Box textAlign="center" py={4}><Typography color="text.secondary">No pending jobs</Typography></Box>
        ) : (
          <Grid container spacing={3}>
            {pendingApprovals.jobs.map((job) => (
              <Grid item xs={12} md={6} key={job.id}>
                <Card elevation={1} sx={{ borderLeft: '4px solid #f50057' }}>
                  <CardContent>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>{job.title}</Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>{job.company}</Typography>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="body2"><strong>Posted by:</strong> {job.postedBy}</Typography>
                    <Typography variant="body2"><strong>Date:</strong> {job.date}</Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'space-between' }}>
                    <Button variant="outlined" size="small" startIcon={<VisibilityIcon />} onClick={() => setDialogs(prev => ({ ...prev, details: { open: true, type: 'job', item: job } }))}>
                      View Details
                    </Button>
                    <Box>
                      <Button variant="contained" color="success" size="small" startIcon={<CheckIcon />} onClick={() => handleApprove('job', job.id)} sx={{ mr: 1 }}>
                        Approve
                      </Button>
                      <Button variant="contained" color="error" size="small" startIcon={<CloseIcon />} onClick={() => setDialogs(prev => ({ ...prev, reject: { open: true, type: 'job', item: job, reason: '' } }))}>
                        Reject
                      </Button>
                    </Box>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>
    </Box>
  ), [pendingApprovals.jobs, fetchDashboardData, handleApprove]);

  const renderEventApprovalsTab = useCallback(() => (
    <Box>
      <Paper elevation={2} sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h6" fontWeight="bold">
            Pending Event Approvals
            <Badge badgeContent={pendingApprovals.events.length} color="error" sx={{ ml: 2 }} />
          </Typography>
          <Button startIcon={<RefreshIcon />} onClick={() => fetchDashboardData(true)}>Refresh</Button>
        </Box>

        {pendingApprovals.events.length === 0 ? (
          <Box textAlign="center" py={4}><Typography color="text.secondary">No pending events</Typography></Box>
        ) : (
          <Grid container spacing={3}>
            {pendingApprovals.events.map((event) => (
              <Grid item xs={12} md={6} key={event.id}>
                <Card elevation={1} sx={{ borderLeft: '4px solid #4caf50' }}>
                  <CardContent>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>{event.title}</Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>By: {event.organizer}</Typography>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="body2"><strong>Date:</strong> {event.date}</Typography>
                    <Typography variant="body2"><strong>Type:</strong> {event.type}</Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'space-between' }}>
                    <Button variant="outlined" size="small" onClick={() => setDialogs(prev => ({ ...prev, details: { open: true, type: 'event', item: event } }))}>
                      View Details
                    </Button>
                    <Box>
                      <Button variant="contained" color="success" size="small" onClick={() => handleApprove('event', event.id)} sx={{ mr: 1 }}>
                        Approve
                      </Button>
                      <Button variant="contained" color="error" size="small" onClick={() => setDialogs(prev => ({ ...prev, reject: { open: true, type: 'event', item: event, reason: '' } }))}>
                        Reject
                      </Button>
                    </Box>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>
    </Box>
  ), [pendingApprovals.events, fetchDashboardData, handleApprove]);

  const renderAnnouncementsTab = useCallback(() => (
    <Box>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>Send Announcement</Typography>
            <TextField fullWidth label="Subject" value={announcementForm.subject} onChange={(e) => setAnnouncementForm({ ...announcementForm, subject: e.target.value })} margin="normal" />
            <TextField fullWidth label="Message" value={announcementForm.message} onChange={(e) => setAnnouncementForm({ ...announcementForm, message: e.target.value })} margin="normal" multiline rows={6} />
            <FormControl fullWidth margin="normal">
              <InputLabel>Target Audience</InputLabel>
              <Select value={announcementForm.targetAudience} onChange={(e) => setAnnouncementForm({ ...announcementForm, targetAudience: e.target.value })} label="Target Audience">
                <MenuItem value="all">All Users ({stats.totalUsers})</MenuItem>
                <MenuItem value="students">Students ({stats.totalStudents})</MenuItem>
                <MenuItem value="alumni">Alumni ({stats.totalAlumni})</MenuItem>
              </Select>
            </FormControl>
            <Button variant="contained" color="primary" fullWidth onClick={handleSendAnnouncement} sx={{ mt: 3 }} startIcon={<SendIcon />}>
              Send
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3, maxHeight: 600, overflow: 'auto' }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>History</Typography>
            {sentAnnouncements.length === 0 ? (
              <Typography color="text.secondary" textAlign="center" py={4}>No announcements</Typography>
            ) : (
              sentAnnouncements.map((ann) => (
                <Card key={ann.id} sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="subtitle2" fontWeight="bold">{ann.subject}</Typography>
                    <Typography variant="caption" color="text.secondary">Recipients: {ann.recipientCount}</Typography>
                  </CardContent>
                </Card>
              ))
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  ), [announcementForm, stats, sentAnnouncements, handleSendAnnouncement]);

  const renderSettingsTab = useCallback(() => (
    <Box>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>General Settings</Typography>
            <TextField fullWidth label="Site Name" value={settings.siteName} onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} margin="normal" />
            <TextField fullWidth label="Site Email" value={settings.siteEmail} onChange={(e) => setSettings({ ...settings, siteEmail: e.target.value })} margin="normal" />
            <Button variant="contained" color="primary" fullWidth onClick={() => showSnackbar('Settings saved!', 'success')} sx={{ mt: 3 }} startIcon={<CheckIcon />}>
              Save Settings
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>Security</Typography>
            <FormControlLabel
              control={<Switch checked={settings.allowRegistration} onChange={(e) => setSettings({ ...settings, allowRegistration: e.target.checked })} />}
              label="Allow Registrations"
            />
            <FormControlLabel
              control={<Switch checked={settings.requireEmailVerification} onChange={(e) => setSettings({ ...settings, requireEmailVerification: e.target.checked })} />}
              label="Require Email Verification"
            />
            <FormControlLabel
              control={<Switch checked={settings.maintenanceMode} onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })} color="error" />}
              label="Maintenance Mode"
            />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  ), [settings, showSnackbar]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Box textAlign="center">
          <CircularProgress />
          <Typography mt={2}>Loading Dashboard...</Typography>
        </Box>
      </Box>
    );
  }

  return (
    <ErrorBoundary>
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f5f7fa' }}>
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, bgcolor: '#1e293b' }}>
          <Toolbar>
            <IconButton color="inherit" edge="start" onClick={() => setDrawerOpen(!drawerOpen)} sx={{ mr: 2, display: { md: 'none' } }}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>Admin Dashboard</Typography>
            {refreshing && <LinearProgress sx={{ width: 100, mr: 2 }} />}

            <Tooltip title="Notifications">
              <IconButton color="inherit" onClick={(e) => setNotificationAnchor(e.currentTarget)}>
                <Badge badgeContent={unreadCount} color="error"><NotificationsIcon /></Badge>
              </IconButton>
            </Tooltip>

            <Tooltip title="Logout">
              <IconButton color="inherit" onClick={handleLogout} sx={{ ml: 1 }}><ExitToAppIcon /></IconButton>
            </Tooltip>
          </Toolbar>
        </AppBar>

        <Menu anchorEl={notificationAnchor} open={Boolean(notificationAnchor)} onClose={() => setNotificationAnchor(null)} PaperProps={{ sx: { width: 360, maxHeight: 480 } }}>
          <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #e0e0e0' }}>
            <Typography variant="h6" fontWeight="bold">Notifications ({unreadCount})</Typography>
          </Box>
          {notifications.map((notification) => (
            <MenuItem key={notification.id} onClick={() => handleNotificationClick(notification)} sx={{ py: 2, bgcolor: notification.read ? 'transparent' : '#f5f5f5' }}>
              <Box sx={{ width: '100%' }}>
                <Typography variant="subtitle2" fontWeight="bold">{notification.title}</Typography>
                <Typography variant="body2" color="text.secondary">{notification.message}</Typography>
                <Typography variant="caption" color="text.secondary">{notification.time}</Typography>
              </Box>
            </MenuItem>
          ))}
        </Menu>

        <Drawer
          variant={isMobile ? 'temporary' : 'permanent'}
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          sx={{ width: drawerWidth, flexShrink: 0, '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' } }}
        >
          <Toolbar />
          <List>
            {menuItems.map((item) => (
              <ListItemButton
                key={item.text}
                selected={item.path === currentPath}
                onClick={() => {
                  if (item.path) {
                    navigate(item.path);
                    if (isMobile) setDrawerOpen(false);
                  }
                }}
                sx={{ 
                  mx: 1, 
                  mb: 0.5, 
                  borderRadius: 2, 
                  '&.Mui-selected': { bgcolor: '#3f51b5', color: 'white' },
                  '&:hover': { bgcolor: 'rgba(63, 81, 181, 0.1)' }
                }}
              >
                <ListItemIcon sx={{ color: currentTab === item.index ? 'white' : 'inherit' }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            ))}
          </List>
        </Drawer>

        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Toolbar />
          <Container maxWidth="xl">
            {currentTab === 0 && renderOverviewTab()}
            {currentTab === 1 && renderUserManagementTab()}
            {currentTab === 2 && renderJobApprovalsTab()}
            {currentTab === 3 && renderEventApprovalsTab()}
            {currentTab === 4 && <Alert severity="info">Analytics features coming soon...</Alert>}
            {currentTab === 5 && renderAnnouncementsTab()}
            {currentTab === 6 && renderSettingsTab()}
          </Container>
        </Box>

        <Dialog open={dialogs.details.open} onClose={() => setDialogs(prev => ({ ...prev, details: { open: false, type: '', item: null } }))} maxWidth="md" fullWidth>
          <DialogTitle>
            {dialogs.details.type === 'job' && 'Job Details'}
            {dialogs.details.type === 'event' && 'Event Details'}
            {dialogs.details.type === 'user' && 'User Profile'}
          </DialogTitle>
          <DialogContent>
            {dialogs.details.item && (
              <Box mt={2}>
                {dialogs.details.type === 'job' && (
                  <Box>
                    <Typography variant="h6" gutterBottom>{dialogs.details.item.title}</Typography>
                    <Typography><strong>Company:</strong> {dialogs.details.item.company}</Typography>
                    <Typography><strong>Salary:</strong> {dialogs.details.item.salary}</Typography>
                  </Box>
                )}
                {dialogs.details.type === 'event' && (
                  <Box>
                    <Typography variant="h6" gutterBottom>{dialogs.details.item.title}</Typography>
                    <Typography><strong>Date:</strong> {dialogs.details.item.date}</Typography>
                    <Typography><strong>Location:</strong> {dialogs.details.item.location}</Typography>
                  </Box>
                )}
                {dialogs.details.type === 'user' && (
                  <Box>
                    <Typography variant="h6" gutterBottom>{dialogs.details.item.name}</Typography>
                    <Typography><strong>Email:</strong> {dialogs.details.item.email}</Typography>
                    <Typography><strong>Role:</strong> {dialogs.details.item.role}</Typography>
                  </Box>
                )}
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogs(prev => ({ ...prev, details: { open: false, type: '', item: null } }))}>Close</Button>
            {(dialogs.details.type === 'job' || dialogs.details.type === 'event') && (
              <>
                <Button variant="contained" color="success" onClick={() => handleApprove(dialogs.details.type, dialogs.details.item.id)}>Approve</Button>
                <Button variant="contained" color="error" onClick={() => setDialogs(prev => ({ ...prev, reject: { open: true, type: dialogs.details.type, item: dialogs.details.item, reason: '' }, details: { open: false, type: '', item: null } }))}>Reject</Button>
              </>
            )}
          </DialogActions>
        </Dialog>

        <Dialog open={dialogs.reject.open} onClose={() => setDialogs(prev => ({ ...prev, reject: { open: false, type: '', item: null, reason: '' } }))} maxWidth="sm" fullWidth>
          <DialogTitle>Reject {dialogs.reject.type}</DialogTitle>
          <DialogContent>
            <TextField autoFocus margin="dense" label="Reason" fullWidth multiline rows={4} value={dialogs.reject.reason} onChange={(e) => setDialogs(prev => ({ ...prev, reject: { ...prev.reject, reason: e.target.value } }))} />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogs(prev => ({ ...prev, reject: { open: false, type: '', item: null, reason: '' } }))}>Cancel</Button>
            <Button onClick={handleReject} variant="contained" color="error" disabled={!dialogs.reject.reason}>Reject</Button>
          </DialogActions>
        </Dialog>

        <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
          <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity}>{snackbar.message}</Alert>
        </Snackbar>
      </Box>
    </ErrorBoundary>
  );
};

export default AdminDashboard;
