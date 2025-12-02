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
  School as SchoolIcon,
  LocationOn as LocationIcon,
  Code as CodeIcon,
  Add as AddIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  MoreVert as MoreVertIcon,
  Message as MessageIcon,
  Visibility as VisibilityIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';

// ========== CONSTANTS ==========
const ITEMS_PER_PAGE = 9;
const MAJORS = ['All', 'Computer Science', 'Business', 'Engineering', 'Finance', 'Marketing', 'Design', 'Data Science'];
const LOCATIONS = ['All', 'On-Campus', 'Remote', 'Hybrid'];
const YEARS = ['All', 'Freshman', 'Sophomore', 'Junior', 'Senior'];
const INTERESTS = ['All', 'Startups', 'Tech', 'Internships', 'Leadership', 'Entrepreneurship', 'Research', 'Consulting'];

// ========== SAMPLE STUDENT DATA ==========
const initialStudents = [
  {
    id: 1,
    name: 'Priya Sharma',
    avatar: 'S',
    title: 'Full-Stack Developer',
    major: 'Computer Science',
    year: 'Senior',
    location: 'On-Campus',
    bio: 'Passionate about building web applications. Seeking internship opportunities in tech.',
    skills: ['React', 'Node.js', 'Python'],
    interests: ['Startups', 'Tech'],
    gpa: '3.8',
    isConnected: false,
    messageCount: 0,
    isLooking: true,
  },
  {
    id: 2,
    name: 'James Wilson',
    avatar: 'J',
    title: 'Data Science Enthusiast',
    major: 'Data Science',
    year: 'Junior',
    location: 'On-Campus',
    bio: 'Working on ML projects. Interested in learning from industry professionals.',
    skills: ['Python', 'Machine Learning', 'SQL'],
    interests: ['Tech', 'Research'],
    gpa: '3.7',
    isConnected: false,
    messageCount: 0,
    isLooking: true,
  },
  {
    id: 3,
    name: 'Amanda Lee',
    avatar: 'A',
    title: 'Business Analyst',
    major: 'Business',
    year: 'Senior',
    location: 'Remote',
    bio: 'Interested in strategy and consulting. Looking for mentorship from professionals.',
    skills: ['Analytics', 'Excel', 'Communication'],
    interests: ['Consulting', 'Leadership'],
    gpa: '3.9',
    isConnected: true,
    messageCount: 2,
    isLooking: true,
  },
  {
    id: 4,
    name: 'Marcus Johnson',
    avatar: 'M',
    title: 'Mobile App Developer',
    major: 'Computer Science',
    year: 'Junior',
    location: 'On-Campus',
    bio: 'Building iOS apps. Open to collaborating on projects with other students.',
    skills: ['Swift', 'iOS', 'Firebase'],
    interests: ['Startups', 'Tech'],
    gpa: '3.6',
    isConnected: false,
    messageCount: 0,
    isLooking: false,
  },
  {
    id: 5,
    name: 'Sophie Chen',
    avatar: 'S',
    title: 'Product Designer',
    major: 'Design',
    year: 'Senior',
    location: 'Hybrid',
    bio: 'UX/UI designer with passion for user research. Seeking design internships.',
    skills: ['Figma', 'Design Thinking', 'Prototyping'],
    interests: ['Design', 'Startups'],
    gpa: '3.75',
    isConnected: false,
    messageCount: 0,
    isLooking: true,
  },
  {
    id: 6,
    name: 'Arun Patel',
    avatar: 'A',
    title: 'Quantitative Analyst',
    major: 'Finance',
    year: 'Senior',
    location: 'On-Campus',
    bio: 'Math enthusiast interested in financial markets. Looking for trading internships.',
    skills: ['Python', 'Finance', 'Statistics'],
    interests: ['Consulting', 'Research'],
    gpa: '3.85',
    isConnected: false,
    messageCount: 0,
    isLooking: true,
  },
];

// ========== STYLED COMPONENTS ==========
const StudentCard = styled(Card)(({ theme }) => ({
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
  fontSize: '3rem',
  fontWeight: 700,
}));

const FilterPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius * 2,
  marginBottom: theme.spacing(3),
  backgroundColor: alpha(theme.palette.primary.main, 0.02),
  border: `1px solid ${theme.palette.divider}`,
}));

const LookingBadge = styled(Chip)(({ theme }) => ({
  position: 'absolute',
  top: 16,
  right: 16,
  backgroundColor: theme.palette.warning.main,
  color: theme.palette.warning.contrastText,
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
          <Typography variant="h6">Student Profile</Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3} sx={{ mt: 2 }}>
          {/* Profile Header */}
          <Box sx={{ textAlign: 'center' }}>
            <AvatarLarge>{profile.avatar}</AvatarLarge>
            <Typography variant="h6" sx={{ fontWeight: 700, mt: 2, mb: 0.5 }}>
              {profile.name}
            </Typography>
            <Typography color="primary" sx={{ fontWeight: 600, mb: 0.5 }}>
              {profile.title}
            </Typography>
            <Typography color="textSecondary" sx={{ mb: 2 }}>
              {profile.major} • {profile.year}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ justifyContent: 'center', mb: 2 }}>
              {profile.isLooking && (
                <Chip
                  icon={<TrendingUpIcon />}
                  label="Seeking Internship"
                  size="small"
                  color="warning"
                  variant="outlined"
                />
              )}
              <Chip
                label={`GPA: ${profile.gpa}`}
                size="small"
                color="primary"
                variant="outlined"
              />
            </Stack>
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
                <SchoolIcon fontSize="small" color="primary" />
                <Typography variant="body2">{profile.major}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CodeIcon fontSize="small" color="primary" />
                <Typography variant="body2">{profile.year}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationIcon fontSize="small" color="primary" />
                <Typography variant="body2">{profile.location}</Typography>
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

          {/* Interests */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              Interests
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {profile.interests.map((interest) => (
                <Chip key={interest} label={interest} size="small" color="primary" />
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

// ========== MAIN STUDENT NETWORK PAGE ==========
const StudentNetworkPage = () => {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMajor, setSelectedMajor] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedInterest, setSelectedInterest] = useState('All');
  const [filterLookingOnly, setFilterLookingOnly] = useState(false);
  const [filterConnected, setFilterConnected] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [tabValue, setTabValue] = useState('all');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [sortBy, setSortBy] = useState('name');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [anchorEl, setAnchorEl] = useState(null);

  // Filtered students
  const filteredStudents = useMemo(() => {
    let result = students.filter((person) => {
      const matchesSearch =
        person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.major.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.title.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesMajor = selectedMajor === 'All' || person.major === selectedMajor;
      const matchesLocation = selectedLocation === 'All' || person.location === selectedLocation;
      const matchesYear = selectedYear === 'All' || person.year === selectedYear;
      const matchesInterest = selectedInterest === 'All' || person.interests.includes(selectedInterest);
      const matchesLooking = !filterLookingOnly || person.isLooking;
      const matchesConnected = !filterConnected || person.isConnected;
      const matchesTab =
        (tabValue === 'all') ||
        (tabValue === 'internship' && person.isLooking) ||
        (tabValue === 'connected' && person.isConnected);

      return (
        matchesSearch &&
        matchesMajor &&
        matchesLocation &&
        matchesYear &&
        matchesInterest &&
        matchesLooking &&
        matchesConnected &&
        matchesTab
      );
    });

    // Sort
    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'gpa') {
      result.sort((a, b) => parseFloat(b.gpa) - parseFloat(a.gpa));
    } else if (sortBy === 'recent') {
      result.reverse();
    }

    return result;
  }, [students, searchTerm, selectedMajor, selectedLocation, selectedYear, selectedInterest, filterLookingOnly, filterConnected, tabValue, sortBy]);

  // Pagination
  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredStudents.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredStudents, currentPage]);

  const totalPages = Math.ceil(filteredStudents.length / ITEMS_PER_PAGE);

  // Event handlers
  const handleSearch = useCallback((event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }, []);

  const handleConnect = useCallback((personId) => {
    setStudents((prevStudents) =>
      prevStudents.map((person) =>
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
    setSelectedMajor('All');
    setSelectedLocation('All');
    setSelectedYear('All');
    setSelectedInterest('All');
    setFilterLookingOnly(false);
    setFilterConnected(false);
    setCurrentPage(1);
    setSortBy('name');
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
              Student Network
            </Typography>
            <Typography color="textSecondary">
              Connect and collaborate with {students.length}+ fellow students
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            sx={{ textTransform: 'none', fontWeight: 600 }}
          >
            Find Study Group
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
          <Tab label={`All Students (${students.length})`} value="all" />
          <Tab label={`Seeking Internship (${students.filter((s) => s.isLooking).length})`} value="internship" />
          <Tab label={`Connected (${students.filter((s) => s.isConnected).length})`} value="connected" />
        </Tabs>
      </Paper>

      {/* Filters */}
      <FilterPaper>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Filter & Search
        </Typography>

        <Stack spacing={2}>
          {/* Search */}
          <TextField
            placeholder="Search by name, major, or title..."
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
                <InputLabel>Major</InputLabel>
                <Select
                  value={selectedMajor}
                  onChange={(e) => {
                    setSelectedMajor(e.target.value);
                    setCurrentPage(1);
                  }}
                  label="Major"
                >
                  {MAJORS.map((major) => (
                    <MenuItem key={major} value={major}>
                      {major}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={2.4}>
              <FormControl fullWidth size="small">
                <InputLabel>Year</InputLabel>
                <Select
                  value={selectedYear}
                  onChange={(e) => {
                    setSelectedYear(e.target.value);
                    setCurrentPage(1);
                  }}
                  label="Year"
                >
                  {YEARS.map((year) => (
                    <MenuItem key={year} value={year}>
                      {year}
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
                <InputLabel>Interest</InputLabel>
                <Select
                  value={selectedInterest}
                  onChange={(e) => {
                    setSelectedInterest(e.target.value);
                    setCurrentPage(1);
                  }}
                  label="Interest"
                >
                  {INTERESTS.map((interest) => (
                    <MenuItem key={interest} value={interest}>
                      {interest}
                    </MenuItem>
                  ))}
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
                  checked={filterLookingOnly}
                  onChange={(e) => {
                    setFilterLookingOnly(e.target.checked);
                    setCurrentPage(1);
                  }}
                />
              }
              label="Seeking Internship"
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
            Showing {paginatedStudents.length} of {filteredStudents.length} students
          </Typography>
        </Stack>
      </FilterPaper>

      {/* Students Grid */}
      {paginatedStudents.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <PeopleIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
            No students found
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
            {paginatedStudents.map((person) => (
              <Grid item xs={12} sm={6} md={4} key={person.id}>
                <StudentCard elevation={2}>
                  {/* Card Header with Badge */}
                  <Box sx={{ position: 'relative', p: 2, pb: 0 }}>
                    {person.isLooking && (
                      <LookingBadge label="Seeking Internship" icon={<TrendingUpIcon />} />
                    )}
                    <AvatarLarge>{person.avatar}</AvatarLarge>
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
                      {person.major} • {person.year}
                    </Typography>

                    {/* Info Chips */}
                    <Stack direction="row" spacing={1} sx={{ justifyContent: 'center', mb: 2, flexWrap: 'wrap' }}>
                      <Chip
                        icon={<SchoolIcon />}
                        label={`GPA: ${person.gpa}`}
                        size="small"
                        variant="outlined"
                      />
                      <Chip
                        icon={<LocationIcon />}
                        label={person.location}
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
                      onClick={(e) => handleMenuOpen(e)}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </CardActions>
                </StudentCard>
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

export default StudentNetworkPage;
