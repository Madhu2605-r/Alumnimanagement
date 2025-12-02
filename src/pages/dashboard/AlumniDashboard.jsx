import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate, useLocation, Outlet, Link } from 'react-router-dom';
import { styled, alpha } from '@mui/material/styles';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Avatar,
  Button,
  Card,
  CardContent,
  CardActions,
  CardHeader,
  Chip,
  IconButton,
  Badge,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Toolbar,
  LinearProgress,
  useMediaQuery,
  useTheme,
  InputBase,
  Menu,
  MenuItem,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  Menu as MenuIcon,
  ChevronLeft as ChevronLeftIcon,
  Dashboard as DashboardIcon,
  Event as EventIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  School as SchoolIcon,
  Person as PersonIcon,
  Logout as LogoutIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
  TrendingUp as TrendingUpIcon,
  Search as SearchIcon,
  Notifications as NotificationsIcon,
  OpenInNew as OpenInNewIcon,
  Info as InfoIcon,
  CheckCircle as CheckCircleIcon,
  ChatBubbleOutline as ChatBubbleOutlineIcon,
  Close as CloseIcon,
  Edit as EditIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Business as BusinessIcon,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// ========== CONSTANTS ==========
const DRAWER_WIDTH = 280;

// ========== SAMPLE NOTIFICATIONS ==========
const initialNotifications = [
  {
    id: 1,
    type: 'connection',
    title: 'New Connection Request',
    message: 'Sarah Johnson sent you a connection request',
    time: '5 minutes ago',
    read: false,
    icon: '👤',
  },
  {
    id: 2,
    type: 'job',
    title: 'Job Recommendation',
    message: 'Senior React Developer role matches your profile',
    time: '1 hour ago',
    read: false,
    icon: '💼',
  },
  {
    id: 3,
    type: 'mentorship',
    title: 'Mentorship Request',
    message: 'Alex Chen wants to be your mentor',
    time: '3 hours ago',
    read: false,
    icon: '🎓',
  },
  {
    id: 4,
    type: 'event',
    title: 'Event Reminder',
    message: 'Alumni Conference starts tomorrow at 10 AM',
    time: '1 day ago',
    read: true,
    icon: '📅',
  },
  {
    id: 5,
    type: 'message',
    title: 'New Message',
    message: 'You have 3 unread messages',
    time: '2 days ago',
    read: true,
    icon: '💬',
  },
];

// ========== PROFILE STRENGTH CALCULATION ==========
const calculateProfileStrength = (profileData) => {
  let strength = 0;
  const requirements = {};

  // Basic Information (20 points)
  if (profileData.firstName?.trim()) requirements.firstName = 5;
  if (profileData.lastName?.trim()) requirements.lastName = 5;
  if (profileData.email?.trim()) requirements.email = 5;
  if (profileData.phone?.trim()) requirements.phone = 5;

  // Professional Info (20 points)
  if (profileData.currentTitle?.trim()) requirements.title = 10;
  if (profileData.company?.trim()) requirements.company = 10;

  // Location & Bio (15 points)
  if (profileData.location?.trim()) requirements.location = 8;
  if (profileData.bio?.trim() && profileData.bio.length > 20) requirements.bio = 7;

  // Experience (15 points)
  if (profileData.experience?.length > 0) {
    requirements.experience = Math.min(15, profileData.experience.length * 5);
  }

  // Education (10 points)
  if (profileData.education?.length > 0) {
    requirements.education = Math.min(10, profileData.education.length * 5);
  }

  // Skills (10 points)
  if (profileData.skills?.length > 0) {
    requirements.skills = Math.min(10, Math.ceil((profileData.skills.length / 10) * 10));
  }

  // Social Links (10 points)
  if (profileData.linkedIn?.trim()) requirements.linkedIn = 5;
  if (profileData.portfolio?.trim()) requirements.portfolio = 5;

  // Avatar (5 points)
  if (profileData.avatar?.trim()) requirements.avatar = 5;

  // Calculate total
  strength = Object.values(requirements).reduce((sum, val) => sum + val, 0);

  return {
    score: Math.min(strength, 100),
    details: requirements,
    missing: getMissingFields(profileData, requirements),
  };
};

// Get missing fields for improvement suggestions
const getMissingFields = (profileData, requirements) => {
  const missing = [];

  if (!requirements.firstName) missing.push('First Name');
  if (!requirements.lastName) missing.push('Last Name');
  if (!requirements.email) missing.push('Email');
  if (!requirements.phone) missing.push('Phone');
  if (!requirements.title) missing.push('Job Title');
  if (!requirements.company) missing.push('Company Name');
  if (!requirements.location) missing.push('Location');
  if (!requirements.bio || profileData.bio?.length < 20) missing.push('Bio (20+ characters)');
  if (!requirements.experience || profileData.experience?.length === 0) missing.push('Experience');
  if (!requirements.education || profileData.education?.length === 0) missing.push('Education');
  if (!requirements.skills || profileData.skills?.length === 0) missing.push('Skills');
  if (!requirements.linkedIn) missing.push('LinkedIn Profile');
  if (!requirements.portfolio) missing.push('Portfolio Website');

  return missing;
};

// ========== STYLED COMPONENTS ==========
const openedMixin = (theme) => ({
  width: DRAWER_WIDTH,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  boxShadow: `0 4px 20px 0 ${alpha(theme.palette.primary.main, 0.15)}`,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: DRAWER_WIDTH,
    width: `calc(100% - ${DRAWER_WIDTH}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    width: DRAWER_WIDTH,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    ...(open && {
      ...openedMixin(theme),
      '& .MuiDrawer-paper': openedMixin(theme),
    }),
    ...(!open && {
      ...closedMixin(theme),
      '& .MuiDrawer-paper': closedMixin(theme),
    }),
  })
);

const StyledCard = styled(Card)(({ theme }) => ({
  background: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius * 2,
  transition: theme.transitions.create(['box-shadow', 'transform']),
  '&:hover': {
    boxShadow: theme.shadows[8],
    transform: 'translateY(-4px)',
  },
}));

const StatCard = styled(Card)(({ theme }) => ({
  background: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius * 2,
  height: '100%',
}));

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

const ProgressBar = styled(LinearProgress)(({ theme, value }) => ({
  height: 8,
  borderRadius: 4,
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  '& .MuiLinearProgress-bar': {
    borderRadius: 4,
    backgroundColor:
      value >= 80
        ? '#4caf50'
        : value >= 60
        ? '#ff9800'
        : value >= 40
        ? '#ff9800'
        : '#f44336',
  },
}));

// ========== STAT CARD COMPONENT ==========
const StatCardComponent = ({ stat, icon: Icon }) => (
  <StatCard>
    <CardContent>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Box
          sx={{
            backgroundColor: alpha(stat.color, 0.1),
            borderRadius: 1.5,
            p: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon sx={{ color: stat.color, fontSize: 28 }} />
        </Box>
        <Chip
          label={stat.change}
          size="small"
          icon={stat.change.startsWith('+') ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
          sx={{
            backgroundColor: stat.change.startsWith('+')
              ? alpha('#4caf50', 0.1)
              : alpha('#f44336', 0.1),
            color: stat.change.startsWith('+') ? '#4caf50' : '#f44336',
            fontWeight: 600,
          }}
        />
      </Box>
      <Typography color="textSecondary" variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
        {stat.name}
      </Typography>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        {stat.value}
      </Typography>
      <Typography variant="caption" color="textSecondary">
        vs last month
      </Typography>
    </CardContent>
  </StatCard>
);

// ========== PROFILE STRENGTH CARD ==========
const ProfileStrengthCard = ({ profileData, onEditProfile }) => {
  const profileStrength = useMemo(() => calculateProfileStrength(profileData), [profileData]);

  const getStrengthLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Incomplete';
  };

  return (
    <StyledCard>
      <CardHeader
        title="Profile Strength"
        titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
        avatar={<CheckCircleIcon color="primary" />}
        action={
          <Tooltip title="Edit your profile to increase strength">
            <Button
              size="small"
              color="primary"
              onClick={onEditProfile}
            >
              Complete
            </Button>
          </Tooltip>
        }
      />
      <Divider />
      <CardContent>
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {getStrengthLabel(profileStrength.score)}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
              {profileStrength.score}%
            </Typography>
          </Box>
          <ProgressBar variant="determinate" value={profileStrength.score} />
        </Box>

        {/* Completed Fields */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, fontSize: '0.875rem' }}>
            Completed ({Object.keys(profileStrength.details).length})
          </Typography>
          <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
            {Object.keys(profileStrength.details).slice(0, 5).map((field) => (
              <Chip
                key={field}
                label={field}
                size="small"
                color="success"
                variant="outlined"
                sx={{ height: 24 }}
              />
            ))}
            {Object.keys(profileStrength.details).length > 5 && (
              <Chip
                label={`+${Object.keys(profileStrength.details).length - 5}`}
                size="small"
                color="primary"
                variant="outlined"
                sx={{ height: 24 }}
              />
            )}
          </Box>
        </Box>

        {/* Missing Fields */}
        {profileStrength.missing.length > 0 && (
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
              <InfoIcon fontSize="small" color="warning" />
              <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Missing ({profileStrength.missing.length})
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
              {profileStrength.missing.slice(0, 5).map((field) => (
                <Chip
                  key={field}
                  label={field}
                  size="small"
                  variant="outlined"
                  sx={{ height: 24, fontSize: '0.75rem' }}
                />
              ))}
              {profileStrength.missing.length > 5 && (
                <Chip
                  label={`+${profileStrength.missing.length - 5} more`}
                  size="small"
                  variant="outlined"
                  sx={{ height: 24, fontSize: '0.75rem' }}
                />
              )}
            </Box>
          </Box>
        )}
      </CardContent>
    </StyledCard>
  );
};

// ========== NOTIFICATIONS DIALOG ==========
const NotificationsDialog = ({ open, notifications, onClose, onMarkAsRead }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Notifications</Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <List sx={{ width: '100%' }}>
          {notifications.length > 0 ? (
            notifications.map((notification, index) => (
              <Box key={notification.id}>
                <ListItem
                  sx={{
                    backgroundColor: notification.read ? 'transparent' : alpha('#1976d2', 0.05),
                    borderRadius: 1,
                    mb: 1,
                    p: 2,
                  }}
                >
                  <Box sx={{ mr: 2, fontSize: '1.5rem' }}>{notification.icon}</Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {notification.title}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 0.5 }}>
                      {notification.message}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {notification.time}
                    </Typography>
                  </Box>
                  {!notification.read && (
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                        ml: 2,
                      }}
                    />
                  )}
                </ListItem>
              </Box>
            ))
          ) : (
            <Typography variant="body2" color="textSecondary" sx={{ textAlign: 'center', py: 4 }}>
              No notifications
            </Typography>
          )}
        </List>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== MY ACCOUNT DIALOG ==========
const MyAccountDialog = ({ open, profileData, onClose, onEditProfile }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">My Account</Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3} sx={{ mt: 2 }}>
          {/* Profile Header */}
          <Box sx={{ textAlign: 'center' }}>
            <Avatar
              sx={{
                width: 100,
                height: 100,
                mx: 'auto',
                mb: 2,
                fontSize: '2.5rem',
                backgroundColor: 'primary.main',
              }}
            >
              {profileData.avatar}
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
              {profileData.firstName} {profileData.lastName}
            </Typography>
            <Typography color="primary" sx={{ fontWeight: 600 }}>
              {profileData.currentTitle}
            </Typography>
            <Typography color="textSecondary" variant="body2">
              {profileData.company}
            </Typography>
          </Box>

          <Divider />

          {/* Account Information */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Account Information
            </Typography>
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <EmailIcon color="primary" fontSize="small" />
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Email
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {profileData.email}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <PhoneIcon color="primary" fontSize="small" />
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Phone
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {profileData.phone}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <LocationIcon color="primary" fontSize="small" />
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Location
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {profileData.location}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <BusinessIcon color="primary" fontSize="small" />
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Current Position
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {profileData.currentTitle} at {profileData.company}
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </Box>

          <Divider />

          {/* Account Stats */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Account Stats
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center', p: 1, backgroundColor: 'action.hover', borderRadius: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    1,246
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Connections
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center', p: 1, backgroundColor: 'action.hover', borderRadius: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    12
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Mentees
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose}>Close</Button>
        <Button
          variant="contained"
          startIcon={<EditIcon />}
          onClick={() => {
            onEditProfile();
            onClose();
          }}
        >
          Edit Profile
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== MAIN COMPONENT ==========
const AlumniDashboard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(!isMobile);
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [notificationsDialogOpen, setNotificationsDialogOpen] = useState(false);
  const [myAccountDialogOpen, setMyAccountDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const navigate = useNavigate();
  const location = useLocation();

  // Default profile data
  const [profileData, setProfileData] = useState({
    firstName: 'Alex',
    lastName: 'Johnson',
    avatar: 'AJ',
    email: 'alex.johnson@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    currentTitle: 'Senior Software Engineer',
    company: 'TechCorp',
    bio: 'Passionate full-stack developer with 5+ years of experience building scalable web applications.',
    education: [
      {
        id: 1,
        school: 'University of California, Berkeley',
        degree: 'B.S. Computer Science',
        graduationYear: '2018',
      },
    ],
    experience: [
      {
        id: 1,
        title: 'Senior Software Engineer',
        company: 'TechCorp',
        duration: 'Aug 2021 - Present',
        description: 'Lead full-stack development of microservices architecture. Mentored 3 junior developers.',
        isCurrently: true,
      },
      {
        id: 2,
        title: 'Software Engineer',
        company: 'StartupXYZ',
        duration: 'Jun 2019 - Jul 2021',
        description: 'Built and maintained React frontend and Node.js backend services.',
        isCurrently: false,
      },
    ],
    skills: ['React', 'Node.js', 'Python', 'AWS', 'Docker', 'SQL', 'Leadership', 'Agile'],
    linkedIn: 'linkedin.com/in/alexjohnson',
    portfolio: 'alexjohnson.dev',
    isVerified: true,
    joinedDate: '2020-03-15',
    profileVisibility: 'Public',
    lastUpdated: '2024-12-02',
  });

  // Menu items
  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/alumni/dashboard' },
    { text: 'Posts', icon: <ChatBubbleOutlineIcon />, path: '/alumni/posts' },
    { text: 'Network', icon: <PeopleIcon />, path: '/alumni/network' },
    { text: 'Jobs', icon: <WorkIcon />, path: '/alumni/jobs' },
    { text: 'Events', icon: <EventIcon />, path: '/alumni/events' },
    { text: 'Mentoring', icon: <SchoolIcon />, path: '/alumni/mentoring' },
    { text: 'Profile', icon: <PersonIcon />, path: '/alumni/profile' },
  ];

  const stats = [
    { id: 1, name: 'Connections', value: '1,246', change: '+12%', color: '#1976d2' },
    { id: 2, name: 'Jobs Posted', value: '24', change: '+5', color: '#388e3c' },
    { id: 3, name: 'Mentees', value: '12', change: '+3', color: '#f57c00' },
    { id: 4, name: 'Events', value: '7', change: '+2', color: '#7b1fa2' },
  ];

  const chartData = [
    { month: 'Jan', connections: 400, engagements: 240 },
    { month: 'Feb', connections: 500, engagements: 350 },
    { month: 'Mar', connections: 420, engagements: 300 },
    { month: 'Apr', connections: 600, engagements: 450 },
    { month: 'May', connections: 750, engagements: 580 },
    { month: 'Jun', connections: 820, engagements: 650 },
  ];

  const recentActivities = [
    { id: 1, name: 'John Doe', initials: 'JD', action: 'accepted your connection request', time: '2h ago' },
    { id: 2, name: 'Mary Chen', initials: 'MC', action: 'commented on your post', time: '5h ago' },
    { id: 3, name: 'Emma Smith', initials: 'ES', action: 'liked your update', time: '1d ago' },
  ];

  // Handlers
  const handleDrawerToggle = useCallback(() => {
    setOpen(!open);
  }, [open]);

  const handleProfileMenuOpen = useCallback((event) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleMenuClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  // ✅ FIXED: Notifications Handler
  const handleNotificationsClick = useCallback(() => {
    setNotificationsDialogOpen(true);
  }, []);

  // ✅ FIXED: My Account Handler
  const handleMyAccountClick = useCallback(() => {
    setMyAccountDialogOpen(true);
    handleMenuClose();
  }, []);

  const handleLogout = useCallback(() => {
    handleMenuClose();
    setSnackbar({
      open: true,
      message: 'Logged out successfully!',
      severity: 'success',
    });
    navigate('/login');
  }, [navigate]);

  const handleEditProfile = useCallback(() => {
    setMyAccountDialogOpen(false);
    navigate('/alumni/profile');
  }, [navigate]);

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar({ ...snackbar, open: false });
  }, [snackbar]);

  const isDashboardRoute = location.pathname === '/alumni/dashboard' || location.pathname === '/alumni';
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <Box sx={{ display: 'flex' }}>
      {/* App Bar */}
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerToggle}
            edge="start"
            sx={{ marginRight: 5 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Alumni Portal
          </Typography>
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search…"
              inputProps={{ 'aria-label': 'search' }}
            />
          </Search>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {/* ✅ FIXED: Notifications Button */}
            <Tooltip title="Notifications">
              <IconButton
                size="large"
                aria-label="notifications"
                color="inherit"
                sx={{ mr: 1 }}
                onClick={handleNotificationsClick}
              >
                <Badge badgeContent={unreadCount} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Profile Button */}
            <IconButton
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-haspopup="true"
              onClick={handleProfileMenuOpen}
              color="inherit"
            >
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
                {profileData.avatar}
              </Avatar>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer variant="permanent" open={open}>
        <DrawerHeader>
          <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
            Alumni Connect
          </Typography>
          <IconButton onClick={handleDrawerToggle}>
            <ChevronLeftIcon />
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
          {menuItems.map((item) => (
            <ListItem
              button
              key={item.text}
              component={Link}
              to={item.path}
              selected={location.pathname === item.path}
              sx={{
                minHeight: 48,
                justifyContent: open ? 'initial' : 'center',
                px: 2.5,
                mx: 1,
                my: 0.5,
                borderRadius: 1,
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'primary.contrastText',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'primary.contrastText',
                  },
                },
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 3 : 'auto',
                  justifyContent: 'center',
                  color: location.pathname === item.path ? 'primary.contrastText' : 'text.secondary',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                sx={{ opacity: open ? 1 : 0 }}
                primaryTypographyProps={{
                  variant: 'body2',
                  fontWeight: location.pathname === item.path ? 600 : 400,
                }}
              />
            </ListItem>
          ))}
        </List>
        <Divider sx={{ my: 1 }} />

        {/* Profile Strength */}
        {open && (
          <Box sx={{ p: 2 }}>
            <ProfileStrengthCard
              profileData={profileData}
              onEditProfile={() => navigate('/alumni/profile')}
            />
          </Box>
        )}

        {!open && (
          <Box sx={{ p: 1, textAlign: 'center' }}>
            <Tooltip title="Complete your profile">
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: alpha('#1976d2', 0.1),
                  cursor: 'pointer',
                  margin: '0 auto',
                }}
                onClick={() => navigate('/alumni/profile')}
              >
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {calculateProfileStrength(profileData).score}%
                </Typography>
              </Box>
            </Tooltip>
          </Box>
        )}
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${open ? DRAWER_WIDTH : theme.spacing(9)}px)` },
        }}
      >
        <DrawerHeader />

        <Container maxWidth="xl" disableGutters>
          {isDashboardRoute && (
            <Box>
              <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  Welcome back, {profileData.firstName}! 👋
                </Typography>
                <Typography color="textSecondary" sx={{ fontSize: '1.05rem' }}>
                  Here's what's happening with your alumni network today
                </Typography>
              </Box>

              <Grid container spacing={3} sx={{ mb: 4 }}>
                {stats.map((stat) => (
                  <Grid item xs={12} sm={6} md={3} key={stat.id}>
                    <StatCardComponent
                      stat={stat}
                      icon={
                        stat.id === 1
                          ? PeopleIcon
                          : stat.id === 2
                          ? WorkIcon
                          : stat.id === 3
                          ? SchoolIcon
                          : EventIcon
                      }
                    />
                  </Grid>
                ))}
              </Grid>

              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} md={8}>
                  <StyledCard>
                    <CardHeader
                      title="Network Growth"
                      titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
                      avatar={<TrendingUpIcon color="primary" />}
                      subheader="Last 6 months performance"
                    />
                    <Divider />
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <RechartsTooltip />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="connections"
                            stroke="#1976d2"
                            strokeWidth={2}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                          />
                          <Line
                            type="monotone"
                            dataKey="engagements"
                            stroke="#7b1fa2"
                            strokeWidth={2}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </StyledCard>
                </Grid>

                <Grid item xs={12} md={4}>
                  <ProfileStrengthCard
                    profileData={profileData}
                    onEditProfile={() => navigate('/alumni/profile')}
                  />
                </Grid>
              </Grid>

              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <StyledCard>
                    <CardHeader
                      title="Recent Activity"
                      titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
                      action={
                        <Button
                          size="small"
                          color="primary"
                          endIcon={<OpenInNewIcon fontSize="small" />}
                        >
                          View All
                        </Button>
                      }
                    />
                    <Divider />
                    <List sx={{ p: 0 }}>
                      {recentActivities.map((activity, index) => (
                        <Box key={activity.id}>
                          <ListItem>
                            <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                              {activity.initials}
                            </Avatar>
                            <Box>
                              <Typography variant="subtitle2" fontWeight={600}>
                                {activity.name}
                              </Typography>
                              <Typography variant="body2" color="textSecondary">
                                {activity.action}
                              </Typography>
                              <Typography variant="caption" color="textSecondary">
                                {activity.time}
                              </Typography>
                            </Box>
                          </ListItem>
                          {index < recentActivities.length - 1 && <Divider component="li" />}
                        </Box>
                      ))}
                    </List>
                  </StyledCard>
                </Grid>
              </Grid>
            </Box>
          )}

          <Outlet />
        </Container>
      </Box>

      {/* ✅ FIXED: Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          elevation: 0,
          sx: {
            mt: 1.5,
            minWidth: 200,
            borderRadius: 2,
            boxShadow: 3,
            '& .MuiAvatar-root': {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem onClick={handleMyAccountClick}>
          <Avatar>{profileData.avatar}</Avatar> My Account
        </MenuItem>
        <MenuItem onClick={() => navigate('/alumni/profile')}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          Edit Profile
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* ✅ FIXED: Notifications Dialog */}
      <NotificationsDialog
        open={notificationsDialogOpen}
        notifications={notifications}
        onClose={() => setNotificationsDialogOpen(false)}
      />

      {/* ✅ FIXED: My Account Dialog */}
      <MyAccountDialog
        open={myAccountDialogOpen}
        profileData={profileData}
        onClose={() => setMyAccountDialogOpen(false)}
        onEditProfile={handleEditProfile}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AlumniDashboard;
