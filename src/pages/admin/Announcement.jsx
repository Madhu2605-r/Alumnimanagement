// src/pages/admin/Announcement.jsx
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
  Box, Paper, Typography, TextField, Button, Divider,
  FormControl, InputLabel, Select, MenuItem, Chip, Grid,
  Card, CardContent, CardActions, IconButton, Tooltip, Snackbar, Alert,
  Dialog, DialogTitle, DialogContent, DialogActions, CircularProgress,
  LinearProgress, Tab, Tabs, Badge, Switch, FormControlLabel
} from '@mui/material';
import {
  Send as SendIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Refresh as RefreshIcon,
  Download as DownloadIcon,
  Copy as CopyIcon,
  Visibility as VisibilityIcon,
  Cancel as CancelIcon,
  Mail as MailIcon,
  TrendingUp as TrendingIcon
} from '@mui/icons-material';

// ✅ Announcement Service
class AnnouncementService {
  static instance;

  constructor() {
    if (AnnouncementService.instance) {
      return AnnouncementService.instance;
    }
    AnnouncementService.instance = this;
  }

  static getInstance() {
    return new AnnouncementService();
  }

  // ✅ Get all announcements
  getAllAnnouncements() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            title: '🔧 System Maintenance Alert',
            message: 'The system will be down for planned maintenance on Friday, Nov 8th from 2:00 AM to 4:00 AM IST. All services will be temporarily unavailable. We apologize for any inconvenience.',
            target: 'all',
            priority: 'high',
            date: '2025-11-02T10:30:00',
            scheduledDate: null,
            status: 'sent',
            recipients: 1245,
            readCount: 892,
            views: 1120,
            createdBy: 'Admin'
          },
          {
            id: 2,
            title: '🎉 New Features Released',
            message: 'Exciting new features are now available! Check out our latest updates in the settings panel. New improvements include: Better search functionality, Improved profile management, Enhanced notifications.',
            target: 'active',
            priority: 'normal',
            date: '2025-10-30T09:15:00',
            scheduledDate: null,
            status: 'sent',
            recipients: 856,
            readCount: 654,
            views: 789,
            createdBy: 'Admin'
          },
          {
            id: 3,
            title: '📢 Important: Password Reset Required',
            message: 'For security reasons, we are requiring all users to reset their passwords. Please log in and update your password. This is a mandatory security update.',
            target: 'all',
            priority: 'urgent',
            date: '2025-10-25T14:45:00',
            scheduledDate: null,
            status: 'sent',
            recipients: 2100,
            readCount: 1756,
            views: 1950,
            createdBy: 'Admin'
          },
          {
            id: 4,
            title: '🎓 Career Fair Registration Open',
            message: 'Registration for the Annual Career Fair 2025 is now open! Join us on December 1st to meet top employers. Limited seats available.',
            target: 'students',
            priority: 'normal',
            date: '2025-10-20T08:00:00',
            scheduledDate: null,
            status: 'sent',
            recipients: 1500,
            readCount: 1200,
            views: 1350,
            createdBy: 'Admin'
          },
          {
            id: 5,
            title: '💼 Alumni Mentorship Program Launch',
            message: 'We are excited to launch our new Alumni Mentorship Program! Connect with successful alumni in your field. Applications are now open.',
            target: 'alumni',
            priority: 'normal',
            date: '2025-10-15T10:00:00',
            scheduledDate: null,
            status: 'sent',
            recipients: 850,
            readCount: 720,
            views: 810,
            createdBy: 'Admin'
          }
        ]);
      }, 500);
    });
  }

  // ✅ Send announcement
  async sendAnnouncement(announcementData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newAnnouncement = {
          id: Date.now(),
          ...announcementData,
          date: new Date().toISOString(),
          status: announcementData.scheduledDate ? 'scheduled' : 'sent',
          recipients: Math.floor(Math.random() * 2000) + 500,
          readCount: 0,
          views: 0,
          createdBy: 'Admin'
        };
        resolve(newAnnouncement);
      }, 1000);
    });
  }

  // ✅ Update announcement
  async updateAnnouncement(id, announcementData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ...announcementData, id, updated: true });
      }, 800);
    });
  }

  // ✅ Delete announcement
  async deleteAnnouncement(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ message: 'Announcement deleted', id });
      }, 500);
    });
  }

  // ✅ Export announcements
  exportToCSV(announcements) {
    const csv = [
      ['ID', 'Title', 'Target', 'Priority', 'Date', 'Recipients', 'Status'],
      ...announcements.map(a => [a.id, a.title, a.target, a.priority, a.date, a.recipients, a.status])
    ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `announcements-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
}

// ✅ Tab Panel Component
function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div hidden={value !== index} {...other}>
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
    </div>
  );
}

// ✅ Main Announcement Component
const Announcement = () => {
  const [tabValue, setTabValue] = useState(0);
  const [announcement, setAnnouncement] = useState({
    title: '',
    message: '',
    target: 'all',
    priority: 'normal',
    scheduledDate: '',
    enableEmail: true,
    enablePush: true
  });
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [openSnackbar, setOpenSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [viewDialog, setViewDialog] = useState({ open: false, announcement: null });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });

  const announcementService = useMemo(() => AnnouncementService.getInstance(), []);

  // ✅ Load announcements
  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    setLoading(true);
    try {
      const data = await announcementService.getAllAnnouncements();
      setAnnouncements(data.sort((a, b) => new Date(b.date) - new Date(a.date)));
    } catch (err) {
      showSnackbar('❌ Failed to load announcements', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = useCallback((message, severity = 'success') => {
    setOpenSnackbar({ open: true, message, severity });
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAnnouncement(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // ✅ Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!announcement.title.trim() || !announcement.message.trim()) {
      showSnackbar('⚠️ Please fill in all required fields', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      if (editingId) {
        await announcementService.updateAnnouncement(editingId, announcement);
        setAnnouncements(prev => prev.map(a => a.id === editingId ? { ...a, ...announcement } : a));
        showSnackbar('✅ Announcement updated successfully', 'success');
        setEditingId(null);
      } else {
        const newAnnouncement = await announcementService.sendAnnouncement(announcement);
        setAnnouncements(prev => [newAnnouncement, ...prev]);
        showSnackbar(
          announcement.scheduledDate 
            ? '✅ Announcement scheduled successfully' 
            : '✅ Announcement sent successfully',
          'success'
        );
      }

      // Reset form
      setAnnouncement({
        title: '',
        message: '',
        target: 'all',
        priority: 'normal',
        scheduledDate: '',
        enableEmail: true,
        enablePush: true
      });
    } catch (err) {
      showSnackbar('❌ Failed to send announcement', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Handle edit
  const handleEdit = (item) => {
    setAnnouncement({
      title: item.title,
      message: item.message,
      target: item.target,
      priority: item.priority,
      scheduledDate: item.scheduledDate || '',
      enableEmail: true,
      enablePush: true
    });
    setEditingId(item.id);
  };

  // ✅ Handle delete
  const confirmDelete = async () => {
    setSubmitting(true);
    try {
      await announcementService.deleteAnnouncement(deleteDialog.id);
      setAnnouncements(prev => prev.filter(a => a.id !== deleteDialog.id));
      showSnackbar('✅ Announcement deleted', 'success');
      setDeleteDialog({ open: false, id: null });
    } catch (err) {
      showSnackbar('❌ Failed to delete', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Calculate stats
  const stats = useMemo(() => {
    const sent = announcements.filter(a => a.status === 'sent');
    const totalRecipients = sent.reduce((sum, a) => sum + a.recipients, 0);
    const totalReads = sent.reduce((sum, a) => sum + a.readCount, 0);
    const avgReadRate = sent.length > 0 ? ((totalReads / totalRecipients) * 100).toFixed(1) : 0;

    return {
      sent: sent.length,
      scheduled: announcements.filter(a => a.status === 'scheduled').length,
      totalRecipients,
      avgReadRate
    };
  }, [announcements]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'error';
      case 'high': return 'warning';
      case 'normal': return 'info';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'urgent': return '🔴';
      case 'high': return '🟠';
      case 'normal': return '🔵';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return `Today at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    return date.toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const getTargetLabel = (target) => {
    const targets = {
      'all': '👥 All Users',
      'students': '👨‍🎓 Students',
      'alumni': '💼 Alumni',
      'admin': '🔐 Admin',
      'active': '✅ Active Users',
      'inactive': '⏸️ Inactive Users'
    };
    return targets[target] || target;
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold">📢 Announcements</Typography>
          <Typography variant="body2" color="text.secondary">Send system-wide notifications to users</Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button 
            startIcon={<RefreshIcon />}
            onClick={loadAnnouncements}
            disabled={loading}
          >
            Refresh
          </Button>
          <Button 
            startIcon={<DownloadIcon />}
            variant="outlined"
            onClick={() => announcementService.exportToCSV(announcements)}
          >
            Export
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, background: 'linear-gradient(135deg, #4caf50 0%, #4caf50 100%)' }}>
            <Typography color="white" variant="body2">✅ Sent</Typography>
            <Typography color="white" variant="h4">{stats.sent}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, background: 'linear-gradient(135deg, #ff9800 0%, #ff9800 100%)' }}>
            <Typography color="white" variant="body2">⏱️ Scheduled</Typography>
            <Typography color="white" variant="h4">{stats.scheduled}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, background: 'linear-gradient(135deg, #2196f3 0%, #2196f3 100%)' }}>
            <Typography color="white" variant="body2">👥 Total Recipients</Typography>
            <Typography color="white" variant="h4">{stats.totalRecipients.toLocaleString()}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, background: 'linear-gradient(135deg, #9c27b0 0%, #9c27b0 100%)' }}>
            <Typography color="white" variant="body2">📊 Read Rate</Typography>
            <Typography color="white" variant="h4">{stats.avgReadRate}%</Typography>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Create Announcement */}
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              {editingId ? '✏️ Edit Announcement' : '✍️ Create New Announcement'}
            </Typography>
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Title"
                name="title"
                value={announcement.title}
                onChange={handleChange}
                margin="normal"
                required
                placeholder="E.g., System Maintenance Alert"
                multiline
                rows={2}
              />
              
              <TextField
                fullWidth
                label="Message"
                name="message"
                value={announcement.message}
                onChange={handleChange}
                margin="normal"
                multiline
                rows={5}
                required
                placeholder="Enter your announcement message..."
              />
              
              <FormControl fullWidth margin="normal">
                <InputLabel>Target Audience</InputLabel>
                <Select
                  name="target"
                  value={announcement.target}
                  onChange={handleChange}
                  label="Target Audience"
                >
                  <MenuItem value="all">👥 All Users</MenuItem>
                  <MenuItem value="students">👨‍🎓 Students</MenuItem>
                  <MenuItem value="alumni">💼 Alumni</MenuItem>
                  <MenuItem value="admin">🔐 Admin</MenuItem>
                  <MenuItem value="active">✅ Active Users</MenuItem>
                  <MenuItem value="inactive">⏸️ Inactive Users</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth margin="normal">
                <InputLabel>Priority</InputLabel>
                <Select
                  name="priority"
                  value={announcement.priority}
                  onChange={handleChange}
                  label="Priority"
                >
                  <MenuItem value="low">🟢 Low</MenuItem>
                  <MenuItem value="normal">🔵 Normal</MenuItem>
                  <MenuItem value="high">🟠 High</MenuItem>
                  <MenuItem value="urgent">🔴 Urgent</MenuItem>
                </Select>
              </FormControl>

              <TextField
                fullWidth
                type="datetime-local"
                label="Schedule (Optional)"
                name="scheduledDate"
                value={announcement.scheduledDate}
                onChange={handleChange}
                margin="normal"
                InputLabelProps={{ shrink: true }}
                helperText="Leave empty to send immediately"
              />

              <Box sx={{ mt: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={announcement.enableEmail}
                      onChange={handleChange}
                      name="enableEmail"
                    />
                  }
                  label="📧 Send Email Notifications"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={announcement.enablePush}
                      onChange={handleChange}
                      name="enablePush"
                    />
                  }
                  label="🔔 Send Push Notifications"
                />
              </Box>

              <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
                {editingId && (
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setEditingId(null);
                      setAnnouncement({
                        title: '',
                        message: '',
                        target: 'all',
                        priority: 'normal',
                        scheduledDate: '',
                        enableEmail: true,
                        enablePush: true
                      });
                    }}
                  >
                    Cancel Edit
                  </Button>
                )}
                <Button
                  variant="outlined"
                  onClick={() => setAnnouncement({
                    title: '',
                    message: '',
                    target: 'all',
                    priority: 'normal',
                    scheduledDate: '',
                    enableEmail: true,
                    enablePush: true
                  })}
                >
                  Clear
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  startIcon={submitting ? <CircularProgress size={20} /> : <SendIcon />}
                  disabled={submitting}
                >
                  {editingId ? 'Update' : 'Send'}
                </Button>
              </Box>
            </form>
          </Paper>
        </Grid>
        
        {/* Announcements List */}
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 3, maxHeight: '80vh', overflow: 'auto' }}>
            <Typography variant="h6" gutterBottom>📋 All Announcements</Typography>
            
            {announcements.length === 0 ? (
              <Alert severity="info">No announcements yet. Create your first announcement above.</Alert>
            ) : (
              <Box>
                {announcements.map((item) => (
                  <Card key={item.id} variant="outlined" sx={{ mb: 2, '&:hover': { boxShadow: 2 } }}>
                    <CardContent>
                      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                        <Box flex={1}>
                          <Box display="flex" alignItems="center" gap={1} mb={1}>
                            <Typography variant="subtitle1" fontWeight="bold">
                              {getPriorityIcon(item.priority)} {item.title}
                            </Typography>
                            <Chip
                              label={item.priority.toUpperCase()}
                              size="small"
                              color={getPriorityColor(item.priority)}
                              variant="filled"
                            />
                            <Chip
                              label={item.status === 'scheduled' ? '⏱️ Scheduled' : '✅ Sent'}
                              size="small"
                              color={item.status === 'scheduled' ? 'warning' : 'success'}
                            />
                          </Box>

                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1, display: '-webkit-box', overflow: 'hidden', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2 }}>
                            {item.message}
                          </Typography>

                          <Box display="flex" flexWrap="wrap" gap={1} mt={2}>
                            <Chip
                              icon={<ScheduleIcon fontSize="small" />}
                              label={formatDate(item.date)}
                              size="small"
                              variant="outlined"
                            />
                            <Chip
                              icon={<MailIcon fontSize="small" />}
                              label={getTargetLabel(item.target)}
                              size="small"
                              variant="outlined"
                            />
                            <Chip
                              icon={<CheckCircleIcon fontSize="small" />}
                              label={`${item.recipients} recipients`}
                              size="small"
                              color="primary"
                            />
                            <Chip
                              icon={<TrendingIcon fontSize="small" />}
                              label={`${item.readCount} reads`}
                              size="small"
                            />
                          </Box>
                        </Box>

                        <Box display="flex" flexDirection="column" gap={1}>
                          <Tooltip title="View Details">
                            <IconButton 
                              size="small"
                              onClick={() => setViewDialog({ open: true, announcement: item })}
                            >
                              <VisibilityIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Edit">
                            <IconButton 
                              size="small"
                              onClick={() => handleEdit(item)}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton 
                              size="small" 
                              color="error"
                              onClick={() => setDeleteDialog({ open: true, id: item.id })}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* View Details Dialog */}
      <Dialog open={viewDialog.open} onClose={() => setViewDialog({ open: false, announcement: null })} maxWidth="sm" fullWidth>
        {viewDialog.announcement && (
          <>
            <DialogTitle>{viewDialog.announcement.title}</DialogTitle>
            <DialogContent>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>Message:</Typography>
                <Typography variant="body2" paragraph sx={{ whiteSpace: 'pre-wrap' }}>
                  {viewDialog.announcement.message}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">Target Audience</Typography>
                    <Typography variant="body2">{getTargetLabel(viewDialog.announcement.target)}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">Priority</Typography>
                    <Typography variant="body2">{getPriorityIcon(viewDialog.announcement.priority)} {viewDialog.announcement.priority.toUpperCase()}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">Recipients</Typography>
                    <Typography variant="body2">{viewDialog.announcement.recipients.toLocaleString()}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">Reads</Typography>
                    <Typography variant="body2">{viewDialog.announcement.readCount.toLocaleString()} ({((viewDialog.announcement.readCount / viewDialog.announcement.recipients) * 100).toFixed(1)}%)</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">Status</Typography>
                    <Chip label={viewDialog.announcement.status === 'scheduled' ? '⏱️ Scheduled' : '✅ Sent'} size="small" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">Date</Typography>
                    <Typography variant="body2">{formatDate(viewDialog.announcement.date)}</Typography>
                  </Grid>
                </Grid>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setViewDialog({ open: false, announcement: null })}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, id: null })}>
        <DialogTitle>❌ Delete Announcement?</DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mt: 2 }}>
            This action cannot be undone.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, id: null })}>Cancel</Button>
          <Button 
            variant="contained" 
            color="error"
            onClick={confirmDelete}
            disabled={submitting}
          >
            {submitting ? <CircularProgress size={20} /> : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={openSnackbar.open}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar({ ...openSnackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          severity={openSnackbar.severity}
          onClose={() => setOpenSnackbar({ ...openSnackbar, open: false })}
        >
          {openSnackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Announcement;
