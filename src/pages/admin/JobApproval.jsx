// src/pages/admin/JobApproval.jsx
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
  Box, Paper, Typography, Button, Chip, Divider,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, InputAdornment,
  Grid, Card, CardContent, Alert, Snackbar, CircularProgress, Tab, Tabs,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Rating, Avatar, Badge, FormControl, InputLabel, Select, MenuItem
} from '@mui/material';
import {
  Work as WorkIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  Visibility as VisibilityIcon,
  Search as SearchIcon,
  Refresh as RefreshIcon,
  Download as DownloadIcon,
  Flag as FlagIcon,
  Edit as EditIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';

// ✅ Job Approval Service
class JobApprovalService {
  static instance;

  constructor() {
    if (JobApprovalService.instance) {
      return JobApprovalService.instance;
    }
    JobApprovalService.instance = this;
  }

  static getInstance() {
    return new JobApprovalService();
  }

  // ✅ Get pending jobs
  getPendingJobs() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            title: 'Senior Software Engineer',
            company: 'Tech Corp',
            location: 'New York, NY',
            type: 'Full-time',
            postedBy: 'John Doe',
            postedDate: '2025-11-02',
            salary: '$120,000 - $150,000',
            description: 'We are looking for a skilled senior software engineer with 5+ years of experience in building scalable applications.',
            requirements: ['Bachelor\'s degree in CS', '5+ years experience', 'React, Node.js', 'AWS', 'REST APIs'],
            status: 'pending',
            views: 245,
            applications: 12,
            companyRating: 4.5,
            jobQuality: 'excellent'
          },
          {
            id: 2,
            title: 'Data Analyst',
            company: 'Data Solutions',
            location: 'Remote',
            type: 'Full-time',
            postedBy: 'Jane Smith',
            postedDate: '2025-11-01',
            salary: '$80,000 - $100,000',
            description: 'Looking for a data analyst to join our analytics team.',
            requirements: ['Degree in Statistics/Math', '3+ years experience', 'Python', 'SQL', 'Tableau'],
            status: 'pending',
            views: 156,
            applications: 8,
            companyRating: 4.2,
            jobQuality: 'good'
          },
          {
            id: 3,
            title: 'Product Manager',
            company: 'Innovation Inc',
            location: 'San Francisco, CA',
            type: 'Full-time',
            postedBy: 'Bob Wilson',
            postedDate: '2025-10-31',
            salary: '$130,000 - $160,000',
            description: 'Seeking an experienced product manager to lead product strategy.',
            requirements: ['MBA preferred', '7+ years experience', 'Product roadmap', 'Agile', 'Leadership'],
            status: 'pending',
            views: 189,
            applications: 15,
            companyRating: 4.7,
            jobQuality: 'excellent'
          }
        ]);
      }, 500);
    });
  }

  // ✅ Get approved jobs
  getApprovedJobs() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 101,
            title: 'Frontend Developer',
            company: 'Web Studio',
            status: 'approved',
            approvedDate: '2025-11-01',
            approvedBy: 'Admin',
            views: 523,
            applications: 28
          },
          {
            id: 102,
            title: 'Backend Developer',
            company: 'Cloud Systems',
            status: 'approved',
            approvedDate: '2025-10-30',
            approvedBy: 'Admin',
            views: 412,
            applications: 22
          }
        ]);
      }, 500);
    });
  }

  // ✅ Get rejected jobs
  getRejectedJobs() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 201,
            title: 'Junior Developer',
            company: 'Startup XYZ',
            status: 'rejected',
            rejectedDate: '2025-10-28',
            rejectionReason: 'Salary range too low for the position requirements',
            rejectedBy: 'Admin'
          }
        ]);
      }, 500);
    });
  }

  // ✅ Approve job
  async approveJob(jobId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Job ${jobId} approved`);
        resolve({ message: 'Job approved successfully', jobId });
      }, 1000);
    });
  }

  // ✅ Reject job
  async rejectJob(jobId, reason) {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Job ${jobId} rejected. Reason: ${reason}`);
        resolve({ message: 'Job rejected successfully', jobId });
      }, 1000);
    });
  }

  // ✅ Export jobs
  exportJobsToCSV(jobs) {
    const csv = [
      ['ID', 'Title', 'Company', 'Location', 'Type', 'Salary', 'Posted By', 'Posted Date', 'Status'],
      ...jobs.map(j => [j.id, j.title, j.company, j.location, j.type, j.salary, j.postedBy, j.postedDate, j.status])
    ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `jobs-${new Date().toISOString().split('T')[0]}.csv`;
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
      id={`job-approval-tabpanel-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
    </div>
  );
}

// ✅ Main Job Approval Component
const JobApproval = () => {
  const [tabValue, setTabValue] = useState(0);
  const [pendingJobs, setPendingJobs] = useState([]);
  const [approvedJobs, setApprovedJobs] = useState([]);
  const [rejectedJobs, setRejectedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterQuality, setFilterQuality] = useState('all');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [actionLoading, setActionLoading] = useState(false);

  const jobService = useMemo(() => JobApprovalService.getInstance(), []);

  // ✅ Load jobs on mount
  useEffect(() => {
    loadAllJobs();
  }, []);

  const loadAllJobs = async () => {
    setLoading(true);
    try {
      const [pending, approved, rejected] = await Promise.all([
        jobService.getPendingJobs(),
        jobService.getApprovedJobs(),
        jobService.getRejectedJobs()
      ]);
      setPendingJobs(pending);
      setApprovedJobs(approved);
      setRejectedJobs(rejected);
    } catch (err) {
      showSnackbar('❌ Failed to load jobs', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  // ✅ Handle approve
  const handleApprove = async (jobId) => {
    setActionLoading(true);
    try {
      await jobService.approveJob(jobId);
      setPendingJobs(prev => prev.filter(j => j.id !== jobId));
      setSelectedJob(null);
      showSnackbar('✅ Job approved successfully', 'success');
    } catch (err) {
      showSnackbar('❌ Failed to approve job', 'error');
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
      await jobService.rejectJob(selectedJob.id, rejectReason);
      setPendingJobs(prev => prev.filter(j => j.id !== selectedJob.id));
      setRejectDialogOpen(false);
      setSelectedJob(null);
      setRejectReason('');
      showSnackbar('✅ Job rejected successfully', 'success');
    } catch (err) {
      showSnackbar('❌ Failed to reject job', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  // ✅ Filter and search jobs
  const filteredJobs = useMemo(() => {
    return pendingJobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           job.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesQuality = filterQuality === 'all' || job.jobQuality === filterQuality;
      return matchesSearch && matchesQuality;
    });
  }, [pendingJobs, searchTerm, filterQuality]);

  // ✅ Calculate stats
  const stats = useMemo(() => ({
    pending: pendingJobs.length,
    approved: approvedJobs.length,
    rejected: rejectedJobs.length,
    totalApplications: pendingJobs.reduce((sum, j) => sum + j.applications, 0),
    avgQuality: pendingJobs.length > 0 
      ? (pendingJobs.reduce((sum, j) => sum + (j.companyRating || 0), 0) / pendingJobs.length).toFixed(1)
      : 0
  }), [pendingJobs, approvedJobs, rejectedJobs]);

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
          <Typography variant="h4" fontWeight="bold">💼 Job Approval Management</Typography>
          <Typography variant="body2" color="text.secondary">Review and approve job postings</Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button 
            startIcon={<RefreshIcon />}
            onClick={loadAllJobs}
            disabled={loading}
          >
            Refresh
          </Button>
          <Button 
            startIcon={<DownloadIcon />}
            variant="outlined"
            onClick={() => jobService.exportJobsToCSV(filteredJobs)}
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
              <Typography color="white" variant="body2">📊 Avg Rating</Typography>
              <Typography color="white" variant="h4">{stats.avgQuality}</Typography>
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

        {/* Pending Jobs Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ mb: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={8}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="🔍 Search by job title or company..."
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
                  <InputLabel>Quality</InputLabel>
                  <Select
                    value={filterQuality}
                    label="Quality"
                    onChange={(e) => setFilterQuality(e.target.value)}
                  >
                    <MenuItem value="all">All Jobs</MenuItem>
                    <MenuItem value="excellent">⭐ Excellent</MenuItem>
                    <MenuItem value="good">⭐⭐ Good</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>

          {filteredJobs.length === 0 ? (
            <Alert severity="info">📭 No pending job approvals</Alert>
          ) : (
            <Box display="grid" gap={2}>
              {filteredJobs.map((job) => (
                <Card key={job.id} sx={{ overflow: 'visible' }}>
                  <CardContent>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={8}>
                        <Box>
                          <Box display="flex" alignItems="center" gap={1} mb={1}>
                            <Typography variant="h6" fontWeight="bold">{job.title}</Typography>
                            <Chip 
                              label={job.jobQuality === 'excellent' ? '⭐ Excellent' : '⭐⭐ Good'} 
                              size="small" 
                              color={job.jobQuality === 'excellent' ? 'success' : 'warning'}
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {job.company} • {job.location} • {job.type}
                          </Typography>
                          <Box display="flex" gap={1} mb={1} flexWrap="wrap">
                            <Chip label={`💰 ${job.salary}`} size="small" variant="outlined" />
                            <Chip label={`👀 ${job.views} views`} size="small" variant="outlined" />
                            <Chip label={`📝 ${job.applications} applications`} size="small" variant="outlined" />
                            <Chip label={`⭐ ${job.companyRating}/5 rating`} size="small" variant="outlined" />
                          </Box>
                          <Typography variant="caption" color="text.secondary">
                            Posted by {job.postedBy} on {new Date(job.postedDate).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={4} display="flex" justifyContent="flex-end" gap={1} alignItems="flex-start" flexWrap="wrap">
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<VisibilityIcon />}
                          onClick={() => setSelectedJob(job)}
                        >
                          View
                        </Button>
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          startIcon={<CheckIcon />}
                          onClick={() => handleApprove(job.id)}
                          disabled={actionLoading}
                        >
                          Approve
                        </Button>
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          startIcon={<CloseIcon />}
                          onClick={() => {
                            setSelectedJob(job);
                            setRejectDialogOpen(true);
                          }}
                          disabled={actionLoading}
                        >
                          Reject
                        </Button>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
        </TabPanel>

        {/* Approved Jobs Tab */}
        <TabPanel value={tabValue} index={1}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                <TableRow>
                  <TableCell><strong>Job Title</strong></TableCell>
                  <TableCell><strong>Company</strong></TableCell>
                  <TableCell><strong>Status</strong></TableCell>
                  <TableCell><strong>Views</strong></TableCell>
                  <TableCell><strong>Applications</strong></TableCell>
                  <TableCell><strong>Approved Date</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {approvedJobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell><strong>{job.title}</strong></TableCell>
                    <TableCell>{job.company}</TableCell>
                    <TableCell>
                      <Chip label="✅ Approved" color="success" size="small" />
                    </TableCell>
                    <TableCell>{job.views}</TableCell>
                    <TableCell>{job.applications}</TableCell>
                    <TableCell>{new Date(job.approvedDate).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>

        {/* Rejected Jobs Tab */}
        <TabPanel value={tabValue} index={2}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                <TableRow>
                  <TableCell><strong>Job Title</strong></TableCell>
                  <TableCell><strong>Company</strong></TableCell>
                  <TableCell><strong>Rejection Reason</strong></TableCell>
                  <TableCell><strong>Rejected Date</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rejectedJobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell><strong>{job.title}</strong></TableCell>
                    <TableCell>{job.company}</TableCell>
                    <TableCell>
                      <Typography variant="body2">{job.rejectionReason}</Typography>
                    </TableCell>
                    <TableCell>{new Date(job.rejectedDate).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>
      </Paper>

      {/* Job Details Dialog */}
      <Dialog open={!!selectedJob && !rejectDialogOpen} onClose={() => setSelectedJob(null)} maxWidth="md" fullWidth>
        {selectedJob && (
          <>
            <DialogTitle>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h6">{selectedJob.title}</Typography>
                <Chip label={selectedJob.status === 'pending' ? '⏳ Pending' : '✅ Active'} />
              </Box>
            </DialogTitle>
            <DialogContent>
              <Box sx={{ mt: 2 }}>
                <Grid container spacing={2} mb={3}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Company</Typography>
                    <Typography variant="h6" fontWeight="bold">{selectedJob.company}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Salary</Typography>
                    <Typography variant="h6" fontWeight="bold">{selectedJob.salary}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Location</Typography>
                    <Typography variant="body1">{selectedJob.location}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Type</Typography>
                    <Typography variant="body1">{selectedJob.type}</Typography>
                  </Grid>
                </Grid>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle1" fontWeight="bold" mb={1}>📝 Job Description</Typography>
                <Typography paragraph>{selectedJob.description}</Typography>

                <Typography variant="subtitle1" fontWeight="bold" mb={1}>✅ Requirements</Typography>
                <Box component="ul" sx={{ pl: 2 }}>
                  {selectedJob.requirements.map((req, idx) => (
                    <li key={idx}>
                      <Typography variant="body2">{req}</Typography>
                    </li>
                  ))}
                </Box>

                <Divider sx={{ my: 2 }} />

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Posted By</Typography>
                    <Typography variant="body1">{selectedJob.postedBy}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Posted Date</Typography>
                    <Typography variant="body1">{new Date(selectedJob.postedDate).toLocaleDateString()}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Company Rating</Typography>
                    <Box display="flex" alignItems="center">
                      <Rating value={selectedJob.companyRating} readOnly precision={0.1} />
                      <Typography variant="body2" sx={{ ml: 1 }}>{selectedJob.companyRating}/5</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="text.secondary">Job Quality</Typography>
                    <Chip 
                      label={selectedJob.jobQuality === 'excellent' ? '⭐ Excellent' : '⭐⭐ Good'} 
                      color={selectedJob.jobQuality === 'excellent' ? 'success' : 'warning'}
                    />
                  </Grid>
                </Grid>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setSelectedJob(null)}>Close</Button>
              <Button
                variant="contained"
                color="success"
                startIcon={<CheckIcon />}
                onClick={() => handleApprove(selectedJob.id)}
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
        <DialogTitle>❌ Reject Job Posting</DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            The employer will be notified of the rejection with your reason.
          </Alert>
          <Typography paragraph>
            Please provide a detailed reason for rejecting this job posting:
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="E.g., Salary range too low, Unclear requirements, etc..."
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

export default JobApproval;
