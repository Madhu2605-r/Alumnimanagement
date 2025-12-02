import React, { useState, useCallback, useMemo } from 'react';
import {
  Typography,
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  Badge,
  Tooltip,
  Menu,
  FormControlLabel,
  Checkbox,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  Search as SearchIcon,
  People as PeopleIcon,
  BusinessCenter as BusinessIcon,
  School as SchoolIcon,
  LocationOn as LocationIcon,
  Add as AddIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  MoreVert as MoreVertIcon,
  Message as MessageIcon,
  Visibility as VisibilityIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';

// ========== CONSTANTS ==========
const ITEMS_PER_PAGE = 9;
const INDUSTRIES = ['All', 'Technology', 'Finance', 'Healthcare', 'Education', 'Marketing', 'Sales', 'Design'];
const LOCATIONS = ['All', 'New York', 'San Francisco', 'Los Angeles', 'Chicago', 'Austin', 'Remote'];
const GRAD_YEARS = ['All', '2023', '2022', '2021', '2020', '2019', '2018', '2015'];

// ========== SAMPLE ALUMNI DATA ==========
const initialAlumni = [
  {
    id: 1,
    name: 'Sarah Johnson',
    image: 'https://i.pravatar.cc/150?img=1',
    title: 'Senior Product Manager',
    company: 'Google',
    industry: 'Technology',
    location: 'San Francisco',
    graduationYear: '2019',
    bio: 'Passionate about building innovative products that impact millions. 5+ years in tech.',
    skills: ['Product Management', 'Leadership', 'Agile'],
    isMentor: true,
    isConnected: false,
    messageCount: 0,
  },
  {
    id: 2,
    name: 'Alex Chen',
    image: 'https://i.pravatar.cc/150?img=2',
    title: 'Data Scientist',
    company: 'Meta',
    industry: 'Technology',
    location: 'Los Angeles',
    graduationYear: '2021',
    bio: 'ML engineer specializing in NLP and computer vision. Love mentoring junior developers.',
    skills: ['Python', 'Machine Learning', 'Data Science'],
    isMentor: true,
    isConnected: false,
    messageCount: 0,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    image: 'https://i.pravatar.cc/150?img=3',
    title: 'Finance Manager',
    company: 'Goldman Sachs',
    industry: 'Finance',
    location: 'New York',
    graduationYear: '2018',
    bio: 'Investment banking professional with expertise in M&A transactions.',
    skills: ['Finance', 'Investment Banking', 'Analysis'],
    isMentor: false,
    isConnected: false,
    messageCount: 0,
  },
  {
    id: 4,
    name: 'Michael Park',
    image: 'https://i.pravatar.cc/150?img=4',
    title: 'Healthcare Consultant',
    company: 'McKinsey',
    industry: 'Healthcare',
    location: 'Chicago',
    graduationYear: '2020',
    bio: 'Healthcare strategy consultant passionate about improving patient outcomes.',
    skills: ['Consulting', 'Healthcare', 'Strategy'],
    isMentor: true,
    isConnected: true,
    messageCount: 5,
  },
  {
    id: 5,
    name: 'Lisa Wong',
    image: 'https://i.pravatar.cc/150?img=5',
    title: 'Marketing Director',
    company: 'Nike',
    industry: 'Marketing',
    location: 'Austin',
    graduationYear: '2017',
    bio: 'Digital marketing expert. Helping brands tell their stories effectively.',
    skills: ['Digital Marketing', 'Brand Strategy', 'Social Media'],
    isMentor: true,
    isConnected: false,
    messageCount: 0,
  },
  {
    id: 6,
    name: 'David Smith',
    image: 'https://i.pravatar.cc/150?img=6',
    title: 'Software Engineer',
    company: 'Apple',
    industry: 'Technology',
    location: 'Remote',
    graduationYear: '2022',
    bio: 'Full-stack developer passionate about scalable systems. Open to mentoring.',
    skills: ['React', 'Node.js', 'AWS'],
    isMentor: true,
    isConnected: false,
    messageCount: 0,
  },
];

// ========== STYLED COMPONENTS ==========
const AlumniCard = styled(Card)(({ theme }) => ({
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
  width: 120,
  height: 120,
  margin: '0 auto',
  border: `4px solid ${theme.palette.primary.main}`,
  boxShadow: theme.shadows[4],
}));

const FilterPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius * 2,
  marginBottom: theme.spacing(3),
  backgroundColor: alpha(theme.palette.primary.main, 0.02),
  border: `1px solid ${theme.palette.divider}`,
}));

const MentorBadge = styled(Chip)(({ theme }) => ({
  position: 'absolute',
  top: 16,
  right: 16,
  backgroundColor: theme.palette.success.main,
  color: theme.palette.success.contrastText,
  fontWeight: 600,
}));

const ConnectionStatus = styled(Box)(({ theme, isConnected }) => ({
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: isConnected ? alpha(theme.palette.success.main, 0.1) : alpha(theme.palette.info.main, 0.1),
  color: isConnected ? theme.palette.success.main : theme.palette.info.main,
  fontWeight: 600,
  fontSize: '0.875rem',
  textAlign: 'center',
  marginBottom: theme.spacing(1),
}));

// ========== PROFILE DETAIL DIALOG ==========
const ProfileDetailDialog = ({ open, profile, onClose, onConnect, onMessage }) => {
  if (!profile) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pb: 0 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Typography variant="h6">Profile</Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3} sx={{ mt: 2 }}>
          {/* Profile Header */}
          <Box sx={{ textAlign: 'center' }}>
            <Avatar src={profile.image} sx={{ width: 100, height: 100, mx: 'auto', mb: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {profile.name}
            </Typography>
            <Typography color="primary" sx={{ fontWeight: 600, mb: 1 }}>
              {profile.title}
            </Typography>
            <Typography color="textSecondary" sx={{ mb: 2 }}>
              {profile.company}
            </Typography>
            {profile.isMentor && (
              <Chip label="Available for Mentoring" size="small" color="success" variant="outlined" icon={<StarIcon />} />
            )}
          </Box>

          <Divider />

          {/* Bio */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              About
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {profile.bio}
            </Typography>
          </Box>

          {/* Details */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5 }}>
              Details
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <BusinessIcon fontSize="small" color="primary" />
                <Typography variant="body2">{profile.industry}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationIcon fontSize="small" color="primary" />
                <Typography variant="body2">{profile.location}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <SchoolIcon fontSize="small" color="primary" />
                <Typography variant="body2">Class of {profile.graduationYear}</Typography>
              </Box>
            </Stack>
          </Box>

          {/* Skills */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              Skills
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {profile.skills.map((skill) => (
                <Chip key={skill} label={skill} size="small" variant="outlined" />
              ))}
            </Box>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose}>Close</Button>
        {!profile.isConnected && (
          <Button variant="contained" onClick={() => onConnect(profile.id)}>
            Connect
          </Button>
        )}
        <Button variant="outlined" onClick={() => onMessage(profile.id)}>
          Message
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== MAIN NETWORK PAGE ==========
const NetworkPage = () => {
  const [alumni, setAlumni] = useState(initialAlumni);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedGradYear, setSelectedGradYear] = useState('All');
  const [filterMentorsOnly, setFilterMentorsOnly] = useState(false);
  const [filterConnected, setFilterConnected] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [tabValue, setTabValue] = useState('all');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [sortBy, setSortBy] = useState('name');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [anchorEl, setAnchorEl] = useState(null);

  // Filtered alumni
  const filteredAlumni = useMemo(() => {
    let result = alumni.filter((person) => {
      const matchesSearch =
        person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.title.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesIndustry = selectedIndustry === 'All' || person.industry === selectedIndustry;
      const matchesLocation = selectedLocation === 'All' || person.location === selectedLocation;
      const matchesGradYear = selectedGradYear === 'All' || person.graduationYear === selectedGradYear;
      const matchesMentors = !filterMentorsOnly || person.isMentor;
      const matchesConnected = !filterConnected || person.isConnected;
      const matchesTab =
        (tabValue === 'all') ||
        (tabValue === 'mentors' && person.isMentor) ||
        (tabValue === 'connected' && person.isConnected);

      return (
        matchesSearch &&
        matchesIndustry &&
        matchesLocation &&
        matchesGradYear &&
        matchesMentors &&
        matchesConnected &&
        matchesTab
      );
    });

    // Sort
    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'recent') {
      result.reverse();
    } else if (sortBy === 'mentor') {
      result.sort((a, b) => (b.isMentor ? 1 : -1));
    }

    return result;
  }, [alumni, searchTerm, selectedIndustry, selectedLocation, selectedGradYear, filterMentorsOnly, filterConnected, tabValue, sortBy]);

  // Pagination
  const paginatedAlumni = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAlumni.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredAlumni, currentPage]);

  const totalPages = Math.ceil(filteredAlumni.length / ITEMS_PER_PAGE);

  // Event handlers
  const handleSearch = useCallback((event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }, []);

  const handleConnect = useCallback((personId) => {
    setAlumni((prevAlumni) =>
      prevAlumni.map((person) =>
        person.id === personId ? { ...person, isConnected: true } : person
      )
    );
    setSnackbar({ open: true, message: 'Connection request sent!', severity: 'success' });
    setProfileDialogOpen(false);
  }, []);

  const handleMessage = useCallback((personId) => {
    setSnackbar({ open: true, message: 'Message window opened', severity: 'info' });
    setProfileDialogOpen(false);
  }, []);

  const handleViewProfile = useCallback((profile) => {
    setSelectedProfile(profile);
    setProfileDialogOpen(true);
  }, []);

  const handleMenuOpen = useCallback((event) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleMenuClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const handlePageChange = useCallback((event, page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedIndustry('All');
    setSelectedLocation('All');
    setSelectedGradYear('All');
    setFilterMentorsOnly(false);
    setFilterConnected(false);
    setCurrentPage(1);
    setSortBy('name');
  }, []);

  // ✅ FIXED: Find Mentors Button Handler
  const handleFindMentors = useCallback(() => {
    setFilterMentorsOnly(true); // Enable mentor filter
    setTabValue('mentors');      // Switch to mentors tab
    setSearchTerm('');           // Clear search
    setSelectedIndustry('All');  // Reset filters
    setSelectedLocation('All');
    setSelectedGradYear('All');
    setCurrentPage(1);           // Go to first page
    setSnackbar({ 
      open: true, 
      message: 'Showing available mentors...', 
      severity: 'info' 
    });
  }, []);

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar({ ...snackbar, open: false });
  }, [snackbar]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 0.5 }}>
              Your Network
            </Typography>
            <Typography color="textSecondary">
              Connect and interact with {alumni.length}+ fellow alumni
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="primary"
            startIcon={<StarIcon />}
            sx={{ textTransform: 'none', fontWeight: 600 }}
            onClick={handleFindMentors}
          >
            Find Mentors
          </Button>
        </Box>
      </Box>

      {/* Tabs */}
      <Paper sx={{ mb: 3, borderRadius: 2 }}>
        <Tabs
          value={tabValue}
          onChange={(event, newValue) => {
            setTabValue(newValue);
            setCurrentPage(1);
          }}
          textColor="primary"
          indicatorColor="primary"
          sx={{ p: 1 }}
        >
          <Tab label={`All Alumni (${alumni.length})`} value="all" />
          <Tab label={`Mentors (${alumni.filter((a) => a.isMentor).length})`} value="mentors" />
          <Tab label={`Connected (${alumni.filter((a) => a.isConnected).length})`} value="connected" />
        </Tabs>
      </Paper>

      {/* Filters */}
      <FilterPaper>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Filter & Search
          </Typography>
          {(filterMentorsOnly || filterConnected || selectedIndustry !== 'All' || selectedLocation !== 'All' || selectedGradYear !== 'All') && (
            <Button size="small" onClick={handleClearFilters} color="error">
              Reset Filters
            </Button>
          )}
        </Box>

        <Stack spacing={2}>
          {/* Search */}
          <TextField
            placeholder="Search by name, company, or title..."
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

          {/* Filter Grid */}
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={2.4}>
              <FormControl fullWidth size="small">
                <InputLabel>Industry</InputLabel>
                <Select
                  value={selectedIndustry}
                  onChange={(e) => {
                    setSelectedIndustry(e.target.value);
                    setCurrentPage(1);
                  }}
                  label="Industry"
                >
                  {INDUSTRIES.map((industry) => (
                    <MenuItem key={industry} value={industry}>
                      {industry}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={2.4}>
              <FormControl fullWidth size="small">
                <InputLabel>Location</InputLabel>
                <Select
                  value={selectedLocation}
                  onChange={(e) => {
                    setSelectedLocation(e.target.value);
                    setCurrentPage(1);
                  }}
                  label="Location"
                >
                  {LOCATIONS.map((location) => (
                    <MenuItem key={location} value={location}>
                      {location}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={2.4}>
              <FormControl fullWidth size="small">
                <InputLabel>Graduation Year</InputLabel>
                <Select
                  value={selectedGradYear}
                  onChange={(e) => {
                    setSelectedGradYear(e.target.value);
                    setCurrentPage(1);
                  }}
                  label="Graduation Year"
                >
                  {GRAD_YEARS.map((year) => (
                    <MenuItem key={year} value={year}>
                      {year}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={2.4}>
              <FormControl fullWidth size="small">
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  label="Sort By"
                >
                  <MenuItem value="name">Name</MenuItem>
                  <MenuItem value="recent">Most Recent</MenuItem>
                  <MenuItem value="mentor">Mentors First</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={2.4}>
              <Button
                fullWidth
                variant="outlined"
                onClick={handleClearFilters}
                sx={{ height: '40px' }}
              >
                Clear All
              </Button>
            </Grid>
          </Grid>

          {/* Checkboxes */}
          <Stack direction="row" spacing={3}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={filterMentorsOnly}
                  onChange={(e) => {
                    setFilterMentorsOnly(e.target.checked);
                    setCurrentPage(1);
                  }}
                />
              }
              label="Mentors Only"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={filterConnected}
                  onChange={(e) => {
                    setFilterConnected(e.target.checked);
                    setCurrentPage(1);
                  }}
                />
              }
              label="Connected Only"
            />
          </Stack>

          {/* Results count */}
          <Typography variant="caption" color="textSecondary">
            Showing {paginatedAlumni.length} of {filteredAlumni.length} alumni
          </Typography>
        </Stack>
      </FilterPaper>

      {/* Alumni Grid */}
      {paginatedAlumni.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <PeopleIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
            No alumni found
          </Typography>
          <Typography color="textSecondary" sx={{ mb: 3 }}>
            Try adjusting your filters
          </Typography>
          <Button variant="outlined" onClick={handleClearFilters}>
            Clear Filters
          </Button>
        </Box>
      ) : (
        <>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {paginatedAlumni.map((person) => (
              <Grid item xs={12} sm={6} md={4} key={person.id}>
                <AlumniCard elevation={2}>
                  {/* Card Header with Badge */}
                  <Box sx={{ position: 'relative', p: 2, pb: 0 }}>
                    {person.isMentor && <MentorBadge label="Mentor" icon={<CheckIcon />} />}
                    <AvatarLarge src={person.image} alt={person.name} />
                  </Box>

                  {/* Card Content */}
                  <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                    <ConnectionStatus isConnected={person.isConnected}>
                      {person.isConnected ? '✓ Connected' : 'Connect'}
                    </ConnectionStatus>

                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                      {person.name}
                    </Typography>

                    <Typography color="primary" sx={{ fontWeight: 600, mb: 0.5 }}>
                      {person.title}
                    </Typography>

                    <Typography color="textSecondary" variant="body2" sx={{ mb: 1.5 }}>
                      {person.company}
                    </Typography>

                    {/* Location & Info */}
                    <Stack direction="row" spacing={1} sx={{ justifyContent: 'center', mb: 2, flexWrap: 'wrap' }}>
                      <Chip
                        icon={<LocationIcon />}
                        label={person.location}
                        size="small"
                        variant="outlined"
                      />
                      <Chip
                        icon={<SchoolIcon />}
                        label={`'${person.graduationYear.slice(-2)}`}
                        size="small"
                        variant="outlined"
                      />
                    </Stack>

                    {/* Bio */}
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      sx={{
                        mb: 2,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {person.bio}
                    </Typography>

                    {/* Skills */}
                    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', justifyContent: 'center' }}>
                      {person.skills.slice(0, 2).map((skill) => (
                        <Chip key={skill} label={skill} size="small" variant="outlined" />
                      ))}
                    </Box>
                  </CardContent>

                  {/* Card Actions */}
                  <Divider />
                  <CardActions sx={{ justifyContent: 'space-between', p: 1.5 }}>
                    <Tooltip title="View Profile">
                      <Button
                        size="small"
                        startIcon={<VisibilityIcon />}
                        onClick={() => handleViewProfile(person)}
                      >
                        Profile
                      </Button>
                    </Tooltip>

                    {!person.isConnected && (
                      <Tooltip title="Send Connection Request">
                        <Button
                          size="small"
                          variant="contained"
                          startIcon={<AddIcon />}
                          onClick={() => handleConnect(person.id)}
                        >
                          Connect
                        </Button>
                      </Tooltip>
                    )}

                    <Tooltip title="Send Message">
                      <IconButton
                        size="small"
                        onClick={() => handleMessage(person.id)}
                      >
                        <Badge badgeContent={person.messageCount > 0 ? person.messageCount : 0} color="error">
                          <MessageIcon />
                        </Badge>
                      </IconButton>
                    </Tooltip>

                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuOpen(e, person)}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </CardActions>
                </AlumniCard>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
                size="large"
                showFirstButton
                showLastButton
              />
            </Box>
          )}
        </>
      )}

      {/* Profile Detail Dialog */}
      <ProfileDetailDialog
        open={profileDialogOpen}
        profile={selectedProfile}
        onClose={() => {
          setProfileDialogOpen(false);
          setSelectedProfile(null);
        }}
        onConnect={handleConnect}
        onMessage={handleMessage}
      />

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>Report Profile</MenuItem>
        <MenuItem onClick={handleMenuClose}>Block User</MenuItem>
        <MenuItem onClick={handleMenuClose}>Share Profile</MenuItem>
      </Menu>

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

export default NetworkPage;
