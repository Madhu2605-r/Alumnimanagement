// src/pages/admin/EventApproval.jsx
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
  Box, Paper, Typography, Button, Chip, Divider,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, InputAdornment,
  Grid, Card, CardContent, Alert, Snackbar, CircularProgress, Tab, Tabs,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Avatar, FormControl, InputLabel, Select, MenuItem, Rating
} from '@mui/material';
import {
  Event as EventIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  Visibility as VisibilityIcon,
  Search as SearchIcon,
  LocationOn as LocationIcon,
  CalendarToday as CalendarIcon,
  Person as PersonIcon,
  Refresh as RefreshIcon,
  Download as DownloadIcon,
  People as PeopleIcon,
  AccessTime as AccessTimeIcon,
  Category as CategoryIcon,
  Description as DescriptionIcon,
  Flag as FlagIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';

// ✅ Event Approval Service
class EventApprovalService {
  static instance;

  constructor() {
    if (EventApprovalService.instance) {
      return EventApprovalService.instance;
    }
    EventApprovalService.instance = this;
  }

  static getInstance() {
    return new EventApprovalService();
  }

  // ✅ Get pending events
  getPendingEvents() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            title: 'Alumni Networking Summit 2025',
            organizer: 'Alumni Association',
            organizerEmail: 'alumni@example.com',
            date: '2025-12-15T18:00:00',
            endDate: '2025-12-15T22:00:00',
            location: 'Main Auditorium, University Campus',
            description: 'Annual alumni meetup with networking sessions, guest speakers from leading tech companies, and career development workshops. Perfect opportunity to reconnect with batch mates and explore new opportunities.',
            maxAttendees: 200,
            registeredAttendees: 0,
            status: 'pending',
            type: 'Networking',
            category: 'Professional Development',
            image: '/images/event1.jpg',
            agenda: [
              { time: '6:00 PM', activity: 'Registration & Welcome Drinks' },
              { time: '6:30 PM', activity: 'Keynote Speech by CEO' },
              { time: '7:15 PM', activity: 'Networking Breakout Sessions' },
              { time: '8:30 PM', activity: 'Dinner & Closing Remarks' }
            ],
            speakers: [
              { name: 'John CEO', company: 'Tech Corp', role: 'CEO' },
              { name: 'Sarah CTO', company: 'Innovation Labs', role: 'CTO' }
            ],
            budget: '$5,000',
            foodProvided: true,
            certificateProvided: false,
            createdBy: 'John Doe',
            createdDate: '2025-11-01',
            eventQuality: 'excellent',
            relevance: 9
          },
          {
            id: 2,
            title: 'Technical Workshop: Web Development',
            organizer: 'Tech Club',
            organizerEmail: 'tech@example.com',
            date: '2025-11-20T14:00:00',
            endDate: '2025-11-20T17:00:00',
            location: 'Lab Building, Room 301',
            description: 'Hands-on workshop on modern web development using React and Node.js. Led by industry experts.',
            maxAttendees: 50,
            registeredAttendees: 0,
            status: 'pending',
            type: 'Workshop',
            category: 'Skill Development',
            image: '/images/event2.jpg',
            agenda: [
              { time: '2:00 PM', activity: 'Introduction to React' },
              { time: '2:45 PM', activity: 'Live Coding Demo' },
              { time: '3:30 PM', activity: 'Hands-on Coding Session' }
            ],
            speakers: [
              { name: 'Mike Developer', company: 'Tech Corp', role: 'Senior Developer' }
            ],
            budget: '$1,000',
            foodProvided: false,
            certificateProvided: true,
            createdBy: 'Jane Smith',
            createdDate: '2025-11-02',
            eventQuality: 'good',
            relevance: 8
          },
          {
            id: 3,
            title: 'Career Fair 2025',
            organizer: 'Placement Cell',
            organizerEmail: 'placement@example.com',
            date: '2025-12-01T10:00:00',
            endDate: '2025-12-01T16:00:00',
            location: 'Convention Center',
            description: 'Largest career fair of the year with 50+ companies recruiting graduates.',
            maxAttendees: 500,
            registeredAttendees: 0,
            status: 'pending',
            type: 'Career Fair',
            category: 'Job Opportunities',
            image: '/images/event3.jpg',
            agenda: [
              { time: '10:00 AM', activity: 'Registration' },
              { time: '10:30 AM', activity: 'Opening Ceremony' },
              { time: '11:00 AM', activity: 'Company Presentations' },
              { time: '2:00 PM', activity: 'One-on-One Interviews' }
            ],
            speakers: [],
            budget: '$15,000',
            foodProvided: true,
            certificateProvided: false,
            createdBy: 'Bob Wilson',
            createdDate: '2025-10-28',
            eventQuality: 'excellent',
            relevance: 10
          }
        ]);
      }, 500);
    });
  }

  // ✅ Get approved events
  getApprovedEvents() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 101,
            title: 'Alumni Basketball Tournament',
            organizer: 'Sports Club',
            date: '2025-11-10T16:00:00',
            status: 'approved',
            approvedDate: '2025-11-01',
            approvedBy: 'Admin',
            registeredAttendees: 45,
            maxAttendees: 100
          }
        ]);
      }, 500);
    });
  }

  // ✅ Get rejected events
  getRejectedEvents() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 201,
            title: 'Off-Campus Party',
            organizer: 'Student Group',
            status: 'rejected',
            rejectedDate: '2025-10-25',
            rejectionReason: 'Event not aligned with university values and proper safety protocols not provided'
          }
        ]);
      }, 500);
    });
  }

  // ✅ Approve event
  async approveEvent(eventId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Event ${eventId} approved`);
        resolve({ message: 'Event approved successfully', eventId });
      }, 1000);
    });
  }

  // ✅ Reject event
  async rejectEvent(eventId, reason) {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Event ${eventId} rejected. Reason: ${reason}`);
        resolve({ message: 'Event rejected successfully', eventId });
      }, 1000);
    });
  }

  // ✅ Export events
  exportEventsToCSV(events) {
    const csv = [
      ['ID', 'Title', 'Organizer', 'Date', 'Location', 'Max Attendees', 'Type', 'Status'],
      ...events.map(e => [e.id, e.title, e.organizer, e.date, e.location, e.maxAttendees, e.type, e.status])
    ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `events-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
}

// ✅ Tab Panel Component
function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`event-approval-tabpanel-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
    </div>
  );
}

// ✅ Main Event Approval Component
const EventApproval = () => {
  const [tabValue, setTabValue] = useState(0);
  const [pendingEvents, setPendingEvents] = useState([]);
  const [approvedEvents, setApprovedEvents] = useState([]);
  const [rejectedEvents, setRejectedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [actionLoading, setActionLoading] = useState(false);

  const eventService = useMemo(() => EventApprovalService.getInstance(), []);

  // ✅ Load events on mount
  useEffect(() => {
    loadAllEvents();
  }, []);

  const loadAllEvents = async () => {
    setLoading(true);
    try {
      const [pending, approved, rejected] = await Promise.all([
        eventService.getPendingEvents(),
        eventService.getApprovedEvents(),
        eventService.getRejectedEvents()
      ]);
      setPendingEvents(pending);
      setApprovedEvents(approved);
      setRejectedEvents(rejected);
    } catch (err) {
      showSnackbar('❌ Failed to load events', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  // ✅ Handle approve
  const handleApprove = async (eventId) => {
    setActionLoading(true);
    try {
      await eventService.approveEvent(eventId);
      setPendingEvents(prev => prev.filter(e => e.id !== eventId));
      setSelectedEvent(null);
      showSnackbar('✅ Event approved successfully', 'success');
    } catch (err) {
      showSnackbar('❌ Failed to approve event', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  // ✅ Handle reject
  const handleReject = async () => {
    if (!rejectReason.trim()) {
      showSnackbar('⚠️ Please provide a rejection reason', 'warning');
      return;
    }

    setActionLoading(true);
    try {
      await eventService.rejectEvent(selectedEvent.id, rejectReason);
      setPendingEvents(prev => prev.filter(e => e.id !== selectedEvent.id));
      setRejectDialogOpen(false);
      setSelectedEvent(null);
      setRejectReason('');
      showSnackbar('✅ Event rejected successfully', 'success');
    } catch (err) {
      showSnackbar('❌ Failed to reject event', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  // ✅ Filter and search events
  const filteredEvents = useMemo(() => {
    return pendingEvents.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.organizer.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || event.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [pendingEvents, searchTerm, filterType]);

  // ✅ Calculate stats
  const stats = useMemo(() => ({
    pending: pendingEvents.length,
    approved: approvedEvents.length,
    rejected: rejectedEvents.length,
    totalAttendees: approvedEvents.reduce((sum, e) => sum + e.registeredAttendees, 0),
    avgRelevance: pendingEvents.length > 0 
      ? (pendingEvents.reduce((sum, e) => sum + (e.relevance || 0), 0) / pendingEvents.length).toFixed(1)
      : 0
  }), [pendingEvents, approvedEvents, rejectedEvents]);

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getDaysDifference = (dateString) => {
    const eventDate = new Date(dateString);
    const today = new Date();
    const diffTime = eventDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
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
          <Typography variant="h4" fontWeight="bold">📅 Event Approval Management</Typography>
          <Typography variant="body2" color="text.secondary">Review and approve campus events</Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button 
            startIcon={<RefreshIcon />}
            onClick={loadAllEvents}
            disabled={loading}
          >
            Refresh
          </Button>
          <Button 
            startIcon={<DownloadIcon />}
            variant="outlined"
            onClick={() => eventService.exportEventsToCSV(filteredEvents)}
          >
            Export
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #ff9800 0%, #ff9800 100%)' }}>
            <CardContent>
              <Typography color="white" variant="body2">⏳ Pending</Typography>
              <Typography color="white" variant="h4">{stats.pending}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #4caf50 0%, #4caf50 100%)' }}>
            <CardContent>
              <Typography color="white" variant="body2">✅ Approved</Typography>
              <Typography color="white" variant="h4">{stats.approved}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #f44336 0%, #f44336 100%)' }}>
            <CardContent>
              <Typography color="white" variant="body2">❌ Rejected</Typography>
              <Typography color="white" variant="h4">{stats.rejected}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #2196f3 0%, #2196f3 100%)' }}>
            <CardContent>
              <Typography color="white" variant="body2">⭐ Avg Relevance</Typography>
              <Typography color="white" variant="h4">{stats.avgRelevance}/10</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Paper elevation={2}>
        <Tabs 
          value={tabValue} 
          onChange={(e, val) => setTabValue(val)}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label={`📋 Pending (${stats.pending})`} />
          <Tab label={`✅ Approved (${stats.approved})`} />
          <Tab label={`❌ Rejected (${stats.rejected})`} />
        </Tabs>

        {/* Pending Events Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ mb: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={8}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="🔍 Search by event title or organizer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <FormControl fullWidth size="small">
                  <InputLabel>Event Type</InputLabel>
                  <Select
                    value={filterType}
                    label="Event Type"
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <MenuItem value="all">All Events</MenuItem>
                    <MenuItem value="Networking">🤝 Networking</MenuItem>
                    <MenuItem value="Workshop">🛠️ Workshop</MenuItem>
                    <MenuItem value="Career Fair">💼 Career Fair</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>

          {filteredEvents.length === 0 ? (
            <Alert severity="info">📭 No pending event approvals</Alert>
          ) : (
            <Box display="grid" gap={2}>
              {filteredEvents.map((event) => {
                const daysUntil = getDaysDifference(event.date);
                return (
                  <Card key={event.id} sx={{ overflow: 'visible' }}>
                    <CardContent>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={8}>
                          <Box>
                            <Box display="flex" alignItems="center" gap={1} mb={1}>
                              <Typography variant="h6" fontWeight="bold">{event.title}</Typography>
                              <Chip 
                                label={event.eventQuality === 'excellent' ? '⭐ Excellent' : '⭐⭐ Good'} 
                                size="small" 
                                color={event.eventQuality === 'excellent' ? 'success' : 'warning'}
                              />
                              {daysUntil <= 7 && (
                                <Chip 
                                  label={`📍 ${daysUntil} days`} 
                                  size="small" 
                                  color="error"
                                />
                              )}
                            </Box>

                            <Box display="flex" alignItems="center" gap={1} color="text.secondary" mb={1}>
                              <PersonIcon fontSize="small" />
                              <Typography variant="body2">Organized by: {event.organizer}</Typography>
                            </Box>

                            <Box display="flex" alignItems="center" gap={1} color="text.secondary" mb={1}>
                              <CalendarIcon fontSize="small" />
                              <Typography variant="body2">{formatDate(event.date)}</Typography>
                            </Box>

                            <Box display="flex" alignItems="center" gap={1} color="text.secondary" mb={1}>
                              <LocationIcon fontSize="small" />
                              <Typography variant="body2">{event.location}</Typography>
                            </Box>

                            <Box display="flex" gap={1} mb={1} flexWrap="wrap">
                              <Chip label={`📂 ${event.type}`} size="small" variant="outlined" />
                              <Chip label={`👥 ${event.maxAttendees} max`} size="small" variant="outlined" />
                              <Chip label={`⭐ ${event.relevance}/10`} size="small" variant="outlined" />
                              {event.foodProvided && <Chip label="🍽️ Food" size="small" variant="outlined" />}
                              {event.certificateProvided && <Chip label="📜 Certificate" size="small" variant="outlined" />}
                            </Box>

                            <Typography variant="body2" color="text.secondary" noWrap>
                              {event.description}
                            </Typography>
                          </Box>
                        </Grid>

                        <Grid item xs={12} sm={4} display="flex" justifyContent="flex-end" gap={1} alignItems="flex-start" flexWrap="wrap">
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<VisibilityIcon />}
                            onClick={() => setSelectedEvent(event)}
                            fullWidth
                          >
                            View
                          </Button>
                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            startIcon={<CheckIcon />}
                            onClick={() => handleApprove(event.id)}
                            disabled={actionLoading}
                            fullWidth
                          >
                            Approve
                          </Button>
                          <Button
                            variant="outlined"
                            color="error"
                            size="small"
                            startIcon={<CloseIcon />}
                            onClick={() => {
                              setSelectedEvent(event);
                              setRejectDialogOpen(true);
                            }}
                            disabled={actionLoading}
                            fullWidth
                          >
                            Reject
                          </Button>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                );
              })}
            </Box>
          )}
        </TabPanel>

        {/* Approved Events Tab */}
        <TabPanel value={tabValue} index={1}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                <TableRow>
                  <TableCell><strong>Event Title</strong></TableCell>
                  <TableCell><strong>Organizer</strong></TableCell>
                  <TableCell><strong>Date</strong></TableCell>
                  <TableCell><strong>Registered</strong></TableCell>
                  <TableCell><strong>Approved Date</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {approvedEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell><strong>{event.title}</strong></TableCell>
                    <TableCell>{event.organizer}</TableCell>
                    <TableCell>{formatDate(event.date)}</TableCell>
                    <TableCell>{event.registeredAttendees}/{event.maxAttendees}</TableCell>
                    <TableCell>{formatDate(event.approvedDate)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>

        {/* Rejected Events Tab */}
        <TabPanel value={tabValue} index={2}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                <TableRow>
                  <TableCell><strong>Event Title</strong></TableCell>
                  <TableCell><strong>Organizer</strong></TableCell>
                  <TableCell><strong>Rejection Reason</strong></TableCell>
                  <TableCell><strong>Rejected Date</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rejectedEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell><strong>{event.title}</strong></TableCell>
                    <TableCell>{event.organizer}</TableCell>
                    <TableCell>
                      <Typography variant="body2">{event.rejectionReason}</Typography>
                    </TableCell>
                    <TableCell>{formatDate(event.rejectedDate)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>
      </Paper>

      {/* Event Details Dialog */}
      <Dialog open={!!selectedEvent && !rejectDialogOpen} onClose={() => setSelectedEvent(null)} maxWidth="md" fullWidth>
        {selectedEvent && (
          <>
            <DialogTitle>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h6">{selectedEvent.title}</Typography>
                <Chip label={selectedEvent.status === 'pending' ? '⏳ Pending' : '✅ Active'} />
              </Box>
            </DialogTitle>
            <DialogContent>
              <Box sx={{ mt: 2 }}>
                {/* Key Details */}
                <Grid container spacing={2} mb={3}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Organizer</Typography>
                    <Typography variant="h6" fontWeight="bold">{selectedEvent.organizer}</Typography>
                    <Typography variant="caption" color="text.secondary">{selectedEvent.organizerEmail}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Event Type</Typography>
                    <Box display="flex" gap={1} mt={1}>
                      <Chip label={selectedEvent.type} color="primary" size="small" />
                      <Chip label={selectedEvent.category} size="small" variant="outlined" />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">📅 Date & Time</Typography>
                    <Typography variant="body1">{formatDate(selectedEvent.date)}</Typography>
                    <Typography variant="caption">to {formatDate(selectedEvent.endDate)}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">📍 Location</Typography>
                    <Typography variant="body1">{selectedEvent.location}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">👥 Max Attendees</Typography>
                    <Typography variant="body1">{selectedEvent.maxAttendees}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">💰 Budget</Typography>
                    <Typography variant="body1">{selectedEvent.budget}</Typography>
                  </Grid>
                </Grid>

                <Divider sx={{ my: 2 }} />

                {/* Description */}
                <Typography variant="subtitle1" fontWeight="bold" mb={1}>📝 Event Description</Typography>
                <Typography paragraph>{selectedEvent.description}</Typography>

                {/* Agenda */}
                {selectedEvent.agenda.length > 0 && (
                  <>
                    <Typography variant="subtitle1" fontWeight="bold" mb={1}>📋 Agenda</Typography>
                    <Box sx={{ pl: 2, mb: 2 }}>
                      {selectedEvent.agenda.map((item, idx) => (
                        <Box key={idx} display="flex" gap={2} mb={1}>
                          <Typography variant="body2" fontWeight="bold" sx={{ minWidth: 80 }}>{item.time}</Typography>
                          <Typography variant="body2">{item.activity}</Typography>
                        </Box>
                      ))}
                    </Box>
                  </>
                )}

                {/* Speakers */}
                {selectedEvent.speakers.length > 0 && (
                  <>
                    <Typography variant="subtitle1" fontWeight="bold" mb={1}>🎤 Speakers</Typography>
                    <Box sx={{ pl: 2, mb: 2 }}>
                      {selectedEvent.speakers.map((speaker, idx) => (
                        <Box key={idx} display="flex" gap={1} mb={1}>
                          <Typography variant="body2">{speaker.name} ({speaker.role}) - {speaker.company}</Typography>
                        </Box>
                      ))}
                    </Box>
                  </>
                )}

                <Divider sx={{ my: 2 }} />

                {/* Additional Info */}
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Created By</Typography>
                    <Typography variant="body1">{selectedEvent.createdBy}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Quality Rating</Typography>
                    <Chip 
                      label={selectedEvent.eventQuality === 'excellent' ? '⭐ Excellent' : '⭐⭐ Good'} 
                      color={selectedEvent.eventQuality === 'excellent' ? 'success' : 'warning'}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Relevance Score</Typography>
                    <Box display="flex" alignItems="center">
                      <Rating value={selectedEvent.relevance / 2} readOnly precision={0.1} />
                      <Typography variant="body2" sx={{ ml: 1 }}>{selectedEvent.relevance}/10</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Amenities</Typography>
                    <Box display="flex" gap={1} mt={1}>
                      {selectedEvent.foodProvided && <Chip label="🍽️ Food" size="small" />}
                      {selectedEvent.certificateProvided && <Chip label="📜 Certificate" size="small" />}
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setSelectedEvent(null)}>Close</Button>
              <Button
                variant="contained"
                color="success"
                startIcon={<CheckIcon />}
                onClick={() => handleApprove(selectedEvent.id)}
                disabled={actionLoading}
              >
                {actionLoading ? <CircularProgress size={20} /> : 'Approve'}
              </Button>
              <Button
                variant="outlined"
                color="error"
                startIcon={<CloseIcon />}
                onClick={() => setRejectDialogOpen(true)}
                disabled={actionLoading}
              >
                Reject
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={rejectDialogOpen} onClose={() => setRejectDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>❌ Reject Event</DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            The event organizer will be notified of the rejection with your reason.
          </Alert>
          <Typography paragraph>
            Please provide a detailed reason for rejecting this event:
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="E.g., Event violates university policy, insufficient safety measures, etc..."
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRejectDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleReject}
            variant="contained"
            color="error"
            disabled={!rejectReason.trim() || actionLoading}
            startIcon={actionLoading ? <CircularProgress size={20} /> : <CloseIcon />}
          >
            {actionLoading ? 'Rejecting...' : 'Confirm Rejection'}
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

export default EventApproval;
