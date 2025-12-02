import React, { useState, useCallback } from 'react';
import {
  Typography,
  Box,
  Container,
  Avatar,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Divider,
  Chip,
  IconButton,
  Tab,
  Tabs,
  Paper,
  Alert,
  Snackbar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Menu,
  FormControlLabel,
  Switch,
} from '@mui/material';
import {
  Edit as EditIcon,
  Close as CloseIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  LocationOn as LocationIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LinkedIn as LinkedInIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  Verified as VerifiedIcon,
  Settings as SettingsIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';

// ========== STYLED COMPONENTS ==========
const ProfileHeader = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: theme.palette.primary.contrastText,
  borderRadius: theme.shape.borderRadius * 2,
}));

const AvatarLarge = styled(Avatar)(({ theme }) => ({
  width: 140,
  height: 140,
  fontSize: '3rem',
  fontWeight: 700,
  border: `4px solid ${theme.palette.primary.contrastText}`,
  boxShadow: theme.shadows[4],
}));

const InfoCard = styled(Card)(({ theme }) => ({
  transition: theme.transitions.create(['transform', 'box-shadow'], {
    duration: 300,
  }),
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[8],
  },
}));

const SkillChip = styled(Chip)(({ theme }) => ({
  margin: theme.spacing(0.5),
  height: 32,
  fontSize: '0.875rem',
  fontWeight: 500,
}));

// ========== SAMPLE USER DATA ==========
const initialProfileData = {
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
};

// ========== EDIT PROFILE DIALOG ==========
const EditProfileDialog = ({ open, onClose, data, onSave, isSaving }) => {
  const [formData, setFormData] = useState(data);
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
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    return newErrors;
  };

  const handleSave = useCallback(() => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSave(formData);
  }, [formData, onSave]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Edit Profile</Typography>
          <IconButton onClick={onClose} size="small" disabled={isSaving}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          <TextField
            fullWidth
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            error={!!errors.firstName}
            helperText={errors.firstName}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            error={!!errors.lastName}
            helperText={errors.lastName}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            type="email"
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            error={!!errors.email}
            helperText={errors.email}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            error={!!errors.phone}
            helperText={errors.phone}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Location"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            error={!!errors.location}
            helperText={errors.location}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Current Title"
            name="currentTitle"
            value={formData.currentTitle}
            onChange={handleInputChange}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Company"
            name="company"
            value={formData.company}
            onChange={handleInputChange}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Bio"
            name="bio"
            value={formData.bio}
            onChange={handleInputChange}
            disabled={isSaving}
            multiline
            rows={3}
            size="small"
          />

          <TextField
            fullWidth
            label="LinkedIn Profile"
            name="linkedIn"
            value={formData.linkedIn}
            onChange={handleInputChange}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Portfolio Website"
            name="portfolio"
            value={formData.portfolio}
            onChange={handleInputChange}
            disabled={isSaving}
            size="small"
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} disabled={isSaving}>
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          disabled={isSaving}
          startIcon={isSaving ? <CircularProgress size={20} /> : <SaveIcon />}
        >
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== EXPERIENCE DIALOG ==========
const ExperienceDialog = ({ open, onClose, onSave, isSaving, editingExp = null }) => {
  const [formData, setFormData] = useState(
    editingExp || {
      title: '',
      company: '',
      duration: '',
      description: '',
      isCurrently: false,
    }
  );

  const handleInputChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }, []);

  const handleSave = useCallback(() => {
    if (formData.title && formData.company) {
      onSave(formData);
      setFormData({
        title: '',
        company: '',
        duration: '',
        description: '',
        isCurrently: false,
      });
    }
  }, [formData, onSave]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{editingExp ? 'Edit Experience' : 'Add Experience'}</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          <TextField
            fullWidth
            label="Job Title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Company"
            name="company"
            value={formData.company}
            onChange={handleInputChange}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Duration (e.g., Jan 2020 - Present)"
            name="duration"
            value={formData.duration}
            onChange={handleInputChange}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            disabled={isSaving}
            multiline
            rows={3}
            size="small"
          />

          <FormControlLabel
            control={
              <Switch
                name="isCurrently"
                checked={formData.isCurrently}
                onChange={handleInputChange}
                disabled={isSaving}
              />
            }
            label="Currently Working Here"
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} disabled={isSaving}>
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          disabled={isSaving}
        >
          {editingExp ? 'Update Experience' : 'Add Experience'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== EDUCATION DIALOG ==========
const EducationDialog = ({ open, onClose, onSave, isSaving, editingEdu = null }) => {
  const [formData, setFormData] = useState(
    editingEdu || {
      school: '',
      degree: '',
      graduationYear: '',
    }
  );

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleSave = useCallback(() => {
    if (formData.school && formData.degree) {
      onSave(formData);
      setFormData({
        school: '',
        degree: '',
        graduationYear: '',
      });
    }
  }, [formData, onSave]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{editingEdu ? 'Edit Education' : 'Add Education'}</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          <TextField
            fullWidth
            label="School/University"
            name="school"
            value={formData.school}
            onChange={handleInputChange}
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Degree"
            name="degree"
            value={formData.degree}
            onChange={handleInputChange}
            placeholder="e.g., B.S. Computer Science"
            disabled={isSaving}
            size="small"
          />

          <TextField
            fullWidth
            label="Graduation Year"
            name="graduationYear"
            value={formData.graduationYear}
            onChange={handleInputChange}
            placeholder="e.g., 2018"
            disabled={isSaving}
            size="small"
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} disabled={isSaving}>
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          disabled={isSaving}
        >
          {editingEdu ? 'Update Education' : 'Add Education'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== SKILLS DIALOG ==========
const SkillsDialog = ({ open, onClose, onSave, isSaving, skills = [] }) => {
  const [skillInput, setSkillInput] = useState('');
  const [skillList, setSkillList] = useState(skills);

  const handleAddSkill = useCallback(() => {
    if (skillInput.trim() && !skillList.includes(skillInput.trim())) {
      setSkillList((prev) => [...prev, skillInput.trim()]);
      setSkillInput('');
    }
  }, [skillInput, skillList]);

  const handleRemoveSkill = useCallback((skillToRemove) => {
    setSkillList((prev) => prev.filter((skill) => skill !== skillToRemove));
  }, []);

  const handleSave = useCallback(() => {
    onSave(skillList);
  }, [skillList, onSave]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Edit Skills</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Stack direction="row" spacing={1}>
            <TextField
              fullWidth
              label="Add a skill"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleAddSkill();
                }
              }}
              disabled={isSaving}
              size="small"
            />
            <Button
              variant="contained"
              onClick={handleAddSkill}
              disabled={isSaving || !skillInput.trim()}
              sx={{ minWidth: 100 }}
            >
              Add
            </Button>
          </Stack>

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              Current Skills ({skillList.length})
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {skillList.length > 0 ? (
                skillList.map((skill) => (
                  <Chip
                    key={skill}
                    label={skill}
                    onDelete={() => handleRemoveSkill(skill)}
                    color="primary"
                    variant="outlined"
                  />
                ))
              ) : (
                <Typography variant="body2" color="textSecondary">
                  No skills added yet
                </Typography>
              )}
            </Box>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} disabled={isSaving}>
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          disabled={isSaving}
        >
          Save Skills
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== SETTINGS DIALOG ==========
const SettingsDialog = ({ open, onClose, profileData, onSave, isSaving }) => {
  const [settings, setSettings] = useState({
    profileVisibility: profileData.profileVisibility,
    emailNotifications: true,
    searchVisible: true,
  });

  const handleToggle = useCallback((setting) => {
    setSettings((prev) => ({
      ...prev,
      [setting]: !prev[setting],
    }));
  }, []);

  const handleSave = useCallback(() => {
    onSave(settings);
  }, [settings, onSave]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Profile Settings</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3} sx={{ mt: 2 }}>
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Visibility
            </Typography>
            <FormControl fullWidth size="small">
              <InputLabel>Profile Visibility</InputLabel>
              <Select
                value={settings.profileVisibility}
                onChange={(e) => setSettings((prev) => ({ ...prev, profileVisibility: e.target.value }))}
                label="Profile Visibility"
              >
                <MenuItem value="Public">Public</MenuItem>
                <MenuItem value="Private">Private</MenuItem>
                <MenuItem value="Alumni Only">Alumni Only</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Divider />

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Notifications
            </Typography>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.emailNotifications}
                  onChange={() => handleToggle('emailNotifications')}
                />
              }
              label="Email Notifications"
            />
          </Box>

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Visibility in Search
            </Typography>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.searchVisible}
                  onChange={() => handleToggle('searchVisible')}
                />
              }
              label="Show in alumni search"
            />
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} disabled={isSaving}>
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          disabled={isSaving}
        >
          Save Settings
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== MAIN PROFILE PAGE ==========
const ProfilePage = () => {
  const [profileData, setProfileData] = useState(initialProfileData);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [experienceDialogOpen, setExperienceDialogOpen] = useState(false);
  const [educationDialogOpen, setEducationDialogOpen] = useState(false);
  const [skillsDialogOpen, setSkillsDialogOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [tabValue, setTabValue] = useState('overview');
  const [isSaving, setIsSaving] = useState(false);
  const [editingExp, setEditingExp] = useState(null);
  const [editingEdu, setEditingEdu] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [anchorEl, setAnchorEl] = useState(null);

  const handleSaveProfile = useCallback(async (updatedData) => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setProfileData((prev) => ({
      ...prev,
      ...updatedData,
      lastUpdated: new Date().toISOString().split('T')[0],
    }));

    setSnackbar({
      open: true,
      message: 'Profile updated successfully!',
      severity: 'success',
    });

    setEditDialogOpen(false);
    setIsSaving(false);
  }, []);

  const handleAddExperience = useCallback(async (experienceData) => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (editingExp) {
      setProfileData((prev) => ({
        ...prev,
        experience: prev.experience.map((exp) =>
          exp.id === editingExp.id ? { ...experienceData, id: editingExp.id } : exp
        ),
      }));
      setSnackbar({
        open: true,
        message: 'Experience updated successfully!',
        severity: 'success',
      });
      setEditingExp(null);
    } else {
      const newExperience = {
        id: Math.max(...profileData.experience.map((e) => e.id), 0) + 1,
        ...experienceData,
      };

      setProfileData((prev) => ({
        ...prev,
        experience: [newExperience, ...prev.experience],
      }));

      setSnackbar({
        open: true,
        message: 'Experience added successfully!',
        severity: 'success',
      });
    }

    setExperienceDialogOpen(false);
    setIsSaving(false);
  }, [editingExp, profileData]);

  const handleAddEducation = useCallback(async (educationData) => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (editingEdu) {
      setProfileData((prev) => ({
        ...prev,
        education: prev.education.map((edu) =>
          edu.id === editingEdu.id ? { ...educationData, id: editingEdu.id } : edu
        ),
      }));
      setSnackbar({
        open: true,
        message: 'Education updated successfully!',
        severity: 'success',
      });
      setEditingEdu(null);
    } else {
      const newEducation = {
        id: Math.max(...profileData.education.map((e) => e.id), 0) + 1,
        ...educationData,
      };

      setProfileData((prev) => ({
        ...prev,
        education: [...prev.education, newEducation],
      }));

      setSnackbar({
        open: true,
        message: 'Education added successfully!',
        severity: 'success',
      });
    }

    setEducationDialogOpen(false);
    setIsSaving(false);
  }, [editingEdu, profileData]);

  const handleSaveSkills = useCallback(async (skills) => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setProfileData((prev) => ({
      ...prev,
      skills,
    }));

    setSnackbar({
      open: true,
      message: 'Skills updated successfully!',
      severity: 'success',
    });

    setSkillsDialogOpen(false);
    setIsSaving(false);
  }, []);

  const handleSaveSettings = useCallback(async (settings) => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setProfileData((prev) => ({
      ...prev,
      profileVisibility: settings.profileVisibility,
    }));

    setSnackbar({
      open: true,
      message: 'Settings updated successfully!',
      severity: 'success',
    });

    setSettingsDialogOpen(false);
    setIsSaving(false);
  }, []);

  const handleDeleteExperience = useCallback((expId) => {
    setProfileData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== expId),
    }));
    setSnackbar({
      open: true,
      message: 'Experience deleted!',
      severity: 'success',
    });
  }, []);

  const handleDeleteEducation = useCallback((eduId) => {
    setProfileData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== eduId),
    }));
    setSnackbar({
      open: true,
      message: 'Education deleted!',
      severity: 'success',
    });
  }, []);

  const handleShareProfile = useCallback(() => {
    const profileLink = `${window.location.origin}/profile/${profileData.firstName.toLowerCase()}`;
    if (navigator.share) {
      navigator.share({
        title: `${profileData.firstName} ${profileData.lastName}'s Profile`,
        text: `Check out my profile: ${profileData.currentTitle} at ${profileData.company}`,
        url: profileLink,
      });
    } else {
      navigator.clipboard.writeText(profileLink);
      setSnackbar({
        open: true,
        message: 'Profile link copied to clipboard!',
        severity: 'success',
      });
    }
    setAnchorEl(null);
  }, [profileData]);

  const handleExportResume = useCallback(() => {
    const resumeContent = `
${profileData.firstName} ${profileData.lastName}
${profileData.currentTitle}
${profileData.email} | ${profileData.phone} | ${profileData.location}

ABOUT
${profileData.bio}

EXPERIENCE
${profileData.experience
  .map(
    (exp) => `
${exp.title}
${exp.company} | ${exp.duration}
${exp.description}
`
  )
  .join('\n')}

EDUCATION
${profileData.education
  .map(
    (edu) => `
${edu.degree}
${edu.school} | ${edu.graduationYear}
`
  )
  .join('\n')}

SKILLS
${profileData.skills.join(', ')}
`;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(resumeContent));
    element.setAttribute('download', `${profileData.firstName}_${profileData.lastName}_Resume.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    setSnackbar({
      open: true,
      message: 'Resume exported successfully!',
      severity: 'success',
    });
    setAnchorEl(null);
  }, [profileData]);

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar({ ...snackbar, open: false });
  }, [snackbar]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Profile Header */}
      <ProfileHeader elevation={0}>
        <CardContent sx={{ pt: 4, pb: 4 }}>
          <Grid container spacing={3} alignItems="flex-start">
            <Grid item>
              <AvatarLarge>{profileData.avatar}</AvatarLarge>
            </Grid>

            <Grid item xs sm md>
              <Box sx={{ mt: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {profileData.firstName} {profileData.lastName}
                  </Typography>
                  {profileData.isVerified && (
                    <VerifiedIcon sx={{ color: 'success.light' }} />
                  )}
                </Box>

                <Typography variant="h6" sx={{ fontWeight: 500, mb: 2 }}>
                  {profileData.currentTitle} at {profileData.company}
                </Typography>

                <Stack direction="row" spacing={2} sx={{ mb: 2, flexWrap: 'wrap' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LocationIcon fontSize="small" />
                    <Typography variant="body2">{profileData.location}</Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <EmailIcon fontSize="small" />
                    <Typography variant="body2">{profileData.email}</Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <PhoneIcon fontSize="small" />
                    <Typography variant="body2">{profileData.phone}</Typography>
                  </Box>
                </Stack>

                <Typography variant="body2" sx={{ mb: 2, maxWidth: 600 }}>
                  {profileData.bio}
                </Typography>

                <Button
                  variant="contained"
                  color="inherit"
                  startIcon={<EditIcon />}
                  onClick={() => setEditDialogOpen(true)}
                >
                  Edit Profile
                </Button>
              </Box>
            </Grid>

            <Grid item xs={12} sm="auto">
              <Stack spacing={1}>
                <Button
                  fullWidth
                  variant="outlined"
                  color="inherit"
                  startIcon={<ShareIcon />}
                  onClick={handleShareProfile}
                >
                  Share Profile
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  color="inherit"
                  startIcon={<DownloadIcon />}
                  onClick={handleExportResume}
                >
                  Export Resume
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  color="inherit"
                  startIcon={<SettingsIcon />}
                  onClick={() => setSettingsDialogOpen(true)}
                >
                  Settings
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </CardContent>
      </ProfileHeader>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          textColor="primary"
          indicatorColor="primary"
        >
          <Tab label="Overview" value="overview" />
          <Tab label="Experience" value="experience" />
          <Tab label="Education" value="education" />
          <Tab label="Skills" value="skills" />
        </Tabs>
      </Paper>

      {/* Overview Tab */}
      {tabValue === 'overview' && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <InfoCard>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  About
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={{ lineHeight: 1.7 }}>
                  {profileData.bio}
                </Typography>
              </CardContent>
            </InfoCard>
          </Grid>

          <Grid item xs={12} sm={6}>
            <InfoCard>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Contact Information
                </Typography>
                <Stack spacing={1.5}>
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      EMAIL
                    </Typography>
                    <Typography variant="body2">{profileData.email}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      PHONE
                    </Typography>
                    <Typography variant="body2">{profileData.phone}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      LOCATION
                    </Typography>
                    <Typography variant="body2">{profileData.location}</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </InfoCard>
          </Grid>

          <Grid item xs={12} sm={6}>
            <InfoCard>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Social Links
                </Typography>
                <Stack spacing={1.5}>
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      LINKEDIN
                    </Typography>
                    <Typography
                      variant="body2"
                      component="a"
                      href={`https://${profileData.linkedIn}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                    >
                      {profileData.linkedIn}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      PORTFOLIO
                    </Typography>
                    <Typography
                      variant="body2"
                      component="a"
                      href={`https://${profileData.portfolio}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                    >
                      {profileData.portfolio}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </InfoCard>
          </Grid>

          <Grid item xs={12}>
            <InfoCard>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Profile Statistics
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                        {profileData.experience.length}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Experiences
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                        {profileData.education.length}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Education
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                        {profileData.skills.length}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Skills
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        {profileData.lastUpdated}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Last Updated
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </InfoCard>
          </Grid>
        </Grid>
      )}

      {/* Experience Tab */}
      {tabValue === 'experience' && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Button
              variant="contained"
              startIcon={<WorkIcon />}
              onClick={() => {
                setEditingExp(null);
                setExperienceDialogOpen(true);
              }}
              sx={{ mb: 2 }}
            >
              Add Experience
            </Button>
          </Grid>

          {profileData.experience.map((exp) => (
            <Grid item xs={12} key={exp.id}>
              <InfoCard>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {exp.title}
                      </Typography>
                      <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
                        {exp.company}
                      </Typography>
                    </Box>
                    {exp.isCurrently && (
                      <Chip label="Currently Working" color="success" size="small" />
                    )}
                  </Box>

                  <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 1.5 }}>
                    {exp.duration}
                  </Typography>

                  <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                    {exp.description}
                  </Typography>

                  <Stack direction="row" spacing={1}>
                    <Button
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => {
                        setEditingExp(exp);
                        setExperienceDialogOpen(true);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleDeleteExperience(exp.id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </CardContent>
              </InfoCard>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Education Tab */}
      {tabValue === 'education' && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Button
              variant="contained"
              startIcon={<SchoolIcon />}
              onClick={() => {
                setEditingEdu(null);
                setEducationDialogOpen(true);
              }}
              sx={{ mb: 2 }}
            >
              Add Education
            </Button>
          </Grid>

          {profileData.education.map((edu) => (
            <Grid item xs={12} key={edu.id}>
              <InfoCard>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'start', gap: 2, mb: 2 }}>
                    <SchoolIcon sx={{ mt: 0.5, color: 'primary.main' }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {edu.school}
                      </Typography>
                      <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
                        {edu.degree}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Graduated: {edu.graduationYear}
                      </Typography>
                    </Box>
                  </Box>

                  <Stack direction="row" spacing={1}>
                    <Button
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => {
                        setEditingEdu(edu);
                        setEducationDialogOpen(true);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleDeleteEducation(edu.id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </CardContent>
              </InfoCard>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Skills Tab */}
      {tabValue === 'skills' && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Button
              variant="contained"
              onClick={() => setSkillsDialogOpen(true)}
              sx={{ mb: 2 }}
            >
              Edit Skills
            </Button>
          </Grid>

          <Grid item xs={12}>
            <InfoCard>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Skills ({profileData.skills.length})
                </Typography>
                <Box>
                  {profileData.skills.length > 0 ? (
                    profileData.skills.map((skill) => (
                      <SkillChip key={skill} label={skill} variant="outlined" />
                    ))
                  ) : (
                    <Typography variant="body2" color="textSecondary">
                      No skills added yet. Click "Edit Skills" to add some!
                    </Typography>
                  )}
                </Box>
              </CardContent>
            </InfoCard>
          </Grid>
        </Grid>
      )}

      {/* Edit Profile Dialog */}
      <EditProfileDialog
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        data={profileData}
        onSave={handleSaveProfile}
        isSaving={isSaving}
      />

      {/* Experience Dialog */}
      <ExperienceDialog
        open={experienceDialogOpen}
        onClose={() => {
          setExperienceDialogOpen(false);
          setEditingExp(null);
        }}
        onSave={handleAddExperience}
        isSaving={isSaving}
        editingExp={editingExp}
      />

      {/* Education Dialog */}
      <EducationDialog
        open={educationDialogOpen}
        onClose={() => {
          setEducationDialogOpen(false);
          setEditingEdu(null);
        }}
        onSave={handleAddEducation}
        isSaving={isSaving}
        editingEdu={editingEdu}
      />

      {/* Skills Dialog */}
      <SkillsDialog
        open={skillsDialogOpen}
        onClose={() => setSkillsDialogOpen(false)}
        onSave={handleSaveSkills}
        isSaving={isSaving}
        skills={profileData.skills}
      />

      {/* Settings Dialog */}
      <SettingsDialog
        open={settingsDialogOpen}
        onClose={() => setSettingsDialogOpen(false)}
        profileData={profileData}
        onSave={handleSaveSettings}
        isSaving={isSaving}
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

export default ProfilePage;
