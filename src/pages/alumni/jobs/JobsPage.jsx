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
  Chip,
  TextField,
  InputAdornment,
  Tab,
  Tabs,
  Paper,
  Avatar,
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
  Tooltip,
  Alert,
  Snackbar,
  Rating,
  FormControlLabel,
  Checkbox,
  CircularProgress,
} from '@mui/material';
import {
  Search as SearchIcon,
  Business as BusinessIcon,
  LocationOn as LocationIcon,
  AttachMoney as MoneyIcon,
  Schedule as ScheduleIcon,
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
  Close as CloseIcon,
  Share as ShareIcon,
  Send as SendIcon,
  CheckCircle as CheckCircleIcon,
  AccessTime as AccessTimeIcon,
  People as PeopleIcon,
  AttachFile as AttachFileIcon,
  Corporate as CorporateIcon,
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';

// ========== CONSTANTS ==========
const ITEMS_PER_PAGE = 8;
const JOB_TYPES = ['All', 'Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'];
const EXPERIENCE_LEVELS = ['All', 'Entry Level', 'Mid Level', 'Senior', 'Executive'];
const SALARY_RANGES = [
  { label: 'All', min: 0, max: 999999 },
  { label: '$0 - $50K', min: 0, max: 50000 },
  { label: '$50K - $100K', min: 50000, max: 100000 },
  { label: '$100K - $150K', min: 100000, max: 150000 },
  { label: '$150K+', min: 150000, max: 999999 },
];
const CATEGORIES = ['All', 'Technology', 'Finance', 'Healthcare', 'Sales', 'Marketing', 'Design', 'Operations'];
const LOCATIONS = ['All', 'Remote', 'New York', 'San Francisco', 'Los Angeles', 'Chicago', 'Boston', 'Austin'];

// ========== SAMPLE JOBS DATA ==========
const initialJobs = [
  {
    id: 1,
    title: 'Senior React Developer',
    company: 'Google',
    location: 'San Francisco',
    remote: 'Hybrid',
    salaryMin: 150000,
    salaryMax: 200000,
    type: 'Full-time',
    experience: 'Senior',
    category: 'Technology',
    description: 'We are looking for an experienced React developer to join our team. You will work on cutting-edge projects that impact millions of users worldwide.',
    requirements: ['5+ years React experience', 'TypeScript', 'Node.js', 'GraphQL'],
    postedDate: '2024-12-01',
    applicants: 45,
    views: 1200,
    rating: 4.8,
    isSaved: false,
    isApplied: false,
    postedBy: 'Google HR',
  },
  {
    id: 2,
    title: 'Data Scientist',
    company: 'Meta',
    location: 'Los Angeles',
    remote: 'Remote',
    salaryMin: 160000,
    salaryMax: 220000,
    type: 'Full-time',
    experience: 'Mid Level',
    category: 'Technology',
    description: 'Join our data science team and build ML models that shape the future of social media. Work with state-of-the-art tools and talented engineers.',
    requirements: ['Python', 'Machine Learning', 'SQL', 'TensorFlow'],
    postedDate: '2024-11-28',
    applicants: 82,
    views: 2100,
    rating: 4.6,
    isSaved: false,
    isApplied: false,
    postedBy: 'Meta HR',
  },
  {
    id: 3,
    title: 'Product Manager',
    company: 'Apple',
    location: 'Remote',
    remote: 'Remote',
    salaryMin: 140000,
    salaryMax: 190000,
    type: 'Full-time',
    experience: 'Senior',
    category: 'Technology',
    description: 'Lead product strategy and development for our innovative consumer products. Collaborate with design, engineering, and marketing teams.',
    requirements: ['7+ years PM experience', 'Consumer tech', 'Leadership', 'Analytics'],
    postedDate: '2024-11-30',
    applicants: 34,
    views: 890,
    rating: 4.9,
    isSaved: false,
    isApplied: false,
    postedBy: 'Apple Careers',
  },
  {
    id: 4,
    title: 'UX/UI Designer',
    company: 'Netflix',
    location: 'Los Angeles',
    remote: 'Hybrid',
    salaryMin: 100000,
    salaryMax: 140000,
    type: 'Full-time',
    experience: 'Mid Level',
    category: 'Design',
    description: 'Design engaging user experiences for millions of subscribers. Work with cross-functional teams to create beautiful and intuitive interfaces.',
    requirements: ['Figma', 'Prototyping', 'User Research', '3+ years experience'],
    postedDate: '2024-12-02',
    applicants: 56,
    views: 1450,
    rating: 4.7,
    isSaved: false,
    isApplied: false,
    postedBy: 'Netflix Studios',
  },
  {
    id: 5,
    title: 'Financial Analyst',
    company: 'Goldman Sachs',
    location: 'New York',
    remote: 'On-site',
    salaryMin: 120000,
    salaryMax: 170000,
    type: 'Full-time',
    experience: 'Entry Level',
    category: 'Finance',
    description: 'Analyze financial data and create comprehensive reports. Support our investment team in making critical decisions.',
    requirements: ['Excel', 'Financial Modeling', 'SQL', 'Communication'],
    postedDate: '2024-11-27',
    applicants: 128,
    views: 3200,
    rating: 4.5,
    isSaved: false,
    isApplied: false,
    postedBy: 'Goldman Sachs HR',
  },
  {
    id: 6,
    title: 'Marketing Manager',
    company: 'Nike',
    location: 'Boston',
    remote: 'Hybrid',
    salaryMin: 80000,
    salaryMax: 120000,
    type: 'Full-time',
    experience: 'Mid Level',
    category: 'Marketing',
    description: 'Lead marketing campaigns and drive brand growth. Collaborate with creative and analytics teams to maximize ROI.',
    requirements: ['5+ years marketing', 'Campaign management', 'Analytics', 'Leadership'],
    postedDate: '2024-12-01',
    applicants: 43,
    views: 1100,
    rating: 4.4,
    isSaved: false,
    isApplied: false,
    postedBy: 'Nike Careers',
  },
  {
    id: 7,
    title: 'DevOps Engineer',
    company: 'Amazon',
    location: 'Remote',
    remote: 'Remote',
    salaryMin: 130000,
    salaryMax: 180000,
    type: 'Full-time',
    experience: 'Senior',
    category: 'Technology',
    description: 'Build and maintain cloud infrastructure. Optimize our deployment pipelines and ensure system reliability.',
    requirements: ['AWS', 'Docker', 'Kubernetes', 'Linux'],
    postedDate: '2024-11-29',
    applicants: 67,
    views: 1800,
    rating: 4.8,
    isSaved: false,
    isApplied: false,
    postedBy: 'Amazon Jobs',
  },
  {
    id: 8,
    title: 'Sales Executive',
    company: 'Salesforce',
    location: 'Chicago',
    remote: 'Hybrid',
    salaryMin: 70000,
    salaryMax: 130000,
    type: 'Full-time',
    experience: 'Entry Level',
    category: 'Sales',
    description: 'Build client relationships and drive revenue growth. Work with our enterprise customers on transformative solutions.',
    requirements: ['CRM experience', 'Sales process', 'Communication', 'Target-driven'],
    postedDate: '2024-12-03',
    applicants: 91,
    views: 2400,
    rating: 4.3,
    isSaved: false,
    isApplied: false,
    postedBy: 'Salesforce Careers',
  },
];

// ========== STYLED COMPONENTS ==========
const JobCard = styled(Card)(({ theme }) => ({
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

const FilterPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius * 2,
  marginBottom: theme.spacing(3),
  backgroundColor: alpha(theme.palette.primary.main, 0.02),
  border: `1px solid ${theme.palette.divider}`,
}));

const SalaryDisplay = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  padding: theme.spacing(1, 1.5),
  backgroundColor: alpha(theme.palette.success.main, 0.1),
  borderRadius: theme.shape.borderRadius,
  fontWeight: 600,
  color: theme.palette.success.main,
}));

const CompanyBadge = styled(Box)(({ theme }) => ({
  width: 80,
  height: 80,
  borderRadius: 8,
  backgroundColor: theme.palette.primary.main,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.primary.contrastText,
  fontSize: '2rem',
  fontWeight: 700,
  boxShadow: theme.shadows[2],
}));

// ========== JOB APPLICATION DIALOG ==========
const JobApplicationDialog = ({ open, job, onClose, onSubmit, isSubmitting }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    resumeFile: null,
    coverLetter: '',
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState('');

  const handleInputChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  }, [errors]);

  const handleFileChange = useCallback((e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          resumeFile: 'File size must be less than 5MB',
        }));
        return;
      }
      setFormData((prev) => ({
        ...prev,
        resumeFile: file,
      }));
      setFileName(file.name);
      setErrors((prev) => ({
        ...prev,
        resumeFile: '',
      }));
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.resumeFile) {
      newErrors.resumeFile = 'Resume is required';
    }

    if (!formData.coverLetter.trim()) {
      newErrors.coverLetter = 'Cover letter is required';
    } else if (formData.coverLetter.length < 50) {
      newErrors.coverLetter = 'Cover letter must be at least 50 characters';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms';
    }

    return newErrors;
  };

  const handleSubmit = useCallback(() => {
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData, job.id);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      resumeFile: null,
      coverLetter: '',
      agreeToTerms: false,
    });
    setFileName('');
  }, [formData, job, onSubmit]);

  const handleClose = useCallback(() => {
    if (!isSubmitting) {
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        resumeFile: null,
        coverLetter: '',
        agreeToTerms: false,
      });
      setFileName('');
      setErrors({});
      onClose();
    }
  }, [isSubmitting, onClose]);

  if (!job) return null;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Apply for {job.title}</Typography>
          <IconButton onClick={handleClose} size="small" disabled={isSubmitting}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          {/* Job Info */}
          <Box sx={{ p: 2, backgroundColor: alpha('#1976d2', 0.05), borderRadius: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
              {job.company}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {job.title}
            </Typography>
          </Box>

          {/* Full Name */}
          <TextField
            fullWidth
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            error={!!errors.fullName}
            helperText={errors.fullName}
            disabled={isSubmitting}
            size="small"
          />

          {/* Email */}
          <TextField
            fullWidth
            type="email"
            label="Email Address"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            error={!!errors.email}
            helperText={errors.email}
            disabled={isSubmitting}
            size="small"
          />

          {/* Phone */}
          <TextField
            fullWidth
            label="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            error={!!errors.phone}
            helperText={errors.phone}
            disabled={isSubmitting}
            size="small"
          />

          {/* Resume Upload */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              Upload Resume *
            </Typography>
            <Button
              fullWidth
              variant="outlined"
              component="label"
              startIcon={<AttachFileIcon />}
              disabled={isSubmitting}
            >
              {fileName ? `✓ ${fileName}` : 'Choose Resume (PDF/DOC)'}
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                hidden
              />
            </Button>
            {errors.resumeFile && (
              <Typography variant="caption" color="error">
                {errors.resumeFile}
              </Typography>
            )}
          </Box>

          {/* Cover Letter */}
          <TextField
            fullWidth
            label="Cover Letter"
            name="coverLetter"
            value={formData.coverLetter}
            onChange={handleInputChange}
            error={!!errors.coverLetter}
            helperText={errors.coverLetter || `${formData.coverLetter.length}/500`}
            disabled={isSubmitting}
            multiline
            rows={4}
            placeholder="Tell us why you're interested in this role..."
            size="small"
            inputProps={{ maxLength: 500 }}
          />

          {/* Terms */}
          <FormControlLabel
            control={
              <Checkbox
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
            }
            label={
              <Typography variant="body2">
                I agree to the terms and conditions
              </Typography>
            }
          />
          {errors.agreeToTerms && (
            <Typography variant="caption" color="error">
              {errors.agreeToTerms}
            </Typography>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting}
          startIcon={isSubmitting ? <CircularProgress size={20} /> : <SendIcon />}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Application'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== JOB REFERRAL DIALOG ==========
const JobReferralDialog = ({ open, job, onClose, onSubmit, isSubmitting }) => {
  const [referralData, setReferralData] = useState({
    recipientName: '',
    recipientEmail: '',
    relationship: 'Friend',
    message: '',
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setReferralData((prev) => ({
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

    if (!referralData.recipientName.trim()) {
      newErrors.recipientName = 'Recipient name is required';
    }

    if (!referralData.recipientEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(referralData.recipientEmail)) {
      newErrors.recipientEmail = 'Valid email is required';
    }

    if (!referralData.message.trim()) {
      newErrors.message = 'Personal message is required';
    }

    return newErrors;
  };

  const handleSubmit = useCallback(() => {
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(referralData, job.id);
    setReferralData({
      recipientName: '',
      recipientEmail: '',
      relationship: 'Friend',
      message: '',
    });
  }, [referralData, job, onSubmit]);

  const handleClose = useCallback(() => {
    if (!isSubmitting) {
      setReferralData({
        recipientName: '',
        recipientEmail: '',
        relationship: 'Friend',
        message: '',
      });
      setErrors({});
      onClose();
    }
  }, [isSubmitting, onClose]);

  if (!job) return null;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Refer This Job</Typography>
          <IconButton onClick={handleClose} size="small" disabled={isSubmitting}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          {/* Job Info */}
          <Box sx={{ p: 2, backgroundColor: alpha('#4caf50', 0.05), borderRadius: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
              Referring: {job.company}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {job.title}
            </Typography>
          </Box>

          {/* Recipient Name */}
          <TextField
            fullWidth
            label="Recipient Name"
            name="recipientName"
            value={referralData.recipientName}
            onChange={handleInputChange}
            error={!!errors.recipientName}
            helperText={errors.recipientName}
            disabled={isSubmitting}
            size="small"
          />

          {/* Recipient Email */}
          <TextField
            fullWidth
            type="email"
            label="Recipient Email"
            name="recipientEmail"
            value={referralData.recipientEmail}
            onChange={handleInputChange}
            error={!!errors.recipientEmail}
            helperText={errors.recipientEmail}
            disabled={isSubmitting}
            size="small"
          />

          {/* Relationship */}
          <FormControl fullWidth size="small">
            <InputLabel>Relationship</InputLabel>
            <Select
              name="relationship"
              value={referralData.relationship}
              onChange={handleInputChange}
              label="Relationship"
              disabled={isSubmitting}
            >
              <MenuItem value="Classmate">Classmate</MenuItem>
              <MenuItem value="Colleague">Colleague</MenuItem>
              <MenuItem value="Friend">Friend</MenuItem>
              <MenuItem value="Mentor">Mentor</MenuItem>
              <MenuItem value="Mentee">Mentee</MenuItem>
            </Select>
          </FormControl>

          {/* Message */}
          <TextField
            fullWidth
            label="Personal Message"
            name="message"
            value={referralData.message}
            onChange={handleInputChange}
            error={!!errors.message}
            helperText={errors.message || `${referralData.message.length}/300`}
            disabled={isSubmitting}
            multiline
            rows={4}
            placeholder="Share why you think this person would be a great fit..."
            size="small"
            inputProps={{ maxLength: 300 }}
          />

          <Alert severity="info">
            The recipient will receive an email with your referral and job details.
          </Alert>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting}
          startIcon={isSubmitting ? <CircularProgress size={20} /> : <ShareIcon />}
        >
          {isSubmitting ? 'Sending...' : 'Send Referral'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== JOB DETAIL DIALOG ==========
const JobDetailDialog = ({ open, job, onClose, onApply, onSave, onRefer }) => {
  if (!job) return null;

  const isRecent = (postedDate) => {
    const date = new Date(postedDate);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays} days ago`;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ pb: 0 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {job.title}
            </Typography>
            <Typography color="primary" sx={{ fontWeight: 600, mt: 0.5 }}>
              {job.company}
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3} sx={{ mt: 2 }}>
          {/* Job Info Bar */}
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Chip icon={<LocationIcon />} label={job.location} />
            <Chip icon={<ScheduleIcon />} label={job.type} />
            <Chip label={job.remote} color="primary" variant="outlined" />
            <Chip icon={<AccessTimeIcon />} label={isRecent(job.postedDate)} />
          </Box>

          {/* Salary */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              Salary Range
            </Typography>
            <SalaryDisplay>
              <MoneyIcon />
              {`$${(job.salaryMin / 1000).toFixed(0)}K - $${(job.salaryMax / 1000).toFixed(0)}K`}
            </SalaryDisplay>
          </Box>

          {/* Description */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              About the Role
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ lineHeight: 1.6 }}>
              {job.description}
            </Typography>
          </Box>

          {/* Requirements */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              Requirements
            </Typography>
            <Stack spacing={1}>
              {job.requirements.map((req, idx) => (
                <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CheckCircleIcon sx={{ fontSize: 18, color: 'success.main' }} />
                  <Typography variant="body2">{req}</Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* Stats */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Job Stats
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6} sm={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    {job.applicants}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Applicants
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    {job.views}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Views
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Rating value={job.rating} readOnly size="small" sx={{ justifyContent: 'center' }} />
                  <Typography variant="caption" color="textSecondary">
                    {job.rating}/5
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    {job.experience}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Level
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2, gap: 1 }}>
        <Button onClick={onClose}>Close</Button>
        <Button variant="outlined" onClick={() => onSave(job.id)}>
          Save Job
        </Button>
        <Button variant="outlined" startIcon={<ShareIcon />} onClick={() => onRefer(job)}>
          Refer Job
        </Button>
        <Button
          variant="contained"
          onClick={() => onApply(job)}
          disabled={job.isApplied}
          startIcon={<SendIcon />}
        >
          {job.isApplied ? 'Already Applied' : 'Apply Now'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== MAIN JOBS PAGE ==========
const JobsPage = () => {
  const [jobs, setJobs] = useState(initialJobs);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedExperience, setSelectedExperience] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedSalary, setSelectedSalary] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [tabValue, setTabValue] = useState('all');
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobDialogOpen, setJobDialogOpen] = useState(false);
  const [applicationDialogOpen, setApplicationDialogOpen] = useState(false);
  const [referralDialogOpen, setReferralDialogOpen] = useState(false);
  const [sortBy, setSortBy] = useState('recent');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filtered jobs
  const filteredJobs = useMemo(() => {
    let result = jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = selectedType === 'All' || job.type === selectedType;
      const matchesExperience = selectedExperience === 'All' || job.experience === selectedExperience;
      const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
      const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation || job.remote === selectedLocation;

      const salaryRange = SALARY_RANGES.find((r) => r.label === selectedSalary);
      const matchesSalary =
        !salaryRange ||
        (job.salaryMin >= salaryRange.min && job.salaryMin <= salaryRange.max);

      const matchesTab =
        (tabValue === 'all') ||
        (tabValue === 'saved' && job.isSaved) ||
        (tabValue === 'applied' && job.isApplied);

      return (
        matchesSearch &&
        matchesType &&
        matchesExperience &&
        matchesCategory &&
        matchesLocation &&
        matchesSalary &&
        matchesTab
      );
    });

    if (sortBy === 'recent') {
      result.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
    } else if (sortBy === 'salary') {
      result.sort((a, b) => b.salaryMax - a.salaryMax);
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.views - a.views);
    }

    return result;
  }, [jobs, searchTerm, selectedType, selectedExperience, selectedCategory, selectedLocation, selectedSalary, tabValue, sortBy]);

  // Pagination
  const paginatedJobs = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredJobs.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredJobs, currentPage]);

  const totalPages = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE);

  // Event handlers
  const handleSearch = useCallback((event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }, []);

  const handleApplyClick = useCallback((job) => {
    setSelectedJob(job);
    setApplicationDialogOpen(true);
  }, []);

  const handleApplicationSubmit = useCallback(async (formData, jobId) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setJobs((prevJobs) =>
      prevJobs.map((job) =>
        job.id === jobId ? { ...job, isApplied: true, applicants: job.applicants + 1 } : job
      )
    );

    setSnackbar({
      open: true,
      message: 'Application submitted successfully! Check your email for confirmation.',
      severity: 'success',
    });

    setApplicationDialogOpen(false);
    setIsSubmitting(false);
  }, []);

  const handleReferralSubmit = useCallback(async (referralData, jobId) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSnackbar({
      open: true,
      message: `Referral sent to ${referralData.recipientName}! They'll receive an email with the job details.`,
      severity: 'success',
    });

    setReferralDialogOpen(false);
    setIsSubmitting(false);
  }, []);

  const handleSaveJob = useCallback((jobId) => {
    setJobs((prevJobs) =>
      prevJobs.map((job) =>
        job.id === jobId ? { ...job, isSaved: !job.isSaved } : job
      )
    );
    const job = jobs.find((j) => j.id === jobId);
    setSnackbar({
      open: true,
      message: job?.isSaved ? 'Job removed from saved' : 'Job saved successfully!',
      severity: 'success',
    });
  }, [jobs]);

  const handleViewJob = useCallback((job) => {
    setSelectedJob(job);
    setJobDialogOpen(true);
  }, []);

  const handleOpenReferralDialog = useCallback(() => {
    setReferralDialogOpen(true);
    setJobDialogOpen(false);
  }, []);

  const handlePageChange = useCallback((event, page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedType('All');
    setSelectedExperience('All');
    setSelectedCategory('All');
    setSelectedLocation('All');
    setSelectedSalary('All');
    setCurrentPage(1);
    setSortBy('recent');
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
              Job Opportunities
            </Typography>
            <Typography color="textSecondary">
              Browse and apply for {jobs.length}+ job opportunities
            </Typography>
          </Box>
          <Chip
            icon={<PeopleIcon />}
            label={`${filteredJobs.length} Jobs`}
            color="primary"
            variant="outlined"
          />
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
          <Tab label={`All Jobs (${jobs.length})`} value="all" />
          <Tab label={`Saved (${jobs.filter((j) => j.isSaved).length})`} value="saved" />
          <Tab label={`Applied (${jobs.filter((j) => j.isApplied).length})`} value="applied" />
        </Tabs>
      </Paper>

      {/* Filters */}
      <FilterPaper>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Search & Filter
        </Typography>

        <Stack spacing={2}>
          {/* Search */}
          <TextField
            placeholder="Search by job title, company, or category..."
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
                <InputLabel>Job Type</InputLabel>
                <Select
                  value={selectedType}
                  onChange={(e) => {
                    setSelectedType(e.target.value);
                    setCurrentPage(1);
                  }}
                  label="Job Type"
                >
                  {JOB_TYPES.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={2.4}>
              <FormControl fullWidth size="small">
                <InputLabel>Experience Level</InputLabel>
                <Select
                  value={selectedExperience}
                  onChange={(e) => {
                    setSelectedExperience(e.target.value);
                    setCurrentPage(1);
                  }}
                  label="Experience Level"
                >
                  {EXPERIENCE_LEVELS.map((level) => (
                    <MenuItem key={level} value={level}>
                      {level}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={2.4}>
              <FormControl fullWidth size="small">
                <InputLabel>Category</InputLabel>
                <Select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setCurrentPage(1);
                  }}
                  label="Category"
                >
                  {CATEGORIES.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                      {cat}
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
                  {LOCATIONS.map((loc) => (
                    <MenuItem key={loc} value={loc}>
                      {loc}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={2.4}>
              <FormControl fullWidth size="small">
                <InputLabel>Salary</InputLabel>
                <Select
                  value={selectedSalary}
                  onChange={(e) => {
                    setSelectedSalary(e.target.value);
                    setCurrentPage(1);
                  }}
                  label="Salary"
                >
                  {SALARY_RANGES.map((range) => (
                    <MenuItem key={range.label} value={range.label}>
                      {range.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {/* Sort and Clear */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'space-between' }}>
            <FormControl sx={{ minWidth: 150 }} size="small">
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                label="Sort By"
              >
                <MenuItem value="recent">Most Recent</MenuItem>
                <MenuItem value="salary">Highest Salary</MenuItem>
                <MenuItem value="popular">Most Popular</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="outlined"
              onClick={handleClearFilters}
            >
              Clear All Filters
            </Button>
          </Box>

          {/* Results count */}
          <Typography variant="caption" color="textSecondary">
            Showing {paginatedJobs.length} of {filteredJobs.length} jobs
          </Typography>
        </Stack>
      </FilterPaper>

      {/* Jobs Grid */}
      {paginatedJobs.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <BusinessIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
            No jobs found
          </Typography>
          <Typography color="textSecondary" sx={{ mb: 3 }}>
            Try adjusting your filters or search criteria
          </Typography>
          <Button variant="outlined" onClick={handleClearFilters}>
            Clear Filters
          </Button>
        </Box>
      ) : (
        <>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {paginatedJobs.map((job) => {
              // Get first letter of company name for badge
              const companyInitial = job.company.charAt(0).toUpperCase();
              
              return (
                <Grid item xs={12} sm={6} md={4} lg={3} key={job.id}>
                  <JobCard elevation={2}>
                    {/* Company Badge & Header */}
                    <Box sx={{ p: 2, pb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <CompanyBadge>{companyInitial}</CompanyBadge>
                      <IconButton
                        size="small"
                        onClick={() => handleSaveJob(job.id)}
                        sx={{ mt: -1 }}
                      >
                        {job.isSaved ? (
                          <BookmarkIcon color="primary" />
                        ) : (
                          <BookmarkBorderIcon />
                        )}
                      </IconButton>
                    </Box>

                    {/* Card Content */}
                    <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {job.title}
                      </Typography>

                      <Typography color="primary" sx={{ fontWeight: 600, mb: 1 }}>
                        {job.company}
                      </Typography>

                      {/* Job Info */}
                      <Stack spacing={1} sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationIcon fontSize="small" color="action" />
                          <Typography variant="body2" color="textSecondary">
                            {job.location}
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <MoneyIcon fontSize="small" color="success" />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: 'success.main' }}>
                            ${(job.salaryMin / 1000).toFixed(0)}K - ${(job.salaryMax / 1000).toFixed(0)}K
                          </Typography>
                        </Box>
                      </Stack>

                      {/* Tags */}
                      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                        <Chip label={job.type} size="small" variant="outlined" />
                        <Chip label={job.remote} size="small" color="primary" variant="outlined" />
                      </Box>

                      {/* Rating & Stats */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Rating value={job.rating} readOnly size="small" />
                        <Typography variant="caption" color="textSecondary">
                          {job.applicants} applied
                        </Typography>
                      </Box>
                    </CardContent>

                    <Divider />

                    {/* Actions */}
                    <CardActions sx={{ p: 1.5, display: 'flex', gap: 1, flexDirection: 'column' }}>
                      <Button
                        size="small"
                        fullWidth
                        variant="outlined"
                        onClick={() => handleViewJob(job)}
                      >
                        View Details
                      </Button>
                      <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
                        <Button
                          size="small"
                          fullWidth
                          variant="contained"
                          onClick={() => handleApplyClick(job)}
                          disabled={job.isApplied}
                        >
                          {job.isApplied ? 'Applied' : 'Apply'}
                        </Button>
                        <Tooltip title="Refer to Alumni/Friend">
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => {
                              setSelectedJob(job);
                              setReferralDialogOpen(true);
                            }}
                          >
                            <ShareIcon fontSize="small" />
                          </Button>
                        </Tooltip>
                      </Box>
                    </CardActions>
                  </JobCard>
                </Grid>
              );
            })}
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

      {/* Job Detail Dialog */}
      <JobDetailDialog
        open={jobDialogOpen}
        job={selectedJob}
        onClose={() => {
          setJobDialogOpen(false);
          setSelectedJob(null);
        }}
        onApply={handleApplyClick}
        onSave={handleSaveJob}
        onRefer={handleOpenReferralDialog}
      />

      {/* Application Dialog */}
      <JobApplicationDialog
        open={applicationDialogOpen}
        job={selectedJob}
        onClose={() => {
          setApplicationDialogOpen(false);
          setSelectedJob(null);
        }}
        onSubmit={handleApplicationSubmit}
        isSubmitting={isSubmitting}
      />

      {/* Referral Dialog */}
      <JobReferralDialog
        open={referralDialogOpen}
        job={selectedJob}
        onClose={() => {
          setReferralDialogOpen(false);
          setSelectedJob(null);
        }}
        onSubmit={handleReferralSubmit}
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

export default JobsPage;
