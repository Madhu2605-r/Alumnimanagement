// src/pages/admin/Settings.jsx
import React, { useState, useCallback, useMemo } from 'react';
import { 
  Box, 
  Tabs, 
  Tab, 
  Typography, 
  Paper, 
  TextField, 
  Button, 
  Switch, 
  FormControlLabel, 
  Divider, 
  Avatar,
  IconButton,
  InputAdornment,
  Grid,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Chip,
  Card,
  CardContent
} from '@mui/material';
import {
  Person as ProfileIcon,
  Security as SecurityIcon,
  Notifications as NotificationsIcon,
  Settings as SystemSettingsIcon,
  Edit as EditIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  CheckCircle as CheckCircleIcon,
  CloudUpload as CloudUploadIcon,
  Delete as DeleteIcon,
  Logout as LogoutIcon,
  Warning as WarningIcon,
  GetApp as GetAppIcon
} from '@mui/icons-material';

// ✅ Settings Service Class
class SettingsService {
  static instance;

  constructor() {
    if (SettingsService.instance) {
      return SettingsService.instance;
    }
    SettingsService.instance = this;
  }

  static getInstance() {
    return new SettingsService();
  }

  // ✅ Get user settings from localStorage
  getUserSettings() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return {
      profile: {
        name: user.name || 'John Doe',
        email: user.email || 'john.doe@example.com',
        phone: user.phone || '+91 9876543210',
        department: user.department || 'Computer Science',
        position: user.role === 'admin' ? 'Administrator' : 'User',
        avatar: user.avatar || 'JD'
      },
      preferences: JSON.parse(localStorage.getItem('preferences') || JSON.stringify({
        theme: 'light',
        language: 'en',
        timezone: 'UTC+05:30',
        itemsPerPage: 10
      })),
      notifications: JSON.parse(localStorage.getItem('notifications') || JSON.stringify({
        emailNotifications: true,
        pushNotifications: true,
        jobApprovals: true,
        eventApprovals: true,
        announcements: true
      }))
    };
  }

  // ✅ Update profile
  async updateProfile(profileData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const updated = { ...user, ...profileData };
        localStorage.setItem('user', JSON.stringify(updated));
        resolve(updated);
      }, 1000);
    });
  }

  // ✅ Change password
  async changePassword(currentPassword, newPassword) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user.password !== currentPassword) {
          reject(new Error('Current password is incorrect'));
        } else if (newPassword.length < 8) {
          reject(new Error('Password must be at least 8 characters'));
        } else {
          user.password = newPassword;
          localStorage.setItem('user', JSON.stringify(user));
          resolve({ message: 'Password changed successfully' });
        }
      }, 1000);
    });
  }

  // ✅ Update preferences
  updatePreferences(preferences) {
    localStorage.setItem('preferences', JSON.stringify(preferences));
    return Promise.resolve(preferences);
  }

  // ✅ Update notifications
  updateNotifications(notifications) {
    localStorage.setItem('notifications', JSON.stringify(notifications));
    return Promise.resolve(notifications);
  }

  // ✅ Get active sessions
  getActiveSessions() {
    return Promise.resolve([
      {
        id: 1,
        browser: 'Chrome',
        os: 'Windows 10',
        device: 'Desktop',
        ipAddress: '192.168.1.100',
        lastActive: '5 minutes ago',
        current: true
      },
      {
        id: 2,
        browser: 'Firefox',
        os: 'macOS',
        device: 'Laptop',
        ipAddress: '192.168.1.101',
        lastActive: '2 hours ago',
        current: false
      },
      {
        id: 3,
        browser: 'Safari',
        os: 'iOS',
        device: 'iPhone',
        ipAddress: '192.168.1.102',
        lastActive: '1 day ago',
        current: false
      }
    ]);
  }

  // ✅ Sign out session
  signOutSession(sessionId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ message: `Session ${sessionId} signed out` });
      }, 500);
    });
  }

  // ✅ Download user data
  downloadUserData() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const data = {
      profile: user,
      preferences: JSON.parse(localStorage.getItem('preferences') || '{}'),
      timestamp: new Date().toISOString()
    };
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `user-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    return Promise.resolve();
  }

  // ✅ Delete account
  deleteAccount() {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem('user');
        localStorage.removeItem('preferences');
        localStorage.removeItem('notifications');
        resolve({ message: 'Account deleted successfully' });
      }, 1000);
    });
  }
}

// ✅ Tab Panel Component
function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`settings-tabpanel-${index}`}
      aria-labelledby={`settings-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `settings-tab-${index}`,
    'aria-controls': `settings-tabpanel-${index}`,
  };
}

// ✅ Main Settings Component
const Settings = () => {
  const [tabValue, setTabValue] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeSessions, setActiveSessions] = useState([]);
  
  const settingsService = useMemo(() => SettingsService.getInstance(), []);
  const initialSettings = useMemo(() => settingsService.getUserSettings(), [settingsService]);

  const [profileData, setProfileData] = useState(initialSettings.profile);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [preferences, setPreferences] = useState(initialSettings.preferences);
  const [notifications, setNotifications] = useState(initialSettings.notifications);

  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [dialogs, setDialogs] = useState({
    deleteAccount: false,
    signOutSession: { open: false, sessionId: null }
  });

  // ✅ Fetch active sessions on mount
  React.useEffect(() => {
    loadActiveSessions();
  }, []);

  const loadActiveSessions = async () => {
    try {
      const sessions = await settingsService.getActiveSessions();
      setActiveSessions(sessions);
    } catch (err) {
      showSnackbar('Failed to load sessions', 'error');
    }
  };

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setEditMode(false);
  };

  // ✅ Profile handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      await settingsService.updateProfile(profileData);
      showSnackbar('✅ Profile updated successfully', 'success');
      setEditMode(false);
    } catch (err) {
      showSnackbar('❌ Failed to update profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleProfileCancel = () => {
    setProfileData(initialSettings.profile);
    setEditMode(false);
  };

  // ✅ Password handlers
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showSnackbar('❌ Passwords do not match', 'error');
      return;
    }

    setLoading(true);
    try {
      await settingsService.changePassword(
        passwordData.currentPassword,
        passwordData.newPassword
      );
      showSnackbar('✅ Password changed successfully', 'success');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (err) {
      showSnackbar(`❌ ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Session handlers
  const handleSignOutSession = async () => {
    setLoading(true);
    try {
      await settingsService.signOutSession(dialogs.signOutSession.sessionId);
      showSnackbar('✅ Session signed out', 'success');
      setActiveSessions(prev => prev.filter(s => s.id !== dialogs.signOutSession.sessionId));
      setDialogs(prev => ({ ...prev, signOutSession: { open: false, sessionId: null } }));
    } catch (err) {
      showSnackbar('❌ Failed to sign out session', 'error');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Notification handlers
  const handleNotificationChange = (event) => {
    const updated = {
      ...notifications,
      [event.target.name]: event.target.checked,
    };
    setNotifications(updated);
  };

  const handleSaveNotifications = async () => {
    setLoading(true);
    try {
      await settingsService.updateNotifications(notifications);
      showSnackbar('✅ Notification preferences saved', 'success');
    } catch (err) {
      showSnackbar('❌ Failed to save preferences', 'error');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Preferences handlers
  const handlePreferenceChange = (event) => {
    const { name, value } = event.target;
    setPreferences(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSavePreferences = async () => {
    setLoading(true);
    try {
      await settingsService.updatePreferences(preferences);
      showSnackbar('✅ System preferences saved', 'success');
    } catch (err) {
      showSnackbar('❌ Failed to save preferences', 'error');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Data handlers
  const handleDownloadData = async () => {
    setLoading(true);
    try {
      await settingsService.downloadUserData();
      showSnackbar('✅ Data downloaded successfully', 'success');
    } catch (err) {
      showSnackbar('❌ Failed to download data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setLoading(true);
    try {
      await settingsService.deleteAccount();
      showSnackbar('✅ Account deleted. Redirecting...', 'success');
      setTimeout(() => {
        window.location.href = '/login';
      }, 2000);
    } catch (err) {
      showSnackbar('❌ Failed to delete account', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold">⚙️ Settings</Typography>
          <Typography variant="body2" color="text.secondary">Manage your account and preferences</Typography>
        </Box>
      </Box>
      
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange} 
          aria-label="settings tabs"
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab icon={<ProfileIcon />} label="Profile" {...a11yProps(0)} />
          <Tab icon={<SecurityIcon />} label="Security" {...a11yProps(1)} />
          <Tab icon={<NotificationsIcon />} label="Notifications" {...a11yProps(2)} />
          <Tab icon={<SystemSettingsIcon />} label="Preferences" {...a11yProps(3)} />
        </Tabs>
      </Box>

      <Paper elevation={3} sx={{ mt: 3 }}>
        {/* Profile Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6">👤 Profile Information</Typography>
            {!editMode ? (
              <Button 
                variant="contained" 
                startIcon={<EditIcon />}
                onClick={() => setEditMode(true)}
              >
                Edit Profile
              </Button>
            ) : (
              <Box>
                <Button 
                  variant="contained" 
                  color="success" 
                  startIcon={<SaveIcon />}
                  onClick={handleSaveProfile}
                  disabled={loading}
                  sx={{ mr: 1 }}
                >
                  {loading ? <CircularProgress size={20} /> : 'Save'}
                </Button>
                <Button 
                  variant="outlined" 
                  startIcon={<CancelIcon />}
                  onClick={handleProfileCancel}
                  disabled={loading}
                >
                  Cancel
                </Button>
              </Box>
            )}
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Avatar
                  alt={profileData.name}
                  sx={{ width: 150, height: 150, mb: 2, bgcolor: '#3f51b5', fontSize: '3rem' }}
                >
                  {profileData.avatar}
                </Avatar>
                <Button 
                  variant="outlined" 
                  component="label" 
                  disabled={!editMode || loading}
                  startIcon={<CloudUploadIcon />}
                >
                  Upload Photo
                  <input type="file" hidden accept="image/*" />
                </Button>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                  JPG, PNG or GIF (MAX 5MB)
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={8}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={profileData.name}
                    onChange={handleInputChange}
                    disabled={!editMode}
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={profileData.email}
                    onChange={handleInputChange}
                    disabled={!editMode}
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone"
                    name="phone"
                    value={profileData.phone}
                    onChange={handleInputChange}
                    disabled={!editMode}
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Department"
                    name="department"
                    value={profileData.department}
                    onChange={handleInputChange}
                    disabled={!editMode}
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Position"
                    name="position"
                    value={profileData.position}
                    onChange={handleInputChange}
                    disabled={!editMode}
                    variant="outlined"
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Security Tab */}
        <TabPanel value={tabValue} index={1}>
          {/* Change Password Section */}
          <Typography variant="h6" gutterBottom>🔐 Change Password</Typography>
          <Alert severity="info" sx={{ mb: 2 }}>
            Use a strong password with at least 8 characters, including uppercase, lowercase, and numbers.
          </Alert>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Current Password"
                name="currentPassword"
                type={showPassword ? 'text' : 'password'}
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                disabled={loading}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        disabled={loading}
                      >
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="New Password"
                name="newPassword"
                type={showPassword ? 'text' : 'password'}
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                disabled={loading}
                helperText="Must be at least 8 characters long"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Confirm New Password"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                disabled={loading}
                error={passwordData.newPassword !== passwordData.confirmPassword && passwordData.confirmPassword !== ''}
                helperText={passwordData.newPassword !== passwordData.confirmPassword && passwordData.confirmPassword !== '' ? 'Passwords do not match' : ''}
              />
            </Grid>
          </Grid>

          <Box sx={{ mt: 3 }}>
            <Button 
              variant="contained" 
              color="primary"
              onClick={handleChangePassword}
              disabled={!passwordData.currentPassword || !passwordData.newPassword || passwordData.newPassword !== passwordData.confirmPassword || loading}
              startIcon={loading ? <CircularProgress size={20} /> : <SecurityIcon />}
            >
              {loading ? 'Updating...' : 'Update Password'}
            </Button>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Active Sessions */}
          <Typography variant="h6" gutterBottom>📱 Active Sessions</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Manage your active sessions and sign out from other devices
          </Typography>

          <List sx={{ bgcolor: 'background.paper' }}>
            {activeSessions.map((session) => (
              <Card key={session.id} sx={{ mb: 2 }}>
                <ListItem>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {session.browser} on {session.os}
                        {session.current && <Chip label="Current" size="small" color="success" />}
                      </Box>
                    }
                    secondary={
                      <Box sx={{ mt: 1 }}>
                        <Typography variant="caption" display="block">🖥️ Device: {session.device}</Typography>
                        <Typography variant="caption" display="block">🌐 IP: {session.ipAddress}</Typography>
                        <Typography variant="caption" display="block">⏱️ Last active: {session.lastActive}</Typography>
                      </Box>
                    }
                  />
                  <ListItemSecondaryAction>
                    <Button 
                      size="small"
                      color="error" 
                      startIcon={<LogoutIcon />}
                      onClick={() => setDialogs(prev => ({ ...prev, signOutSession: { open: true, sessionId: session.id } }))}
                      disabled={session.current || loading}
                    >
                      Sign out
                    </Button>
                  </ListItemSecondaryAction>
                </ListItem>
              </Card>
            ))}
          </List>
        </TabPanel>

        {/* Notifications Tab */}
        <TabPanel value={tabValue} index={2}>
          <Typography variant="h6" gutterBottom>🔔 Notification Preferences</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Control how you receive notifications
          </Typography>

          <Box sx={{ maxWidth: 600 }}>
            <Card sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1 }}>Notification Channels</Typography>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.emailNotifications}
                    onChange={handleNotificationChange}
                    name="emailNotifications"
                    disabled={loading}
                  />
                }
                label="📧 Email Notifications"
              />
              <FormHelperText>Receive important updates via email</FormHelperText>

              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.pushNotifications}
                    onChange={handleNotificationChange}
                    name="pushNotifications"
                    disabled={loading}
                  />
                }
                label="🔔 Push Notifications"
                sx={{ mt: 2, display: 'block' }}
              />
              <FormHelperText>Receive browser notifications</FormHelperText>
            </Card>

            <Card sx={{ p: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 2 }}>Notification Types</Typography>

              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.jobApprovals}
                    onChange={handleNotificationChange}
                    name="jobApprovals"
                    disabled={loading}
                  />
                }
                label="💼 Job Posting Approvals"
              />
              <FormHelperText>When new job postings need approval</FormHelperText>

              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.eventApprovals}
                    onChange={handleNotificationChange}
                    name="eventApprovals"
                    disabled={loading}
                  />
                }
                label="📅 Event Approvals"
                sx={{ mt: 2, display: 'block' }}
              />
              <FormHelperText>When new events need approval</FormHelperText>

              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.announcements}
                    onChange={handleNotificationChange}
                    name="announcements"
                    disabled={loading}
                  />
                }
                label="📢 System Announcements"
                sx={{ mt: 2, display: 'block' }}
              />
              <FormHelperText>Important system notifications</FormHelperText>
            </Card>

            <Box sx={{ mt: 3 }}>
              <Button 
                variant="contained" 
                color="primary"
                onClick={handleSaveNotifications}
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} /> : <SaveIcon />}
              >
                {loading ? 'Saving...' : 'Save Preferences'}
              </Button>
            </Box>
          </Box>
        </TabPanel>

        {/* System Preferences Tab */}
        <TabPanel value={tabValue} index={3}>
          <Typography variant="h6" gutterBottom>⚙️ System Preferences</Typography>
          
          <Grid container spacing={3} sx={{ maxWidth: 800, mb: 4 }}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Theme</InputLabel>
                <Select
                  value={preferences.theme}
                  label="Theme"
                  name="theme"
                  onChange={handlePreferenceChange}
                  disabled={loading}
                >
                  <MenuItem value="light">☀️ Light</MenuItem>
                  <MenuItem value="dark">🌙 Dark</MenuItem>
                  <MenuItem value="system">💻 System Default</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Language</InputLabel>
                <Select
                  value={preferences.language}
                  label="Language"
                  name="language"
                  onChange={handlePreferenceChange}
                  disabled={loading}
                >
                  <MenuItem value="en">🇺🇸 English</MenuItem>
                  <MenuItem value="es">🇪🇸 Español</MenuItem>
                  <MenuItem value="fr">🇫🇷 Français</MenuItem>
                  <MenuItem value="de">🇩🇪 Deutsch</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Timezone</InputLabel>
                <Select
                  value={preferences.timezone}
                  label="Timezone"
                  name="timezone"
                  onChange={handlePreferenceChange}
                  disabled={loading}
                >
                  <MenuItem value="UTC+05:30">🇮🇳 IST (UTC+05:30)</MenuItem>
                  <MenuItem value="UTC+00:00">🇬🇧 GMT (UTC+00:00)</MenuItem>
                  <MenuItem value="UTC-05:00">🇺🇸 EST (UTC-05:00)</MenuItem>
                  <MenuItem value="UTC-08:00">🇺🇸 PST (UTC-08:00)</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Items per page</InputLabel>
                <Select
                  value={preferences.itemsPerPage}
                  label="Items per page"
                  name="itemsPerPage"
                  onChange={handlePreferenceChange}
                  disabled={loading}
                >
                  <MenuItem value={5}>5</MenuItem>
                  <MenuItem value={10}>10</MenuItem>
                  <MenuItem value={25}>25</MenuItem>
                  <MenuItem value={50}>50</MenuItem>
                  <MenuItem value={100}>100</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <Button 
            variant="contained" 
            color="primary"
            onClick={handleSavePreferences}
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : <SaveIcon />}
            sx={{ mb: 4 }}
          >
            {loading ? 'Saving...' : 'Save Preferences'}
          </Button>

          <Divider sx={{ my: 4 }} />

          {/* Data & Privacy */}
          <Typography variant="h6" gutterBottom>🔒 Data & Privacy</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Download your personal data or delete your account permanently
          </Typography>

          <Alert severity="warning" icon={<WarningIcon />} sx={{ mb: 2 }}>
            These actions are irreversible. Please proceed with caution.
          </Alert>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button 
              variant="outlined" 
              color="primary"
              startIcon={<GetAppIcon />}
              onClick={handleDownloadData}
              disabled={loading}
            >
              Download My Data
            </Button>
            <Button 
              variant="outlined" 
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => setDialogs(prev => ({ ...prev, deleteAccount: true }))}
              disabled={loading}
            >
              Delete Account
            </Button>
          </Box>
        </TabPanel>
      </Paper>

      {/* Dialogs */}
      {/* Sign Out Session Dialog */}
      <Dialog 
        open={dialogs.signOutSession.open} 
        onClose={() => setDialogs(prev => ({ ...prev, signOutSession: { open: false, sessionId: null } }))}
      >
        <DialogTitle>⚠️ Sign Out Session</DialogTitle>
        <DialogContent>
          <Typography sx={{ mt: 2 }}>
            Are you sure you want to sign out this session? You'll need to log in again on that device.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogs(prev => ({ ...prev, signOutSession: { open: false, sessionId: null } }))}>
            Cancel
          </Button>
          <Button 
            variant="contained" 
            color="error"
            onClick={handleSignOutSession}
            disabled={loading}
          >
            {loading ? <CircularProgress size={20} /> : 'Sign Out'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Account Dialog */}
      <Dialog 
        open={dialogs.deleteAccount} 
        onClose={() => setDialogs(prev => ({ ...prev, deleteAccount: false }))}
      >
        <DialogTitle>🗑️ Delete Account Permanently</DialogTitle>
        <DialogContent>
          <Alert severity="error" sx={{ mb: 2 }}>
            <strong>Warning:</strong> This action cannot be undone. All your data will be deleted.
          </Alert>
          <Typography>
            Type <strong>DELETE MY ACCOUNT</strong> to confirm:
          </Typography>
          <TextField
            fullWidth
            placeholder="DELETE MY ACCOUNT"
            sx={{ mt: 2 }}
            id="delete-confirm"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogs(prev => ({ ...prev, deleteAccount: false }))}>
            Cancel
          </Button>
          <Button 
            variant="contained" 
            color="error"
            onClick={() => {
              const input = document.getElementById('delete-confirm');
              if (input?.value === 'DELETE MY ACCOUNT') {
                handleDeleteAccount();
              } else {
                showSnackbar('Please type the confirmation text', 'error');
              }
            }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={20} /> : 'Delete Account'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default Settings;
