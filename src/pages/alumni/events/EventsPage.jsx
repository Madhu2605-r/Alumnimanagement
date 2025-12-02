import React, { useState, useCallback, useMemo } from 'react';
import {
  Typography,
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Chip,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Paper,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Stack,
  Pagination,
  CircularProgress,
  Snackbar,
  Alert,
  AvatarGroup as MuiAvatarGroup,
  FormHelperText,
  Switch,
  FormControlLabel,
  Menu,
  Tooltip,
} from '@mui/material';
import {
  Search as SearchIcon,
  Event as EventIcon,
  LocationOn as LocationIcon,
  People as PeopleIcon,
  CalendarToday as CalendarIcon,
  FilterList as FilterIcon,
  Share as ShareIcon,
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
  Close as CloseIcon,
  Check as CheckIcon,
  Add as AddIcon,
  CloudUpload as CloudUploadIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';

// ========== CONSTANTS ==========
const ITEMS_PER_PAGE = 6;
const EVENT_CATEGORIES = ['All', 'Conference', 'Workshop', 'Networking', 'Webinar', 'Meetup'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
const MIN_IMAGE_DIMENSION = 200;
const MAX_IMAGE_DIMENSION = 4000;

// ========== SAMPLE EVENT DATA ==========
const initialEvents = [
  {
    id: 1,
    title: 'Alumni Tech Conference 2024',
    date: '2024-12-15',
    startTime: '09:00',
    endTime: '17:00',
    location: 'Convention Center, New York',
    description: 'Annual tech conference featuring industry leaders and networking opportunities.',
    image: 'https://source.unsplash.com/random/400x200?conference,tech',
    category: 'Conference',
    attendees: 250,
    capacity: 500,
    isRegistered: false,
    isBookmarked: false,
    organizer: 'Tech Alumni Association',
    tags: ['Technology', 'Networking', 'Career'],
    isVirtual: false,
  },
  {
    id: 2,
    title: 'Career Development Workshop',
    date: '2024-11-28',
    startTime: '14:00',
    endTime: '16:30',
    location: 'Virtual',
    description: 'Learn essential career development skills and network with industry professionals.',
    image: 'https://source.unsplash.com/random/400x200?workshop,career',
    category: 'Workshop',
    attendees: 120,
    capacity: 200,
    isRegistered: true,
    isBookmarked: true,
    organizer: 'Career Development Team',
    tags: ['Career', 'Development', 'Skills'],
    isVirtual: true,
  },
  {
    id: 3,
    title: 'Alumni Networking Mixer',
    date: '2024-12-05',
    startTime: '18:30',
    endTime: '21:00',
    location: 'Downtown Rooftop Lounge, San Francisco',
    description: 'Casual networking event for alumni to connect and share experiences.',
    image: 'https://source.unsplash.com/random/400x200?networking,social',
    category: 'Networking',
    attendees: 85,
    capacity: 150,
    isRegistered: false,
    isBookmarked: false,
    organizer: 'Alumni Relations',
    tags: ['Networking', 'Social', 'Community'],
    isVirtual: false,
  },
];

// ========== STYLED COMPONENTS ==========
const EventCard = styled(Card)(({ theme }) => ({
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

const EventMedia = styled(CardMedia)({
  height: 180,
  position: 'relative',
  overflow: 'hidden',
  backgroundColor: '#f5f5f5',
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)',
  },
});

const CategoryChip = styled(Chip)(({ theme }) => ({
  position: 'absolute',
  top: 12,
  right: 12,
  zIndex: 2,
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  fontWeight: 600,
  boxShadow: theme.shadows[4],
}));

const FilterPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius * 2,
  marginBottom: theme.spacing(3),
  backgroundColor: alpha(theme.palette.primary.main, 0.02),
  border: `1px solid ${theme.palette.divider}`,
}));

const CapacityBar = styled(Box)(({ theme }) => ({
  height: 8,
  borderRadius: 4,
  backgroundColor: theme.palette.action.disabled,
  overflow: 'hidden',
  marginTop: theme.spacing(0.5),
}));

const UploadImageBox = styled(Box)(({ theme }) => ({
  border: `2px dashed ${theme.palette.primary.main}`,
  borderRadius: theme.shape.borderRadius * 2,
  padding: theme.spacing(3),
  textAlign: 'center',
  cursor: 'pointer',
  transition: theme.transitions.create(['background-color', 'border-color']),
  position: 'relative',
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
    borderColor: theme.palette.primary.dark,
  },
  '&.dragover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    borderColor: theme.palette.primary.dark,
  },
}));

const ImagePreviewBox = styled(Box)(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  overflow: 'hidden',
  backgroundColor: '#f5f5f5',
}));

// ========== VALIDATION FUNCTIONS ==========
const validateEventForm = (formData) => {
  const errors = {};

  if (!formData.title.trim()) {
    errors.title = 'Event title is required';
  } else if (formData.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters';
  } else if (formData.title.trim().length > 100) {
    errors.title = 'Title must be less than 100 characters';
  }

  if (!formData.category) {
    errors.category = 'Category is required';
  }

  if (!formData.date) {
    errors.date = 'Date is required';
  } else {
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      errors.date = 'Event date must be in the future';
    }
  }

  if (!formData.startTime) {
    errors.startTime = 'Start time is required';
  }

  if (!formData.endTime) {
    errors.endTime = 'End time is required';
  } else if (formData.startTime >= formData.endTime) {
    errors.endTime = 'End time must be after start time';
  }

  if (!formData.isVirtual && !formData.location.trim()) {
    errors.location = 'Location is required for in-person events';
  }

  if (!formData.description.trim()) {
    errors.description = 'Description is required';
  } else if (formData.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters';
  } else if (formData.description.trim().length > 1000) {
    errors.description = 'Description must be less than 1000 characters';
  }

  if (!formData.capacity || formData.capacity <= 0) {
    errors.capacity = 'Capacity must be greater than 0';
  } else if (formData.capacity > 10000) {
    errors.capacity = 'Capacity cannot exceed 10,000';
  }

  if (!formData.image && !formData.imagePreview) {
    errors.image = 'Event image is required';
  }

  return errors;
};

const validateImage = (file) => {
  if (!file) {
    return null; // Optional for edit mode
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return 'Invalid file type. Please upload JPEG, PNG, GIF, or WebP image.';
  }

  if (file.size > MAX_FILE_SIZE) {
    return `File size must be less than ${MAX_FILE_SIZE / (1024 * 1024)}MB`;
  }

  return null;
};

const validateImageDimensions = (img) => {
  return new Promise((resolve) => {
    if (img.width < MIN_IMAGE_DIMENSION || img.height < MIN_IMAGE_DIMENSION) {
      resolve('Image dimensions must be at least 200x200 pixels');
    } else if (img.width > MAX_IMAGE_DIMENSION || img.height > MAX_IMAGE_DIMENSION) {
      resolve('Image dimensions cannot exceed 4000x4000 pixels');
    } else {
      resolve(null);
    }
  });
};

// ========== EVENT FORM DIALOG COMPONENT ==========
const EventFormDialog = ({ open, onClose, onSubmit, initialData = null }) => {
  const isEditMode = !!initialData;

  const [formData, setFormData] = useState(
    initialData || {
      title: '',
      category: '',
      date: '',
      startTime: '09:00',
      endTime: '17:00',
      location: '',
      description: '',
      capacity: '',
      isVirtual: false,
      tags: '',
      image: null,
      imagePreview: initialData?.image || null,
    }
  );

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleInputChange = useCallback((event) => {
    const { name, value, type, checked } = event.target;
    const newValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: newValue,
      };

      // Clear location when toggling virtual event
      if (name === 'isVirtual' && newValue) {
        updated.location = '';
      }

      return updated;
    });

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  }, [errors]);

  const handleImageChange = useCallback((file) => {
    if (!file) return;

    const error = validateImage(file);
    if (error) {
      setErrors((prev) => ({
        ...prev,
        image: error,
      }));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      setErrors((prev) => ({
        ...prev,
        image: 'Failed to read image file',
      }));
    };

    reader.onloadend = () => {
      try {
        const img = new Image();
        img.onload = async () => {
          const dimensionError = await validateImageDimensions(img);
          if (dimensionError) {
            setErrors((prev) => ({
              ...prev,
              image: dimensionError,
            }));
            return;
          }

          setFormData((prev) => ({
            ...prev,
            image: file,
            imagePreview: reader.result,
          }));
          setErrors((prev) => ({
            ...prev,
            image: '',
          }));
        };
        img.onerror = () => {
          setErrors((prev) => ({
            ...prev,
            image: 'Failed to validate image',
          }));
        };
        img.src = reader.result;
      } catch (err) {
        setErrors((prev) => ({
          ...prev,
          image: 'Error processing image',
        }));
      }
    };

    reader.readAsDataURL(file);
  }, []);

  const handleFileInputChange = useCallback(
    (event) => {
      const file = event.target.files?.[0];
      handleImageChange(file);
    },
    [handleImageChange]
  );

  const handleDragOver = useCallback((event) => {
    event.preventDefault();
    event.stopPropagation();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((event) => {
    event.preventDefault();
    event.stopPropagation();
    setDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (event) => {
      event.preventDefault();
      event.stopPropagation();
      setDragOver(false);

      const files = event.dataTransfer.files;
      if (files && files.length > 0) {
        handleImageChange(files[0]);
      }
    },
    [handleImageChange]
  );

  const handleRemoveImage = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      image: null,
      imagePreview: null,
    }));
  }, []);

  const handleSubmit = useCallback(async () => {
    const validationErrors = validateEventForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const eventData = {
        ...formData,
        id: initialData?.id || Math.max(...initialEvents.map((e) => e.id), 0) + 1,
        attendees: initialData?.attendees || 1,
        organizer: initialData?.organizer || 'You',
        isRegistered: initialData?.isRegistered || false,
        tags: formData.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter((tag) => tag),
      };

      onSubmit(eventData);

      // Reset form
      setFormData({
        title: '',
        category: '',
        date: '',
        startTime: '09:00',
        endTime: '17:00',
        location: '',
        description: '',
        capacity: '',
        isVirtual: false,
        tags: '',
        image: null,
        imagePreview: null,
      });
      setErrors({});
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        submit: 'Failed to save event. Please try again.',
      }));
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, initialData, onSubmit]);

  const handleClose = useCallback(() => {
    if (!isSubmitting) {
      setFormData({
        title: '',
        category: '',
        date: '',
        startTime: '09:00',
        endTime: '17:00',
        location: '',
        description: '',
        capacity: '',
        isVirtual: false,
        tags: '',
        image: null,
        imagePreview: null,
      });
      setErrors({});
      onClose();
    }
  }, [isSubmitting, onClose]);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">
            {isEditMode ? 'Edit Event' : 'Create New Event'}
          </Typography>
          <IconButton onClick={handleClose} size="small" disabled={isSubmitting}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers sx={{ maxHeight: '70vh', overflowY: 'auto' }}>
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          {/* Submit Error Alert */}
          {errors.submit && <Alert severity="error">{errors.submit}</Alert>}

          {/* Title */}
          <TextField
            fullWidth
            label="Event Title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            error={!!errors.title}
            helperText={errors.title}
            placeholder="e.g., Alumni Tech Conference 2024"
            disabled={isSubmitting}
            variant="outlined"
            size="small"
          />

          {/* Category */}
          <FormControl fullWidth size="small" error={!!errors.category}>
            <InputLabel>Category</InputLabel>
            <Select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              label="Category"
              disabled={isSubmitting}
            >
              {EVENT_CATEGORIES.slice(1).map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </Select>
            {errors.category && <FormHelperText>{errors.category}</FormHelperText>}
          </FormControl>

          {/* Date */}
          <TextField
            fullWidth
            type="date"
            label="Event Date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            error={!!errors.date}
            helperText={errors.date}
            disabled={isSubmitting}
            variant="outlined"
            size="small"
            InputLabelProps={{ shrink: true }}
          />

          {/* Time Range */}
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                type="time"
                label="Start Time"
                name="startTime"
                value={formData.startTime}
                onChange={handleInputChange}
                error={!!errors.startTime}
                helperText={errors.startTime}
                disabled={isSubmitting}
                variant="outlined"
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                type="time"
                label="End Time"
                name="endTime"
                value={formData.endTime}
                onChange={handleInputChange}
                error={!!errors.endTime}
                helperText={errors.endTime}
                disabled={isSubmitting}
                variant="outlined"
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>

          {/* Virtual Toggle */}
          <FormControlLabel
            control={
              <Switch
                name="isVirtual"
                checked={formData.isVirtual}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
            }
            label="Virtual Event"
          />

          {/* Location */}
          <TextField
            fullWidth
            label="Location"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            error={!!errors.location}
            helperText={errors.location}
            placeholder={formData.isVirtual ? 'e.g., Zoom, Teams' : 'e.g., Convention Center, NYC'}
            disabled={isSubmitting || formData.isVirtual}
            variant="outlined"
            size="small"
          />

          {/* Description */}
          <TextField
            fullWidth
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            error={!!errors.description}
            helperText={errors.description || `${formData.description.length}/1000`}
            placeholder="Describe your event..."
            disabled={isSubmitting}
            variant="outlined"
            size="small"
            multiline
            rows={4}
          />

          {/* Capacity */}
          <TextField
            fullWidth
            type="number"
            label="Event Capacity"
            name="capacity"
            value={formData.capacity}
            onChange={handleInputChange}
            error={!!errors.capacity}
            helperText={errors.capacity}
            placeholder="e.g., 100"
            disabled={isSubmitting}
            variant="outlined"
            size="small"
            inputProps={{ min: 1, max: 10000 }}
          />

          {/* Tags */}
          <TextField
            fullWidth
            label="Tags"
            name="tags"
            value={formData.tags}
            onChange={handleInputChange}
            placeholder="e.g., Technology, Networking, Career (comma-separated)"
            disabled={isSubmitting}
            variant="outlined"
            size="small"
            helperText="Enter tags separated by commas"
          />

          {/* Image Upload Section */}
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
              Event Image {!isEditMode && '*'}
            </Typography>

            {!formData.imagePreview ? (
              <>
                <UploadImageBox
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={dragOver ? 'dragover' : ''}
                  sx={{
                    backgroundColor: dragOver ? alpha('#1976d2', 0.1) : 'transparent',
                    borderColor: dragOver ? '#1976d2' : '#1976d2',
                  }}
                >
                  <CloudUploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    Drag and drop your event image here or click to select
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Supported formats: JPEG, PNG, GIF, WebP (Max 5MB, 200x200 to 4000x4000 px)
                  </Typography>
                  <input
                    type="file"
                    accept={ALLOWED_IMAGE_TYPES.join(',')}
                    onChange={handleFileInputChange}
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      cursor: 'pointer',
                      opacity: 0,
                      left: 0,
                      top: 0,
                    }}
                    disabled={isSubmitting}
                  />
                </UploadImageBox>
                {errors.image && (
                  <FormHelperText error sx={{ mt: 1 }}>
                    {errors.image}
                  </FormHelperText>
                )}
              </>
            ) : (
              <Box>
                <ImagePreviewBox>
                  <CardMedia
                    component="img"
                    height="200"
                    image={formData.imagePreview}
                    alt="Event preview"
                    sx={{ objectFit: 'cover' }}
                  />
                </ImagePreviewBox>
                <Button
                  fullWidth
                  startIcon={<DeleteIcon />}
                  onClick={handleRemoveImage}
                  disabled={isSubmitting}
                  sx={{ mt: 1 }}
                >
                  Remove Image
                </Button>
              </Box>
            )}
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="primary"
          disabled={isSubmitting}
          startIcon={isSubmitting ? <CircularProgress size={20} /> : <AddIcon />}
        >
          {isSubmitting ? 'Saving...' : isEditMode ? 'Update Event' : 'Create Event'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== DELETE CONFIRMATION DIALOG ==========
const DeleteConfirmDialog = ({ open, eventTitle, onClose, onConfirm, isDeleting }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Delete Event</DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to delete <strong>{eventTitle}</strong>? This action cannot be undone.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} disabled={isDeleting}>
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
          disabled={isDeleting}
          startIcon={isDeleting ? <CircularProgress size={20} /> : <DeleteIcon />}
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== REGISTRATION DIALOG COMPONENT ==========
const RegistrationDialog = ({ open, event, onClose, onConfirm }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Confirm Registration</Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2}>
          <Box>
            <Typography variant="subtitle2" color="textSecondary">
              Event
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {event?.title}
            </Typography>
          </Box>
          <Box>
            <Typography variant="subtitle2" color="textSecondary">
              Date & Time
            </Typography>
            <Typography variant="body1">
              {event?.date} • {event?.startTime} - {event?.endTime}
            </Typography>
          </Box>
          <Box>
            <Typography variant="subtitle2" color="textSecondary">
              Location
            </Typography>
            <Typography variant="body1">{event?.location}</Typography>
          </Box>
          <Alert severity="info">
            A confirmation email will be sent to your registered email address.
          </Alert>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button onClick={onConfirm} variant="contained" startIcon={<CheckIcon />}>
          Confirm Registration
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== MAIN EVENTS PAGE COMPONENT ==========
const EventsPage = () => {
  // State management
  const [events, setEvents] = useState(initialEvents);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [tabValue, setTabValue] = useState('upcoming');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [registrationDialog, setRegistrationDialog] = useState({ open: false, event: null });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [sortBy, setSortBy] = useState('date');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedEventMenu, setSelectedEventMenu] = useState(null);

  // Extract unique locations
  const locations = useMemo(() => {
    const locs = ['All', ...new Set(events.map((e) => e.location))];
    return locs;
  }, [events]);

  // Filter and search logic
  const filteredEvents = useMemo(() => {
    let result = events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
      const matchesLocation = selectedLocation === 'All' || event.location === selectedLocation;
      const matchesTab =
        (tabValue === 'upcoming' && new Date(event.date) > new Date()) ||
        (tabValue === 'past' && new Date(event.date) <= new Date()) ||
        (tabValue === 'my-events' && event.isRegistered) ||
        (tabValue === 'bookmarked' && event.isBookmarked);

      return matchesSearch && matchesCategory && matchesLocation && matchesTab;
    });

    // Sort
    if (sortBy === 'date') {
      result.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === 'attendees') {
      result.sort((a, b) => b.attendees - a.attendees);
    } else if (sortBy === 'availability') {
      result.sort((a, b) => (b.capacity - b.attendees) - (a.capacity - a.attendees));
    }

    return result;
  }, [events, searchTerm, selectedCategory, selectedLocation, tabValue, sortBy]);

  // Pagination
  const paginatedEvents = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredEvents.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredEvents, currentPage]);

  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);

  // Event handlers
  const handleTabChange = useCallback((event, newValue) => {
    setTabValue(newValue);
    setCurrentPage(1);
  }, []);

  const handleSearch = useCallback((event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }, []);

  const handleCategoryChange = useCallback((event) => {
    setSelectedCategory(event.target.value);
    setCurrentPage(1);
  }, []);

  const handleLocationChange = useCallback((event) => {
    setSelectedLocation(event.target.value);
    setCurrentPage(1);
  }, []);

  const handleSortChange = useCallback((event) => {
    setSortBy(event.target.value);
  }, []);

  const handlePageChange = useCallback((event, page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleBookmark = useCallback((eventId) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === eventId ? { ...event, isBookmarked: !event.isBookmarked } : event
      )
    );
  }, []);

  const handleMenuOpen = useCallback((event, eventData) => {
    setAnchorEl(event.currentTarget);
    setSelectedEventMenu(eventData);
  }, []);

  const handleMenuClose = useCallback(() => {
    setAnchorEl(null);
    setSelectedEventMenu(null);
  }, []);

  const handleCreateEvent = useCallback((newEventData) => {
    setEvents((prevEvents) => {
      if (editingEvent) {
        // Update existing event
        return prevEvents.map((e) => (e.id === newEventData.id ? newEventData : e));
      } else {
        // Create new event
        return [newEventData, ...prevEvents];
      }
    });

    const message = editingEvent ? 'Event updated successfully!' : 'Event created successfully!';
    setSnackbar({
      open: true,
      message,
      severity: 'success',
    });

    setFormDialogOpen(false);
    setEditingEvent(null);
  }, [editingEvent]);

  const handleEditClick = useCallback(() => {
    setEditingEvent(selectedEventMenu);
    setFormDialogOpen(true);
    handleMenuClose();
  }, [selectedEventMenu, handleMenuClose]);

  const handleDeleteClick = useCallback(() => {
    setEventToDelete(selectedEventMenu);
    setDeleteDialogOpen(true);
    handleMenuClose();
  }, [selectedEventMenu, handleMenuClose]);

  const handleDeleteConfirm = useCallback(async () => {
    setIsDeleting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setEvents((prevEvents) => prevEvents.filter((e) => e.id !== eventToDelete.id));

    setSnackbar({
      open: true,
      message: 'Event deleted successfully!',
      severity: 'success',
    });

    setDeleteDialogOpen(false);
    setEventToDelete(null);
    setIsDeleting(false);
  }, [eventToDelete]);

  const handleRegisterClick = useCallback((event) => {
    setRegistrationDialog({ open: true, event });
  }, []);

  const handleRegistrationConfirm = useCallback(() => {
    const eventId = registrationDialog.event?.id;
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === eventId
          ? {
              ...event,
              isRegistered: !event.isRegistered,
              attendees: event.isRegistered ? event.attendees - 1 : event.attendees + 1,
            }
          : event
      )
    );
    setSnackbar({
      open: true,
      message: registrationDialog.event?.isRegistered
        ? 'Successfully unregistered from event'
        : 'Successfully registered for event',
      severity: 'success',
    });
    setRegistrationDialog({ open: false, event: null });
  }, [registrationDialog]);

  const handleShare = useCallback((event) => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href,
      });
    } else {
      setSnackbar({
        open: true,
        message: 'Link copied to clipboard',
        severity: 'info',
      });
    }
  }, []);

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar({ ...snackbar, open: false });
  }, [snackbar]);

  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedLocation('All');
    setSortBy('date');
    setCurrentPage(1);
  }, []);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 0.5 }}>
              Alumni Events
            </Typography>
            <Typography color="textSecondary">
              Discover and join events from your alumni community
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="primary"
            startIcon={<EventIcon />}
            sx={{ textTransform: 'none', fontWeight: 600 }}
            onClick={() => {
              setEditingEvent(null);
              setFormDialogOpen(true);
            }}
          >
            Create Event
          </Button>
        </Box>

        {/* Filters and Tabs */}
        <FilterPaper>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            textColor="primary"
            indicatorColor="primary"
            sx={{ mb: 3 }}
          >
            <Tab label="Upcoming Events" value="upcoming" />
            <Tab label="Past Events" value="past" />
            <Tab label="My Registrations" value="my-events" />
            <Tab label="Bookmarked" value="bookmarked" />
          </Tabs>

          {/* Search and Filter Controls */}
          <Stack spacing={2}>
            <TextField
              placeholder="Search events by title, description, or tags..."
              variant="outlined"
              size="small"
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

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Category</InputLabel>
                  <Select value={selectedCategory} onChange={handleCategoryChange} label="Category">
                    {EVENT_CATEGORIES.map((category) => (
                      <MenuItem key={category} value={category}>
                        {category}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Location</InputLabel>
                  <Select value={selectedLocation} onChange={handleLocationChange} label="Location">
                    {locations.map((location) => (
                      <MenuItem key={location} value={location}>
                        {location}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Sort By</InputLabel>
                  <Select value={sortBy} onChange={handleSortChange} label="Sort By">
                    <MenuItem value="date">Date</MenuItem>
                    <MenuItem value="attendees">Most Popular</MenuItem>
                    <MenuItem value="availability">Availability</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<FilterIcon />}
                  onClick={handleClearFilters}
                  sx={{ height: '40px' }}
                >
                  Clear Filters
                </Button>
              </Grid>
            </Grid>

            {/* Results count */}
            <Typography variant="caption" color="textSecondary">
              Showing {paginatedEvents.length} of {filteredEvents.length} events
            </Typography>
          </Stack>
        </FilterPaper>

        {/* Events Grid */}
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : paginatedEvents.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <EventIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
              No events found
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
              {paginatedEvents.map((event) => (
                <Grid item xs={12} sm={6} md={4} key={event.id}>
                  <EventCard elevation={2}>
                    {/* Image Section */}
                    <Box sx={{ position: 'relative' }}>
                      <EventMedia image={event.image} title={event.title} />
                      <CategoryChip label={event.category} size="small" />
                      
                      {/* Action Buttons */}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 12,
                          left: 12,
                          zIndex: 2,
                          display: 'flex',
                          gap: 1,
                        }}
                      >
                        <IconButton
                          sx={{
                            backgroundColor: 'background.paper',
                            boxShadow: 2,
                            '&:hover': {
                              backgroundColor: 'background.paper',
                              transform: 'scale(1.1)',
                            },
                          }}
                          onClick={() => toggleBookmark(event.id)}
                        >
                          {event.isBookmarked ? (
                            <BookmarkIcon color="primary" />
                          ) : (
                            <BookmarkBorderIcon />
                          )}
                        </IconButton>
                        <Tooltip title="More options">
                          <IconButton
                            sx={{
                              backgroundColor: 'background.paper',
                              boxShadow: 2,
                              '&:hover': {
                                backgroundColor: 'background.paper',
                              },
                            }}
                            onClick={(e) => handleMenuOpen(e, event)}
                          >
                            <MoreVertIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>

                      {/* Event title overlay */}
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          p: 2,
                          color: 'white',
                          zIndex: 1,
                        }}
                      >
                        <Typography variant="subtitle1" component="h2" noWrap sx={{ fontWeight: 600 }}>
                          {event.title}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Content Section */}
                    <CardContent sx={{ flexGrow: 1 }}>
                      {/* Date and Time */}
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                        <CalendarIcon fontSize="small" sx={{ mr: 0.5, color: 'primary.main' }} />
                        <Typography variant="caption">
                          {new Date(event.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}{' '}
                          • {event.startTime} - {event.endTime}
                        </Typography>
                      </Box>

                      {/* Location */}
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                        <LocationIcon fontSize="small" sx={{ mr: 0.5, color: 'text.secondary' }} />
                        <Tooltip title={event.location}>
                          <Typography variant="body2" color="text.secondary" noWrap sx={{ flex: 1 }}>
                            {event.location}
                          </Typography>
                        </Tooltip>
                      </Box>

                      {/* Description */}
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 2,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {event.description}
                      </Typography>

                      {/* Tags */}
                      <Box sx={{ mb: 2, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                        {event.tags.slice(0, 2).map((tag) => (
                          <Chip key={tag} label={tag} size="small" variant="outlined" />
                        ))}
                      </Box>

                      {/* Attendees */}
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <MuiAvatarGroup max={3} sx={{ mr: 1 }}>
                          {[...Array(Math.min(event.attendees, 5))].map((_, i) => (
                            <Avatar
                              key={i}
                              alt={`Attendee ${i + 1}`}
                              src={`https://i.pravatar.cc/150?img=${event.id + i}`}
                              sx={{ width: 28, height: 28 }}
                            />
                          ))}
                        </MuiAvatarGroup>
                        <Typography variant="caption" color="text.secondary">
                          {event.attendees} attending
                        </Typography>
                      </Box>

                      {/* Capacity Bar */}
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" color="text.secondary">
                            Availability
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {event.capacity - event.attendees} spots left
                          </Typography>
                        </Box>
                        <CapacityBar
                          sx={{
                            background: `linear-gradient(to right, 
                              ${event.attendees / event.capacity > 0.8 ? '#f44336' : '#4caf50'} 0%, 
                              ${event.attendees / event.capacity > 0.8 ? '#f44336' : '#4caf50'} ${(event.attendees / event.capacity) * 100}%, 
                              #e0e0e0 ${(event.attendees / event.capacity) * 100}%, 
                              #e0e0e0 100%)`,
                          }}
                        />
                      </Box>
                    </CardContent>

                    {/* Actions */}
                    <CardActions sx={{ p: 2, pt: 0, display: 'flex', gap: 1 }}>
                      <Button
                        size="small"
                        color="primary"
                        variant={event.isRegistered ? 'outlined' : 'contained'}
                        fullWidth
                        onClick={() => handleRegisterClick(event)}
                      >
                        {event.isRegistered ? 'Registered' : 'Register'}
                      </Button>
                      <IconButton size="small" onClick={() => handleShare(event)} title="Share event">
                        <ShareIcon fontSize="small" />
                      </IconButton>
                    </CardActions>
                  </EventCard>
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
      </Box>

      {/* Event Form Dialog */}
      <EventFormDialog
        open={formDialogOpen}
        onClose={() => {
          setFormDialogOpen(false);
          setEditingEvent(null);
        }}
        onSubmit={handleCreateEvent}
        initialData={editingEvent}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        open={deleteDialogOpen}
        eventTitle={eventToDelete?.title}
        onClose={() => {
          setDeleteDialogOpen(false);
          setEventToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        isDeleting={isDeleting}
      />

      {/* Event Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEditClick}>
          <EditIcon sx={{ mr: 1 }} fontSize="small" />
          Edit Event
        </MenuItem>
        <MenuItem onClick={handleDeleteClick}>
          <DeleteIcon sx={{ mr: 1 }} fontSize="small" color="error" />
          <Typography color="error">Delete Event</Typography>
        </MenuItem>
      </Menu>

      {/* Registration Dialog */}
      <RegistrationDialog
        open={registrationDialog.open}
        event={registrationDialog.event}
        onClose={() => setRegistrationDialog({ open: false, event: null })}
        onConfirm={handleRegistrationConfirm}
      />

      {/* Snackbar Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default EventsPage;
