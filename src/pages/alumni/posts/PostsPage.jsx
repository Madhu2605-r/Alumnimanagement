import React, { useState, useCallback, useMemo, useRef } from 'react';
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Badge,
  Tooltip,
  Snackbar,
  Alert,
  Paper,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  CircularProgress,
  Skeleton,
  useMediaQuery,
  useTheme,
  LinearProgress,
  ImageList,
  ImageListItem,
} from '@mui/material';
import {
  FavoriteBorder as FavoriteBorderIcon,
  Favorite as FavoriteIcon,
  Comment as CommentIcon,
  Share as ShareIcon,
  MoreVert as MoreVertIcon,
  Add as AddIcon,
  Close as CloseIcon,
  Image as ImageIcon,
  SentimentSatisfiedAlt as EmojiIcon,
  Send as SendIcon,
  Search as SearchIcon,
  TrendingUp as TrendingIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  ReportProblemOutlined as ReportIcon,
  Visibility as VisibilityIcon,
  Person as PersonIcon,
  CloudUpload as CloudUploadIcon,
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';

// ========== CONSTANTS ==========
const ITEMS_PER_PAGE = 5;
const CATEGORIES = [
  'All',
  'Career Tips',
  'Job Opportunity',
  'Mentorship',
  'Project Showcase',
  'Success Story',
  'Question',
  'Announcement',
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FORMATS = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

// ========== ENHANCED SAMPLE POSTS DATA ==========
const initialPosts = [
  {
    id: 1,
    author: 'Sarah Johnson',
    avatar: 'SJ',
    title: 'Senior Product Manager',
    company: 'Google',
    location: 'San Francisco',
    timestamp: new Date(Date.now() - 2 * 3600000),
    category: 'Career Tips',
    content:
      'Just completed a course on Product Strategy! Here are 5 key learnings:\n\n1. Always validate assumptions with data\n2. User feedback is gold\n3. Iterate fast, learn faster\n4. Collaboration wins\n5. Stay curious!\n\nWho else is learning something new today? 🚀',
    images: [],
    likes: 234,
    comments: 18,
    shares: 12,
    views: 1200,
    liked: false,
    commented: false,
    isAuthor: false,
    edited: false,
  },
  {
    id: 2,
    author: 'Alex Chen',
    avatar: 'AC',
    title: 'Data Scientist',
    company: 'Meta',
    location: 'Los Angeles',
    timestamp: new Date(Date.now() - 5 * 3600000),
    category: 'Project Showcase',
    content:
      'Excited to share our latest ML project! Built an AI model that achieves 98% accuracy on image classification tasks. Check out the results! 🤖',
    images: [
      {
        id: 'sample-1',
        url: 'https://via.placeholder.com/600x400?text=AI+Model+Results',
        name: 'ai-model.jpg',
      },
    ],
    likes: 567,
    comments: 42,
    shares: 89,
    views: 3400,
    liked: false,
    commented: false,
    isAuthor: false,
    edited: false,
  },
  {
    id: 3,
    author: 'Emily Rodriguez',
    avatar: 'ER',
    title: 'Finance Manager',
    company: 'Goldman Sachs',
    location: 'New York',
    timestamp: new Date(Date.now() - 1 * 86400000),
    category: 'Success Story',
    content:
      '3 years ago, I didn\'t know where my career would go. Today, I\'m proud to announce that I\'ve been promoted to Senior Manager! 🎉\n\nA big thank you to my mentors, colleagues, and this amazing alumni community for believing in me. The journey continues!',
    images: [],
    likes: 1203,
    comments: 87,
    shares: 156,
    views: 5600,
    liked: false,
    commented: false,
    isAuthor: false,
    edited: false,
  },
  {
    id: 4,
    author: 'Michael Park',
    avatar: 'MP',
    title: 'Healthcare Consultant',
    company: 'McKinsey',
    location: 'Chicago',
    timestamp: new Date(Date.now() - 2 * 86400000),
    category: 'Mentorship',
    content:
      'I\'m starting a mentorship program for aspiring healthcare professionals! If you\'re interested in learning about:\n\n✓ Healthcare strategy\n✓ Consulting career path\n✓ Interview preparation\n✓ Industry insights\n\nLet\'s connect! I\'m passionate about helping the next generation succeed. 10 spots available!',
    images: [],
    likes: 345,
    comments: 56,
    shares: 34,
    views: 1800,
    liked: false,
    commented: false,
    isAuthor: false,
    edited: false,
  },
  {
    id: 5,
    author: 'Lisa Wong',
    avatar: 'LW',
    title: 'Marketing Director',
    company: 'Nike',
    location: 'Austin',
    timestamp: new Date(Date.now() - 3 * 86400000),
    category: 'Project Showcase',
    content:
      'Just launched a new digital marketing campaign for Nike! Showcasing how AI + creativity = amazing results. The campaign went viral with 2M+ impressions in the first week! 🎯\n\nProof that innovation in marketing is alive and well. What\'s your take on AI in marketing?',
    images: [],
    likes: 892,
    comments: 123,
    shares: 267,
    views: 8900,
    liked: false,
    commented: false,
    isAuthor: false,
    edited: false,
  },
];

// ========== STYLED COMPONENTS ==========
const PostCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius * 2,
  transition: theme.transitions.create(['box-shadow', 'transform'], {
    duration: 300,
  }),
  '&:hover': {
    boxShadow: theme.shadows[8],
    transform: 'translateY(-4px)',
  },
}));

const CommentField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.shape.borderRadius * 2,
  },
}));

const FilterPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2.5),
  marginBottom: theme.spacing(3),
  backgroundColor: alpha(theme.palette.primary.main, 0.02),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius * 2,
}));

const CreatePostArea = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  border: `2px dashed ${theme.palette.primary.main}`,
  borderRadius: theme.shape.borderRadius * 2,
  backgroundColor: alpha(theme.palette.primary.main, 0.02),
}));

const ActionButton = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontSize: '0.9rem',
  fontWeight: 600,
  transition: theme.transitions.create(['background-color', 'color'], {
    duration: 200,
  }),
}));

const UploadBox = styled(Box, { shouldForwardProp: (prop) => prop !== 'isDragActive' })(
  ({ theme, isDragActive }) => ({
    border: `2px dashed ${isDragActive ? theme.palette.primary.main : theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    padding: theme.spacing(3),
    textAlign: 'center',
    cursor: 'pointer',
    backgroundColor: isDragActive ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
    transition: theme.transitions.create(['all']),
    '&:hover': {
      borderColor: theme.palette.primary.main,
      backgroundColor: alpha(theme.palette.primary.main, 0.05),
    },
  })
);

// ========== FORMAT TIME UTILITY ==========
const formatTime = (date) => {
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
};

// ========== POST SKELETON LOADER ==========
const PostSkeleton = () => (
  <PostCard>
    <CardHeader
      avatar={<Skeleton variant="circular" width={40} height={40} />}
      title={<Skeleton width="80%" />}
      subheader={<Skeleton width="60%" />}
    />
    <CardContent>
      <Skeleton />
      <Skeleton width="80%" />
    </CardContent>
  </PostCard>
);

// ========== CREATE POST DIALOG WITH PHOTO UPLOAD ==========
const CreatePostDialog = ({ open, onClose, onSubmit, isSubmitting, currentUser }) => {
  const [formData, setFormData] = useState({
    content: '',
    category: 'Career Tips',
    images: [],
  });
  const [charCount, setCharCount] = useState(0);
  const [imageErrors, setImageErrors] = useState([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef(null);
  const maxChars = 5000;
  const maxImages = 4;

  const handleContentChange = useCallback((e) => {
    const content = e.target.value;
    if (content.length <= maxChars) {
      setFormData((prev) => ({ ...prev, content }));
      setCharCount(content.length);
    }
  }, []);

  // ✅ Handle File Upload - Process Images
  const processImages = useCallback((files) => {
    const newErrors = [];
    const newImages = [...formData.images];

    Array.from(files).forEach((file) => {
      // Validate file type
      if (!ALLOWED_FORMATS.includes(file.type)) {
        newErrors.push(`${file.name}: Invalid format (JPG, PNG, GIF, WebP only)`);
        return;
      }

      // Validate file size
      if (file.size > MAX_FILE_SIZE) {
        newErrors.push(`${file.name}: File too large (max 5MB)`);
        return;
      }

      // Check max images
      if (newImages.length >= maxImages) {
        newErrors.push(`Maximum ${maxImages} images allowed`);
        return;
      }

      // Read file and create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = {
          id: `${Date.now()}-${Math.random()}`,
          url: e.target.result, // Base64 data URL
          name: file.name,
          file: file,
        };

        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, imageData],
        }));
      };
      reader.onerror = () => {
        newErrors.push(`${file.name}: Failed to read file`);
      };
      reader.readAsDataURL(file);
    });

    setImageErrors(newErrors);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [formData.images]);

  // ✅ Handle Drag and Drop
  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    processImages(e.dataTransfer.files);
  }, [processImages]);

  // ✅ Delete Image
  const handleDeleteImage = useCallback((imageId) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((img) => img.id !== imageId),
    }));
  }, []);

  const handleSubmit = useCallback(() => {
    if (formData.content.trim().length > 10) {
      onSubmit(formData);
      setFormData({ content: '', category: 'Career Tips', images: [] });
      setCharCount(0);
      setImageErrors([]);
    }
  }, [formData, onSubmit]);

  const handleClose = useCallback(() => {
    onClose();
    setFormData({ content: '', category: 'Career Tips', images: [] });
    setCharCount(0);
    setImageErrors([]);
    setIsDragActive(false);
  }, [onClose]);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            📝 Create a Post
          </Typography>
          <IconButton onClick={handleClose} size="small" disabled={isSubmitting}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5} sx={{ mt: 2 }}>
          {/* User Info */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
              {currentUser.avatar}
            </Avatar>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                {currentUser.name}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {currentUser.title} at {currentUser.company}
              </Typography>
            </Box>
          </Box>

          <Divider />

          {/* Category Selection */}
          <FormControl fullWidth size="small">
            <InputLabel>Category</InputLabel>
            <Select
              value={formData.category}
              onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
              label="Category"
              disabled={isSubmitting}
            >
              {CATEGORIES.filter((cat) => cat !== 'All').map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Content TextField */}
          <CommentField
            fullWidth
            multiline
            rows={4}
            placeholder="Share your thoughts, achievements, or opportunities with the community..."
            value={formData.content}
            onChange={handleContentChange}
            disabled={isSubmitting}
            variant="outlined"
          />

          {/* Image Upload Section */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5 }}>
              📷 Add Photos ({formData.images.length}/{maxImages})
            </Typography>

            {/* Drag and Drop Area */}
            <UploadBox
              isDragActive={isDragActive}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              sx={{ cursor: 'pointer' }}
            >
              <CloudUploadIcon
                sx={{
                  fontSize: 40,
                  color: isDragActive ? 'primary.main' : 'text.secondary',
                  mb: 1,
                }}
              />
              <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                {isDragActive ? '✅ Drop images here' : '📌 Drag & drop images or click to browse'}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                JPG, PNG, GIF, WebP up to 5MB each
              </Typography>
              
              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept={ALLOWED_FORMATS.join(',')}
                style={{ display: 'none' }}
                onChange={(e) => processImages(e.target.files)}
                disabled={isSubmitting || formData.images.length >= maxImages}
              />
            </UploadBox>

            {/* Error Messages */}
            {imageErrors.length > 0 && (
              <Alert severity="error" sx={{ mt: 1.5 }}>
                <Stack spacing={0.5}>
                  {imageErrors.map((error, idx) => (
                    <Typography key={idx} variant="caption">
                      ❌ {error}
                    </Typography>
                  ))}
                </Stack>
              </Alert>
            )}

            {/* Image Previews - Display Grid */}
            {formData.images.length > 0 && (
              <Box sx={{ mt: 2, mb: 2 }}>
                <ImageList sx={{}} cols={formData.images.length > 2 ? 2 : 1} gap={8}>
                  {formData.images.map((image) => (
                    <ImageListItem key={image.id} sx={{ position: 'relative' }}>
                      <Box
                        sx={{
                          position: 'relative',
                          width: '100%',
                          paddingBottom: '100%',
                        }}
                      >
                        <Box
                          component="img"
                          src={image.url}
                          alt={image.name}
                          sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: 1,
                          }}
                          onError={(e) => {
                            console.error('Image failed to load:', image.name);
                            e.target.src = 'https://via.placeholder.com/200?text=Image+Error';
                          }}
                        />
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteImage(image.id)}
                          disabled={isSubmitting}
                          sx={{
                            position: 'absolute',
                            top: 4,
                            right: 4,
                            backgroundColor: 'error.main',
                            color: 'error.contrastText',
                            '&:hover': {
                              backgroundColor: 'error.dark',
                            },
                          }}
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </ImageListItem>
                  ))}
                </ImageList>
              </Box>
            )}
          </Box>

          {/* Character Count */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography
                variant="caption"
                color={charCount > maxChars * 0.9 ? 'error' : 'textSecondary'}
              >
                {charCount} / {maxChars}
              </Typography>
              {charCount > maxChars * 0.8 && (
                <LinearProgress
                  variant="determinate"
                  value={(charCount / maxChars) * 100}
                  sx={{ width: 50 }}
                />
              )}
            </Box>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2.5 }}>
        <Button onClick={handleClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting || formData.content.trim().length < 10}
          startIcon={isSubmitting ? <CircularProgress size={20} /> : <SendIcon />}
        >
          {isSubmitting ? 'Publishing...' : `Publish${formData.images.length > 0 ? ` with ${formData.images.length} photo${formData.images.length > 1 ? 's' : ''}` : ''}`}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== COMMENT DIALOG ==========
const CommentDialog = ({ open, post, onClose, onAddComment, isSubmitting }) => {
  const [commentText, setCommentText] = useState('');

  const handleSubmit = useCallback(() => {
    if (commentText.trim().length > 0) {
      onAddComment(post.id, commentText);
      setCommentText('');
    }
  }, [commentText, post, onAddComment]);

  if (!post) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">💬 Comments</Typography>
          <IconButton onClick={onClose} size="small" disabled={isSubmitting}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5}>
          {/* Original Post Preview */}
          <Box sx={{ p: 2, backgroundColor: 'action.hover', borderRadius: 1.5 }}>
            <Box sx={{ display: 'flex', gap: 1.5, mb: 1.5 }}>
              <Avatar sx={{ bgcolor: 'primary.main' }}>{post.avatar}</Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  {post.author}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {post.title} at {post.company}
                </Typography>
              </Box>
            </Box>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
              {post.content.substring(0, 150)}...
            </Typography>
            {post.images?.length > 0 && (
              <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 1 }}>
                📷 {post.images.length} image{post.images.length > 1 ? 's' : ''}
              </Typography>
            )}
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Typography variant="caption" color="textSecondary">
                👍 {post.likes}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                💬 {post.comments}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                👁️ {post.views}
              </Typography>
            </Box>
          </Box>

          {/* Comment Input */}
          <CommentField
            fullWidth
            multiline
            rows={3}
            placeholder="Write a thoughtful comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            disabled={isSubmitting}
            variant="outlined"
            size="small"
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2.5 }}>
        <Button onClick={onClose} disabled={isSubmitting}>
          Close
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting || commentText.trim().length === 0}
          startIcon={isSubmitting ? <CircularProgress size={20} /> : <SendIcon />}
        >
          Post Comment
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ========== POST OPTIONS MENU ==========
const PostOptionsMenu = ({ anchorEl, onClose, onEdit, onDelete, onReport, isAuthor }) => {
  return (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={onClose}
      PaperProps={{
        sx: { borderRadius: 1.5, minWidth: 180 },
      }}
    >
      {isAuthor && (
        <>
          <MenuItem onClick={onEdit}>
            <EditIcon fontSize="small" sx={{ mr: 1 }} />
            Edit Post
          </MenuItem>
          <MenuItem onClick={onDelete}>
            <DeleteIcon fontSize="small" sx={{ mr: 1, color: 'error.main' }} />
            <Typography color="error">Delete Post</Typography>
          </MenuItem>
          <Divider />
        </>
      )}
      <MenuItem onClick={onReport}>
        <ReportIcon fontSize="small" sx={{ mr: 1 }} />
        Report Post
      </MenuItem>
    </Menu>
  );
};

// ========== MAIN POSTS PAGE ==========
const PostsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [posts, setPosts] = useState(initialPosts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [createPostOpen, setCreatePostOpen] = useState(false);
  const [commentDialogOpen, setCommentDialogOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [sortBy, setSortBy] = useState('recent');
  const [anchorEl, setAnchorEl] = useState(null);
  const [optionsPostId, setOptionsPostId] = useState(null);

  const currentUser = {
    name: 'You',
    title: 'Software Engineer',
    company: 'TechCorp',
    avatar: 'Y',
  };

  const filteredPosts = useMemo(() => {
    let result = posts.filter((post) => {
      const matchesSearch =
        post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.company.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    if (sortBy === 'recent') {
      result.sort((a, b) => b.timestamp - a.timestamp);
    } else if (sortBy === 'trending') {
      result.sort((a, b) => (b.likes + b.comments + b.views) - (a.likes + a.comments + a.views));
    } else if (sortBy === 'mostViewed') {
      result.sort((a, b) => b.views - a.views);
    }

    return result;
  }, [posts, searchTerm, selectedCategory, sortBy]);

  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);

  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  }, []);

  // ✅ Handle Create Post with Images
  const handleCreatePost = useCallback(
    async (formData) => {
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const newPost = {
        id: Math.max(...posts.map((p) => p.id), 0) + 1,
        author: currentUser.name,
        avatar: currentUser.avatar,
        title: currentUser.title,
        company: currentUser.company,
        location: 'Your Location',
        timestamp: new Date(),
        category: formData.category,
        content: formData.content,
        images: formData.images.map((img) => ({
          id: img.id,
          url: img.url,
          name: img.name,
        })),
        likes: 0,
        comments: 0,
        shares: 0,
        views: 0,
        liked: false,
        commented: false,
        isAuthor: true,
        edited: false,
      };

      setPosts((prev) => [newPost, ...prev]);
      setCreatePostOpen(false);
      setSnackbar({
        open: true,
        message: `✅ Post published${formData.images.length > 0 ? ` with ${formData.images.length} image${formData.images.length !== 1 ? 's' : ''}` : ''}!`,
        severity: 'success',
      });
      setIsSubmitting(false);
    },
    [posts, currentUser]
  );

  const handleLike = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            liked: !post.liked,
            likes: post.liked ? post.likes - 1 : post.likes + 1,
          };
        }
        return post;
      })
    );
  }, []);

  const handleOpenCommentDialog = useCallback((post) => {
    setSelectedPost(post);
    setCommentDialogOpen(true);
  }, []);

  const handleAddComment = useCallback(async (postId, commentText) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: post.comments + 1, commented: true }
          : post
      )
    );

    setSnackbar({
      open: true,
      message: '💬 Comment added!',
      severity: 'success',
    });

    setCommentDialogOpen(false);
    setIsSubmitting(false);
  }, []);

  const handleShare = useCallback((post) => {
    if (navigator.share) {
      navigator.share({
        title: post.author,
        text: post.content.substring(0, 100),
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setSnackbar({
        open: true,
        message: '📋 Link copied!',
        severity: 'info',
      });
    }
  }, []);

  const handlePageChange = useCallback((e, page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar({ ...snackbar, open: false });
  }, [snackbar]);

  const handleOptionsClick = useCallback((e, postId) => {
    setAnchorEl(e.currentTarget);
    setOptionsPostId(postId);
  }, []);

  const handleOptionsClose = useCallback(() => {
    setAnchorEl(null);
    setOptionsPostId(null);
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
          📰 Alumni Feed
        </Typography>
        <Typography color="textSecondary">
          Share updates, opportunities, and inspire the community
        </Typography>
      </Box>

      {/* Create Post Card */}
      <CreatePostArea elevation={0}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 44, height: 44 }}>
              {currentUser.avatar}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <TextField
                fullWidth
                placeholder="What's on your mind?"
                variant="outlined"
                size="small"
                onClick={() => setCreatePostOpen(true)}
                sx={{ mb: 1.5 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon color="action" sx={{ fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />
              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                <ActionButton
                  variant="text"
                  size="small"
                  startIcon={<ImageIcon />}
                  onClick={() => setCreatePostOpen(true)}
                >
                  Photo
                </ActionButton>
                <ActionButton
                  variant="contained"
                  size="small"
                  onClick={() => setCreatePostOpen(true)}
                  startIcon={<AddIcon />}
                >
                  Post
                </ActionButton>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </CreatePostArea>

      {/* Filters */}
      <FilterPaper>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              placeholder="🔍 Search posts..."
              variant="outlined"
              size="small"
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
          </Grid>
          <Grid item xs={12} sm={3}>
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
          <Grid item xs={12} sm={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Sort</InputLabel>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                label="Sort"
              >
                <MenuItem value="recent">Most Recent</MenuItem>
                <MenuItem value="trending">Trending</MenuItem>
                <MenuItem value="mostViewed">Most Viewed</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </FilterPaper>

      {/* Posts List */}
      {loading ? (
        <Stack spacing={2}>
          {[1, 2, 3].map((i) => (
            <PostSkeleton key={i} />
          ))}
        </Stack>
      ) : paginatedPosts.length > 0 ? (
        <>
          <Stack spacing={2} sx={{ mb: 4 }}>
            {paginatedPosts.map((post) => (
              <PostCard key={post.id} elevation={1}>
                {/* Post Header */}
                <CardHeader
                  avatar={<Avatar sx={{ bgcolor: 'primary.main' }}>{post.avatar}</Avatar>}
                  title={
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        {post.author}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {post.title} at {post.company} • {post.location}
                      </Typography>
                    </Box>
                  }
                  subheader={
                    <Box sx={{ display: 'flex', gap: 1, mt: 0.5, alignItems: 'center' }}>
                      <Typography variant="caption" color="textSecondary">
                        {formatTime(post.timestamp)}
                      </Typography>
                      <Chip
                        label={post.category}
                        size="small"
                        variant="outlined"
                        sx={{ ml: 'auto' }}
                      />
                    </Box>
                  }
                  action={
                    <IconButton
                      size="small"
                      onClick={(e) => handleOptionsClick(e, post.id)}
                    >
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  }
                />

                {/* Post Content */}
                <CardContent>
                  <Typography
                    variant="body2"
                    sx={{ whiteSpace: 'pre-wrap', mb: 2, lineHeight: 1.6 }}
                  >
                    {post.content}
                  </Typography>

                  {/* ✅ Display Images */}
                  {post.images && post.images.length > 0 && (
                    <ImageList
                      sx={{ mb: 2, borderRadius: 1, overflow: 'hidden' }}
                      cols={post.images.length > 2 ? 2 : 1}
                      gap={8}
                    >
                      {post.images.map((image) => (
                        <ImageListItem key={image.id}>
                          <Box
                            component="img"
                            src={image.url}
                            alt={image.name}
                            sx={{
                              borderRadius: 1,
                              width: '100%',
                              maxHeight: 400,
                              objectFit: 'cover',
                              display: 'block',
                            }}
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/400?text=Image+Error';
                            }}
                          />
                        </ImageListItem>
                      ))}
                    </ImageList>
                  )}
                </CardContent>

                {/* Post Stats */}
                <Box sx={{ px: 2, py: 1.5, backgroundColor: alpha('#fff', 0.5) }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
                    <Typography variant="caption" color="textSecondary">
                      👍 {post.likes} likes
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      💬 {post.comments} comments
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      👁️ {post.views} views
                    </Typography>
                    {post.images && post.images.length > 0 && (
                      <Typography variant="caption" color="textSecondary">
                        📷 {post.images.length}
                      </Typography>
                    )}
                  </Box>
                </Box>

                <Divider />

                {/* Post Actions */}
                <CardActions sx={{ justifyContent: 'space-around', p: 1.5 }}>
                  <ActionButton
                    size="small"
                    startIcon={post.liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                    onClick={() => handleLike(post.id)}
                    sx={{ color: post.liked ? 'error.main' : 'textSecondary' }}
                  >
                    Like
                  </ActionButton>
                  <ActionButton
                    size="small"
                    startIcon={<CommentIcon />}
                    onClick={() => handleOpenCommentDialog(post)}
                  >
                    Comment
                  </ActionButton>
                  <ActionButton
                    size="small"
                    startIcon={<ShareIcon />}
                    onClick={() => handleShare(post)}
                  >
                    Share
                  </ActionButton>
                </CardActions>
              </PostCard>
            ))}
          </Stack>

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
                size={isMobile ? 'small' : 'medium'}
              />
            </Box>
          )}
        </>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <TrendingIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="textSecondary" sx={{ mb: 1 }}>
            No posts found
          </Typography>
          <Button
            variant="contained"
            onClick={() => setCreatePostOpen(true)}
            startIcon={<AddIcon />}
          >
            Create First Post
          </Button>
        </Box>
      )}

      {/* Create Post Dialog */}
      <CreatePostDialog
        open={createPostOpen}
        onClose={() => setCreatePostOpen(false)}
        onSubmit={handleCreatePost}
        isSubmitting={isSubmitting}
        currentUser={currentUser}
      />

      {/* Comment Dialog */}
      <CommentDialog
        open={commentDialogOpen}
        post={selectedPost}
        onClose={() => setCommentDialogOpen(false)}
        onAddComment={handleAddComment}
        isSubmitting={isSubmitting}
      />

      {/* Post Options Menu */}
      <PostOptionsMenu
        anchorEl={anchorEl}
        onClose={handleOptionsClose}
        onEdit={() => {
          setSnackbar({
            open: true,
            message: 'Edit feature coming soon!',
            severity: 'info',
          });
          handleOptionsClose();
        }}
        onDelete={() => {
          setPosts((prev) => prev.filter((p) => p.id !== optionsPostId));
          setSnackbar({
            open: true,
            message: 'Post deleted',
            severity: 'success',
          });
          handleOptionsClose();
        }}
        onReport={() => {
          setSnackbar({
            open: true,
            message: 'Report submitted!',
            severity: 'success',
          });
          handleOptionsClose();
        }}
        isAuthor={posts.find((p) => p.id === optionsPostId)?.isAuthor}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ borderRadius: 1.5 }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default PostsPage;
