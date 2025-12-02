import React, { useState, useCallback, useMemo } from 'react';
import {
  Typography,
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  CardHeader,
  Button,
  Avatar,
  Chip,
  TextField,
  InputAdornment,
  Tab,
  Tabs,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Divider,
  Pagination,
  Badge,
  Tooltip,
  Rating,
  LinearProgress,
  Alert,
  Snackbar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from '@mui/material';
import {
  Search as SearchIcon,
  School as SchoolIcon,
  LocationOn as LocationIcon,
  Star as StarIcon,
  Verified as VerifiedIcon,
  CheckCircle as CheckCircleIcon,
  Message as MessageIcon,
  PersonAdd as PersonAddIcon,
  Close as CloseIcon,
  AccessTime as AccessTimeIcon,
  TrendingUp as TrendingUpIcon,
  Event as EventIcon,
  Assignment as AssignmentIcon,
  ArrowForward as ArrowForwardIcon,
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';

// ========== CONSTANTS ==========
const ITEMS_PER_PAGE = 6;
const EXPERTISE_AREAS = ['All', 'Career Development', 'Technical Skills', 'Leadership', 'Startup', 'Finance', 'Marketing', 'Design'];
const MENTORSHIP_TYPES = ['All', 'Career Guidance', 'Skill Development', 'Project Help', 'Interview Prep', 'Resume Review'];

// ========== SAMPLE MENTORS DATA ==========
const initialMentors = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: 'S',
    title: 'Senior Product Manager',
    company: 'Google',
    location: 'San Francisco',
    expertise: ['Career Development', 'Leadership'],
    bio: 'Helping early career PMs navigate growth and leadership challenges.',
    rating: 4.9,
    reviews: 47,
    mentees: 8,
    availability: 'Available',
    sessionTime: '1-2 hours/week',
    sessionRate: 'Free',
    isMentor: true,
    response: '< 1 hour',
    verified: true,
  },
  {
    id: 2,
    name: 'Alex Chen',
    avatar: 'A',
    title: 'Staff Engineer',
    company: 'Meta',
    location: 'Los Angeles',
    expertise: ['Technical Skills', 'Leadership'],
    bio: 'Expert in system design, scalability, and tech leadership. 10+ years in tech.',
    rating: 4.8,
    reviews: 52,
    mentees: 12,
    availability: 'Available',
    sessionTime: '2-3 hours/week',
    sessionRate: 'Free',
    isMentor: true,
    response: '< 2 hours',
    verified: true,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    avatar: 'E',
    title: 'Startup Founder',
    company: 'TechStartup Inc',
    location: 'New York',
    expertise: ['Startup', 'Finance'],
    bio: 'Building my 2nd startup. Love helping founders navigate growth and fundraising.',
    rating: 4.7,
    reviews: 33,
    mentees: 5,
    availability: 'Limited',
    sessionTime: '1 hour/week',
    sessionRate: 'Free',
    isMentor: true,
    response: '< 4 hours',
    verified: true,
  },
  {
    id: 4,
    name: 'Michael Park',
    avatar: 'M',
    title: 'UX/UI Lead',
    company: 'Netflix',
    location: 'Remote',
    expertise: ['Design', 'Career Development'],
    bio: 'Design thinking, user research, and navigating design careers.',
    rating: 4.6,
    reviews: 28,
    mentees: 6,
    availability: 'Available',
    sessionTime: '1-2 hours/week',
    sessionRate: 'Free',
    isMentor: true,
    response: '< 1 hour',
    verified: true,
  },
  {
    id: 5,
    name: 'Lisa Wong',
    avatar: 'L',
    title: 'Engineering Manager',
    company: 'Apple',
    location: 'Cupertino',
    expertise: ['Technical Skills', 'Leadership'],
    bio: 'Managing high-performance teams. Interview preparation specialist.',
    rating: 4.9,
    reviews: 61,
    mentees: 15,
    availability: 'Available',
    sessionTime: '2 hours/week',
    sessionRate: 'Free',
    isMentor: true,
    response: '< 30 mins',
    verified: true,
  },
  {
    id: 6,
    name: 'David Smith',
    avatar: 'D',
    title: 'Financial Analyst',
    company: 'Goldman Sachs',
    location: 'London',
    expertise: ['Finance', 'Career Development'],
    bio: 'Finance career progression, investment strategies, and networking.',
    rating: 4.5,
    reviews: 19,
    mentees: 4,
    availability: 'Available',
    sessionTime: '1 hour/week',
    sessionRate: 'Free',
    isMentor: true,
    response: '< 3 hours',
    verified: true,
  },
];

// ========== SAMPLE MENTORSHIP REQUESTS ==========
const initialMentorships = [
  {
    id: 1,
    mentorId: 2,
    mentorName: 'Alex Chen',
    mentorAvatar: 'A',
    topic: 'System Design Interview Prep',
    startDate: '2024-11-15',
    duration: '8 weeks',
    status: 'Active',
    progress: 40,
    nextSession: '2024-12-10',
    goals: ['Learn system design patterns', 'Practice mock interviews', 'Build portfolio projects'],
  },
  {
    id: 2,
    mentorId: 1,
    mentorName: 'Sarah Johnson',
    mentorAvatar: 'S',
    topic: 'Transitioning to Product Management',
    startDate: '2024-10-01',
    duration: '12 weeks',
    status: 'Active',
    progress: 60,
    nextSession: '2024-12-08',
    goals: ['Build PM skills', 'Network in PM community', 'Prepare for PM interviews'],
  },
];

// ========== STYLED COMPONENTS ==========
const MentorCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: theme.transitions.create(['transform', 'box-shadow'], {
    duration: 300,
  }),
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[12],
  },
}));

const AvatarLarge = styled(Avatar)(({ theme }) => ({
  width: 80,
  height: 80,
  fontSize: '2.5rem',
  fontWeight: 700,
  border: `3px solid ${theme.palette.primary.main}`,
}));

const FilterPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius * 2,
  marginBottom: theme.spacing(3),
  backgroundColor: alpha(theme.palette.primary.main, 0.02),
  border: `1px solid ${theme.palette.divider}`,
}));

const ProgressCard = styled(Card)(({ theme }) => ({
  background: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius * 2,
}));

// ========== REQUEST MENTORSHIP DIALOG ==========
const RequestMentorshipDialog = ({ open, mentor, onClose, onSubmit, isSubmitting }) => {
  const [formData, setFormData] = useState({
    topic: '',
    goals: '',
    duration: '8 weeks',
    experience: '',
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  }, [errors]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.topic.trim()) newErrors.topic = 'Topic is required';
    if (!formData.goals.trim()) newErrors.goals = 'Goals are required';
    if (!formData.experience.trim()) newErrors.experience = 'Please describe your experience';
    return newErrors;
  };

  const handleSubmit = useCallback(() => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit(formData);
    setFormData({
      topic: '',
      goals: '',
      duration: '8 weeks',
      experience: '',
    });
  }, [formData, onSubmit]);

  if (!mentor) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Request Mentorship from {mentor.name}</Typography>
          <IconButton onClick={onClose} size="small" disabled={isSubmitting}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          <Box sx={{ p: 2, backgroundColor: alpha(mentor.company === 'Google' ? '#1976d2' : '#388e3c', 0.1), borderRadius: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
              {mentor.title}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {mentor.company} • {mentor.location}
            </Typography>
          </Box>

          <TextField
            fullWidth
            label="Mentorship Topic"
            name="topic"
            value={formData.topic}
            onChange={handleInputChange}
            placeholder="e.g., System Design, Career Growth"
            error={!!errors.topic}
            helperText={errors.topic}
            disabled={isSubmitting}
            size="small"
          />

          <TextField
            fullWidth
            label="Your Goals"
            name="goals"
            value={formData.goals}
            onChange={handleInputChange}
            placeholder="What do you want to achieve?"
            error={!!errors.goals}
            helperText={errors.goals}
            disabled={isSubmitting}
            multiline
            rows={3}
            size="small"
          />

          <FormControl fullWidth size="small">
            <InputLabel>Duration</InputLabel>
            <Select
              name="duration"
              value={formData.duration}
              onChange={handleInputChange}
              label="Duration"
              disabled={isSubmitting}
            >
              <MenuItem value="4 weeks">4 weeks</MenuItem>
              <MenuItem value="8 weeks">8 weeks</MenuItem>
              <MenuItem value="12 weeks">12 weeks</MenuItem>
              <MenuItem value="Ongoing">Ongoing</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Your Experience"
            name="experience"
            value={formData.experience}
            onChange={handleInputChange}
            placeholder="Tell about your background and relevant experience"
            error={!!errors.experience}
            helperText={errors.experience}
            disabled={isSubmitting}
            multiline
            rows={3}
            size="small"
          />

          <Alert severity="info">
            Your request will be sent to {mentor.name}. They'll review and respond within {mentor.response}.
          </Alert>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting}
          startIcon={isSubmitting ? <CircularProgress size={20} /> : <PersonAddIcon />}
        >
          {isSubmitting ? 'Sending...' : 'Send Request'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== MENTOR PROFILE DIALOG ==========
const MentorProfileDialog = ({ open, mentor, onClose, onRequestMentorship }) => {
  if (!mentor) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Mentor Profile</Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3} sx={{ mt: 2 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center' }}>
            <AvatarLarge>{mentor.avatar}</AvatarLarge>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5, mt: 2, mb: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {mentor.name}
              </Typography>
              {mentor.verified && <VerifiedIcon sx={{ color: 'primary.main' }} />}
            </Box>
            <Typography color="primary" sx={{ fontWeight: 600, mb: 1 }}>
              {mentor.title}
            </Typography>
            <Typography color="textSecondary">{mentor.company}</Typography>
          </Box>

          <Divider />

          {/* Rating */}
          <Box sx={{ textAlign: 'center' }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5, mb: 0.5 }}>
              <Rating value={mentor.rating} readOnly size="small" />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {mentor.rating}
              </Typography>
            </Box>
            <Typography variant="caption" color="textSecondary">
              {mentor.reviews} reviews
            </Typography>
          </Box>

          <Divider />

          {/* Bio */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              About
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {mentor.bio}
            </Typography>
          </Box>

          {/* Stats */}
          <Grid container spacing={2}>
            <Grid item xs={6} sm={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {mentor.mentees}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  Active Mentees
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {mentor.sessionTime}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  Per Week
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {mentor.response}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  Response Time
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {mentor.sessionRate}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  Sessions
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Expertise */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              Expertise Areas
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {mentor.expertise.map((area) => (
                <Chip key={area} label={area} size="small" color="primary" variant="outlined" />
              ))}
            </Box>
          </Box>

          {/* Availability */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <AccessTimeIcon fontSize="small" color="primary" />
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                Availability
              </Typography>
            </Box>
            <Chip
              label={mentor.availability}
              color={mentor.availability === 'Available' ? 'success' : 'warning'}
              size="small"
            />
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose}>Close</Button>
        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          onClick={() => onRequestMentorship(mentor)}
        >
          Request Mentorship
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== MAIN MENTORING PAGE ==========
const MentoringPage = () => {
  const [mentors, setMentors] = useState(initialMentors);
  const [mentorships, setMentorships] = useState(initialMentorships);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [tabValue, setTabValue] = useState('browse');
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [requestDialogOpen, setRequestDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filtered mentors
  const filteredMentors = useMemo(() => {
    return mentors.filter((mentor) => {
      const matchesSearch =
        mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.company.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesExpertise = selectedExpertise === 'All' || mentor.expertise.includes(selectedExpertise);

      return matchesSearch && matchesExpertise;
    });
  }, [mentors, searchTerm, selectedExpertise]);

  // Pagination
  const paginatedMentors = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredMentors.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredMentors, currentPage]);

  const totalPages = Math.ceil(filteredMentors.length / ITEMS_PER_PAGE);

  // Handlers
  const handleSearch = useCallback((event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }, []);

  const handleViewProfile = useCallback((mentor) => {
    setSelectedMentor(mentor);
    setProfileDialogOpen(true);
  }, []);

  const handleRequestMentorship = useCallback((mentor) => {
    setSelectedMentor(mentor);
    setProfileDialogOpen(false);
    setRequestDialogOpen(true);
  }, []);

  const handleSubmitRequest = useCallback(async (formData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newMentorship = {
      id: Math.max(...mentorships.map((m) => m.id), 0) + 1,
      mentorId: selectedMentor.id,
      mentorName: selectedMentor.name,
      mentorAvatar: selectedMentor.avatar,
      topic: formData.topic,
      startDate: new Date().toISOString().split('T')[0],
      duration: formData.duration,
      status: 'Pending',
      progress: 0,
      nextSession: 'To be scheduled',
      goals: formData.goals.split(',').map((g) => g.trim()),
    };

    setMentorships((prev) => [newMentorship, ...prev]);

    setSnackbar({
      open: true,
      message: `Mentorship request sent to ${selectedMentor.name}!`,
      severity: 'success',
    });

    setRequestDialogOpen(false);
    setIsSubmitting(false);
  }, [selectedMentor, mentorships]);

  const handlePageChange = useCallback((event, page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar({ ...snackbar, open: false });
  }, [snackbar]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 0.5 }}>
          Mentorship
        </Typography>
        <Typography color="textSecondary">
          Connect with experienced mentors or become a mentor to help fellow alumni
        </Typography>
      </Box>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => {
            setTabValue(newValue);
            setCurrentPage(1);
          }}
          textColor="primary"
          indicatorColor="primary"
        >
          <Tab label={`Browse Mentors (${mentors.length})`} value="browse" />
          <Tab label={`My Mentorships (${mentorships.length})`} value="progress" />
        </Tabs>
      </Paper>

      {/* Browse Mentors Tab */}
      {tabValue === 'browse' && (
        <>
          {/* Filters */}
          <FilterPaper>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Find Your Mentor
            </Typography>

            <Stack spacing={2}>
              {/* Search */}
              <TextField
                placeholder="Search by name, title, or company..."
                variant="outlined"
                fullWidth
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  ),
                }}
              />

              {/* Expertise Filter */}
              <FormControl fullWidth size="small">
                <InputLabel>Expertise Area</InputLabel>
                <Select
                  value={selectedExpertise}
                  onChange={(e) => {
                    setSelectedExpertise(e.target.value);
                    setCurrentPage(1);
                  }}
                  label="Expertise Area"
                >
                  {EXPERTISE_AREAS.map((area) => (
                    <MenuItem key={area} value={area}>
                      {area}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Typography variant="caption" color="textSecondary">
                Showing {paginatedMentors.length} of {filteredMentors.length} mentors
              </Typography>
            </Stack>
          </FilterPaper>

          {/* Mentors Grid */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {paginatedMentors.map((mentor) => (
              <Grid item xs={12} sm={6} md={4} key={mentor.id}>
                <MentorCard elevation={2}>
                  {/* Card Header */}
                  <Box sx={{ p: 2, pb: 1, textAlign: 'center' }}>
                    <AvatarLarge sx={{ mx: 'auto', mb: 2 }}>
                      {mentor.avatar}
                    </AvatarLarge>
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5, mb: 0.5 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {mentor.name}
                      </Typography>
                      {mentor.verified && <VerifiedIcon sx={{ color: 'primary.main', fontSize: 20 }} />}
                    </Box>
                  </Box>

                  {/* Card Content */}
                  <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                    <Typography color="primary" sx={{ fontWeight: 600, mb: 0.5 }}>
                      {mentor.title}
                    </Typography>

                    <Typography color="textSecondary" variant="body2" sx={{ mb: 1 }}>
                      {mentor.company}
                    </Typography>

                    {/* Location */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1.5 }}>
                      <LocationIcon fontSize="small" color="action" />
                      <Typography variant="body2" color="textSecondary">
                        {mentor.location}
                      </Typography>
                    </Box>

                    {/* Rating */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                      <Rating value={mentor.rating} readOnly size="small" />
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        {mentor.rating} ({mentor.reviews})
                      </Typography>
                    </Box>

                    {/* Bio */}
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      sx={{
                        mb: 1.5,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {mentor.bio}
                    </Typography>

                    {/* Expertise */}
                    <Box sx={{ display: 'flex', gap: 0.5, mb: 1.5, flexWrap: 'wrap' }}>
                      {mentor.expertise.map((area) => (
                        <Chip key={area} label={area} size="small" variant="outlined" />
                      ))}
                    </Box>

                    {/* Stats */}
                    <Grid container spacing={1}>
                      <Grid item xs={6}>
                        <Box sx={{ textAlign: 'center', p: 1, backgroundColor: 'action.hover', borderRadius: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                            {mentor.mentees}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            Mentees
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box sx={{ textAlign: 'center', p: 1, backgroundColor: 'action.hover', borderRadius: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                            {mentor.sessionTime}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            Per Week
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>

                  <Divider />

                  {/* Actions */}
                  <CardActions sx={{ p: 1.5, display: 'flex', gap: 1 }}>
                    <Button
                      fullWidth
                      size="small"
                      variant="outlined"
                      onClick={() => handleViewProfile(mentor)}
                    >
                      View Profile
                    </Button>
                    <Button
                      fullWidth
                      size="small"
                      variant="contained"
                      onClick={() => handleRequestMentorship(mentor)}
                    >
                      Request
                    </Button>
                  </CardActions>
                </MentorCard>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
                size="large"
              />
            </Box>
          )}
        </>
      )}

      {/* My Mentorships Tab */}
      {tabValue === 'progress' && (
        <Grid container spacing={3}>
          {mentorships.length > 0 ? (
            mentorships.map((mentorship) => (
              <Grid item xs={12} key={mentorship.id}>
                <ProgressCard>
                  <CardHeader
                    avatar={
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        {mentorship.mentorAvatar}
                      </Avatar>
                    }
                    title={
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          {mentorship.topic}
                        </Typography>
                        <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
                          with {mentorship.mentorName}
                        </Typography>
                      </Box>
                    }
                    action={
                      <Chip
                        label={mentorship.status}
                        color={mentorship.status === 'Active' ? 'success' : 'warning'}
                        size="small"
                      />
                    }
                  />
                  <Divider />

                  <CardContent>
                    <Stack spacing={2}>
                      {/* Progress */}
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            Progress
                          </Typography>
                          <Typography variant="caption" sx={{ fontWeight: 600 }}>
                            {mentorship.progress}%
                          </Typography>
                        </Box>
                        <LinearProgress variant="determinate" value={mentorship.progress} sx={{ height: 8, borderRadius: 4 }} />
                      </Box>

                      {/* Info Grid */}
                      <Grid container spacing={2}>
                        <Grid item xs={6} sm={3}>
                          <Box>
                            <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5 }}>
                              DURATION
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {mentorship.duration}
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={6} sm={3}>
                          <Box>
                            <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5 }}>
                              STARTED
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {new Date(mentorship.startDate).toLocaleDateString()}
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={6} sm={3}>
                          <Box>
                            <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5 }}>
                              NEXT SESSION
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {mentorship.nextSession}
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={6} sm={3}>
                          <Box>
                            <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5 }}>
                              STATUS
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600, color: mentorship.status === 'Active' ? 'success.main' : 'warning.main' }}>
                              {mentorship.status}
                            </Typography>
                          </Box>
                        </Grid>
                      </Grid>

                      {/* Goals */}
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                          Goals
                        </Typography>
                        <Stack spacing={0.5}>
                          {mentorship.goals.map((goal, idx) => (
                            <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <CheckCircleIcon sx={{ fontSize: 16, color: 'success.main' }} />
                              <Typography variant="body2">{goal}</Typography>
                            </Box>
                          ))}
                        </Stack>
                      </Box>
                    </Stack>
                  </CardContent>

                  <Divider />

                  <CardActions>
                    <Button size="small" startIcon={<MessageIcon />}>
                      Message Mentor
                    </Button>
                    <Button size="small" startIcon={<EventIcon />}>
                      Schedule Session
                    </Button>
                    <Button size="small" startIcon={<AssignmentIcon />}>
                      View Progress
                    </Button>
                  </CardActions>
                </ProgressCard>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <SchoolIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                  No active mentorships
                </Typography>
                <Typography color="textSecondary" sx={{ mb: 3 }}>
                  Browse mentors and request a mentorship to get started
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => setTabValue('browse')}
                  endIcon={<ArrowForwardIcon />}
                >
                  Browse Mentors
                </Button>
              </Box>
            </Grid>
          )}
        </Grid>
      )}

      {/* Mentor Profile Dialog */}
      <MentorProfileDialog
        open={profileDialogOpen}
        mentor={selectedMentor}
        onClose={() => {
          setProfileDialogOpen(false);
          setSelectedMentor(null);
        }}
        onRequestMentorship={handleRequestMentorship}
      />

      {/* Request Mentorship Dialog */}
      <RequestMentorshipDialog
        open={requestDialogOpen}
        mentor={selectedMentor}
        onClose={() => {
          setRequestDialogOpen(false);
          setSelectedMentor(null);
        }}
        onSubmit={handleSubmitRequest}
        isSubmitting={isSubmitting}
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
    </Container>
  );
};

export default MentoringPage;
