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
  Snackbar,
  Alert,
  CircularProgress,
  Tooltip,
  useMediaQuery,
  useTheme,
  LinearProgress,
  ImageList,
  ImageListItem,
  Skeleton,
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
  'Campus Life',
  'Study Tips',
  'Events',
  'Questions',
  'Clubs',
  'Announcements'
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FORMATS = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

// ========== STYLED COMPONENTS ==========
const PostCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  borderRadius: theme.shape.borderRadius * 2,
  boxShadow: theme.shadows[1],
  '&:hover': {
    boxShadow: theme.shadows[4],
  },
}));

const ActionButton = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  color: theme.palette.text.secondary,
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.08),
  },
}));

const CommentField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.shape.borderRadius * 2,
    backgroundColor: theme.palette.background.paper,
  },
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

// ========== HELPER FUNCTIONS ==========
const formatTime = (date) => {
  const now = new Date();
  const diffInSeconds = Math.floor((now - new Date(date)) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// ========== COMPONENTS ==========
const PostSkeleton = () => (
  <PostCard>
    <CardContent>
      <Box display="flex" alignItems="center" mb={2}>
        <Skeleton variant="circular" width={40} height={40} />
        <Box ml={2} width="100%">
          <Skeleton width="60%" height={24} />
          <Skeleton width="40%" height={16} />
        </Box>
      </Box>
      <Skeleton variant="rectangular" width="100%" height={100} sx={{ borderRadius: 1 }} />
      <Box display="flex" justifyContent="space-between" mt={2}>
        <Skeleton width="30%" height={20} />
        <Skeleton width="20%" height={20} />
      </Box>
    </CardContent>
  </PostCard>
);

const CreatePostDialog = ({ open, onClose, onSubmit, isSubmitting, currentUser }) => {
  const [formData, setFormData] = useState({
    content: '',
    category: 'Campus Life',
    images: [],
  });
  const [charCount, setCharCount] = useState(0);
  const [imageErrors, setImageErrors] = useState([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef(null);
  const maxChars = 2000;
  const maxImages = 4;

  const handleContentChange = useCallback((e) => {
    const content = e.target.value;
    if (content.length <= maxChars) {
      setFormData(prev => ({ ...prev, content }));
      setCharCount(content.length);
    }
  }, []);

  const processImages = useCallback((files) => {
    const newErrors = [];
    const newImages = [...formData.images];

    Array.from(files).forEach((file) => {
      if (!ALLOWED_FORMATS.includes(file.type)) {
        newErrors.push(`${file.name}: Invalid format (JPG, PNG, GIF, WebP only)`);
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        newErrors.push(`${file.name}: File too large (max 5MB)`);
        return;
      }

      if (newImages.length >= maxImages) {
        newErrors.push(`Maximum ${maxImages} images allowed`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = {
          id: `${Date.now()}-${Math.random()}`,
          url: e.target.result,
          name: file.name,
          file: file,
        };

        setFormData(prev => ({
          ...prev,
          images: [...prev.images, imageData],
        }));
      };
      reader.readAsDataURL(file);
    });

    setImageErrors(newErrors);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [formData.images]);

  const handleDragEvents = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    processImages(e.dataTransfer.files);
  }, [processImages]);

  const handleDeleteImage = useCallback((imageId) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter(img => img.id !== imageId),
    }));
  }, []);

  const handleSubmit = useCallback(() => {
    if (formData.content.trim().length > 0) {
      onSubmit(formData);
      setFormData({ content: '', category: 'Campus Life', images: [] });
      setCharCount(0);
      setImageErrors([]);
    }
  }, [formData, onSubmit]);

  const handleClose = useCallback(() => {
    onClose();
    setFormData({ content: '', category: 'Campus Life', images: [] });
    setCharCount(0);
    setImageErrors([]);
    setIsDragActive(false);
  }, [onClose]);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Create Post</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2}>
          <Box display="flex" alignItems="center" mb={1}>
            <Avatar sx={{ width: 40, height: 40, mr: 1.5 }}>
              {currentUser?.name?.charAt(0) || 'U'}
            </Avatar>
            <Box>
              <Typography variant="subtitle2" fontWeight={600}>
                {currentUser?.name || 'User'}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {currentUser?.title || 'Student'}
              </Typography>
            </Box>
          </Box>

          <TextField
            select
            size="small"
            value={formData.category}
            onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
            fullWidth
            sx={{ mb: 1 }}
          >
            {CATEGORIES.filter(cat => cat !== 'All').map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>

          <CommentField
            fullWidth
            multiline
            rows={4}
            placeholder="What's on your mind?"
            value={formData.content}
            onChange={handleContentChange}
            margin="normal"
            variant="outlined"
          />

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5 }}>
              📷 Add Photos ({formData.images.length}/{maxImages})
            </Typography>

            <UploadBox
              isDragActive={isDragActive}
              onDragEnter={handleDragEvents}
              onDragLeave={handleDragEvents}
              onDragOver={handleDragEvents}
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
      <DialogActions>
        <Button onClick={handleClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={isSubmitting || formData.content.trim().length === 0}
          startIcon={isSubmitting ? <CircularProgress size={20} /> : <SendIcon />}
        >
          {isSubmitting ? 'Posting...' : `Post${formData.images.length > 0 ? ` with ${formData.images.length} photo${formData.images.length > 1 ? 's' : ''}` : ''}`}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const CommentDialog = ({ open, post, onClose, onAddComment, isSubmitting }) => {
  const [comment, setComment] = useState('');
  const [charCount, setCharCount] = useState(0);
  const maxChars = 1000;

  const handleCommentChange = (e) => {
    const value = e.target.value;
    if (value.length <= maxChars) {
      setComment(value);
      setCharCount(value.length);
    }
  };

  const handleSubmit = () => {
    if (comment.trim()) {
      onAddComment(comment);
      setComment('');
      setCharCount(0);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>💬 Comments</DialogTitle>
      <DialogContent dividers>
        <Box mb={2}>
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
          </Box>
        </Box>
        <Divider sx={{ my: 2 }} />
        
        <Box sx={{ maxHeight: 300, overflowY: 'auto', mb: 2 }}>
          {post.commentsList?.length > 0 ? (
            post.commentsList.map((comment, index) => (
              <Box key={index} mb={2}>
                <Box display="flex" alignItems="center" mb={0.5}>
                  <Avatar sx={{ width: 32, height: 32, mr: 1 }}>
                    {comment.author.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600}>
                      {comment.author}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {formatTime(comment.timestamp)}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="body2" sx={{ ml: 5 }}>
                  {comment.text}
                </Typography>
                {index < post.commentsList.length - 1 && <Divider sx={{ my: 1.5 }} />}
              </Box>
            ))
          ) : (
            <Box textAlign="center" py={3}>
              <Typography variant="body2" color="textSecondary">
                No comments yet. Be the first to comment!
              </Typography>
            </Box>
          )}
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <CommentField
          fullWidth
          placeholder="Write a comment..."
          variant="outlined"
          size="small"
          value={comment}
          onChange={handleCommentChange}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={handleSubmit}
                  disabled={!comment.trim() || isSubmitting}
                  color="primary"
                >
                  <SendIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </DialogActions>
    </Dialog>
  );
};

const PostOptionsMenu = ({ anchorEl, onClose, onEdit, onDelete, onReport, isAuthor }) => {
  const open = Boolean(anchorEl);

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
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

// ========== MAIN COMPONENT ==========
const StudentPostsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Sample data - replace with actual API calls
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Alex Johnson',
      avatar: 'AJ',
      title: 'Computer Science Student',
      timestamp: new Date(Date.now() - 3600000 * 2), // 2 hours ago
      category: 'Study Tips',
      content: 'Just found this amazing resource for learning React! Has anyone else used this before? Would love to hear your thoughts.',
      images: [
        {
          id: 'img1',
          url: 'https://via.placeholder.com/600x400?text=React+Resource',
          name: 'react-resource.jpg'
        }
      ],
      likes: 24,
      comments: 8,
      shares: 3,
      views: 145,
      liked: false,
      commented: false,
      isAuthor: true,
      commentsList: [
        {
          id: 1,
          author: 'Taylor Swift',
          text: 'This looks great! Thanks for sharing!',
          timestamp: new Date(Date.now() - 3600000) // 1 hour ago
        },
        {
          id: 2,
          author: 'John Doe',
          text: 'I\'ve used this before. The tutorials are very beginner-friendly.',
          timestamp: new Date(Date.now() - 1800000) // 30 minutes ago
        }
      ]
    },
    {
      id: 2,
      author: 'Maria Garcia',
      avatar: 'MG',
      title: 'Biology Major',
      timestamp: new Date(Date.now() - 86400000), // 1 day ago
      category: 'Campus Life',
      content: 'The new science building is amazing! The labs are so well-equipped. Anyone else have classes there this semester?',
      images: [],
      likes: 42,
      comments: 12,
      shares: 5,
      views: 230,
      liked: true,
      commented: false,
      isAuthor: false,
      commentsList: []
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('recent');
  const [currentPage, setCurrentPage] = useState(1);
  const [createPostOpen, setCreatePostOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [commentDialogOpen, setCommentDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [optionsPostId, setOptionsPostId] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  // Current user (simulate logged-in user)
  const currentUser = {
    name: 'You',
    title: 'Student',
    avatar: 'Y',
  };

  // Filter and sort posts
  const filteredPosts = useMemo(() => {
    let result = posts.filter((post) => {
      const matchesSearch =
        post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === 'recent') {
      result.sort((a, b) => b.timestamp - a.timestamp);
    } else if (sortBy === 'popular') {
      result.sort((a, b) => (b.likes + b.comments * 2) - (a.likes + a.comments * 2));
    }

    return result;
  }, [posts, searchTerm, selectedCategory, sortBy]);

  // Pagination
  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);

  // Handlers
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCreatePost = async (formData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newPost = {
      id: Math.max(...posts.map(p => p.id), 0) + 1,
      author: currentUser.name,
      avatar: currentUser.avatar,
      title: currentUser.title,
      timestamp: new Date(),
      category: formData.category,
      content: formData.content,
      images: formData.images.map(img => ({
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
      commentsList: []
    };

    setPosts(prev => [newPost, ...prev]);
    setCreatePostOpen(false);
    setSnackbar({
      open: true,
      message: '🎉 Post created successfully!',
      severity: 'success',
    });
    setIsSubmitting(false);
  };

  const handleLike = (postId) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? {
              ...post,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
              liked: !post.liked,
            }
          : post
      )
    );
  };

  const handleCommentClick = (post) => {
    setSelectedPost(post);
    setCommentDialogOpen(true);
  };

  const handleAddComment = async (commentText) => {
    if (!selectedPost || !commentText.trim()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newComment = {
      id: Date.now(),
      author: currentUser.name,
      text: commentText,
      timestamp: new Date(),
    };
    
    setPosts(prev =>
      prev.map(post =>
        post.id === selectedPost.id
          ? {
              ...post,
              comments: post.comments + 1,
              commentsList: [newComment, ...(post.commentsList || [])],
              commented: true,
            }
          : post
      )
    );
    
    setSnackbar({
      open: true,
      message: '💬 Comment added!',
      severity: 'success',
    });
    
    setIsSubmitting(false);
  };

  const handleShare = async (postId) => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setSnackbar({
        open: true,
        message: '🔗 Link copied to clipboard!',
        severity: 'info',
      });
    } catch (err) {
      console.error('Failed to copy link:', err);
      setSnackbar({
        open: true,
        message: '❌ Failed to copy link',
        severity: 'error',
      });
    }
  };

  const handleOptionsClick = (event, postId) => {
    setAnchorEl(event.currentTarget);
    setOptionsPostId(postId);
  };

  const handleOptionsClose = () => {
    setAnchorEl(null);
    setOptionsPostId(null);
  };

  const handleEditPost = () => {
    // Implement edit functionality
    const postToEdit = posts.find(post => post.id === optionsPostId);
    if (postToEdit) {
      // Set up edit state and open create post dialog in edit mode
      setCreatePostOpen(true);
      // You would typically set some state here to track that we're editing
    }
    handleOptionsClose();
  };

  const handleDeletePost = () => {
    setPosts(prev => prev.filter(post => post.id !== optionsPostId));
    setSnackbar({
      open: true,
      message: '🗑️ Post deleted',
      severity: 'info',
    });
    handleOptionsClose();
  };

  const handleReportPost = () => {
    setSnackbar({
      open: true,
      message: '🚩 Thank you for reporting. We will review this post.',
      severity: 'info',
    });
    handleOptionsClose();
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
          📚 Student Feed
        </Typography>
        <Typography color="textSecondary">
          Connect with fellow students, share resources, and stay updated on campus life
        </Typography>
      </Box>

      {/* Create Post Card */}
      <Card sx={{ mb: 3, borderRadius: 2, boxShadow: 1 }}>
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ width: 40, height: 40, mr: 2 }}>
            {currentUser.avatar}
          </Avatar>
          <Box
            onClick={() => setCreatePostOpen(true)}
            sx={{
              flex: 1,
              p: 1.5,
              borderRadius: 20,
              bgcolor: 'action.hover',
              cursor: 'pointer',
              '&:hover': { bgcolor: 'action.selected' },
            }}
          >
            <Typography variant="body2" color="textSecondary">
              What's on your mind, {currentUser.name}?
            </Typography>
          </Box>
        </Box>
        <Divider />
        <Box sx={{ p: 1.5, display: 'flex', justifyContent: 'space-around' }}>
          <Button
            variant="text"
            size="small"
            startIcon={<ImageIcon />}
            onClick={() => setCreatePostOpen(true)}
          >
            Photo
          </Button>
        </Box>
      </Card>

      {/* Filters and Search */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            select
            fullWidth
            size="small"
            label="Category"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
          >
            {CATEGORIES.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            fullWidth
            size="small"
            select
            label="Sort by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <MenuItem value="recent">Most Recent</MenuItem>
            <MenuItem value="popular">Most Popular</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            placeholder="🔍 Search posts..."
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={handleSearch}
            InputProps={{
              startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
            }}
          />
        </Grid>
      </Grid>

      {/* Posts List */}
      {paginatedPosts.length > 0 ? (
        <Box>
          {paginatedPosts.map((post) => (
            <PostCard key={post.id}>
              <CardHeader
                avatar={
                  <Avatar sx={{ bgcolor: 'primary.main' }}>{post.avatar}</Avatar>
                }
                action={
                  <IconButton
                    onClick={(e) => handleOptionsClick(e, post.id)}
                    size="small"
                  >
                    <MoreVertIcon />
                  </IconButton>
                }
                title={
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600}>
                      {post.author}
                      {post.isAuthor && (
                        <Chip
                          label="You"
                          size="small"
                          sx={{
                            ml: 1,
                            height: 18,
                            fontSize: '0.65rem',
                            bgcolor: 'primary.light',
                            color: 'primary.contrastText',
                          }}
                        />
                      )}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1, mt: 0.5 }}>
                      <Typography variant="caption" color="textSecondary">
                        {post.title}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        •
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {formatTime(post.timestamp)}
                      </Typography>
                      <Chip
                        label={post.category}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.65rem',
                          bgcolor: 'action.selected',
                          color: 'text.secondary',
                        }}
                      />
                    </Box>
                  </Box>
                }
                sx={{ pb: 1 }}
              />
              <CardContent sx={{ pt: 0, pb: 1 }}>
                <Typography variant="body2" sx={{ whiteSpace: 'pre-line', mb: 2 }}>
                  {post.content}
                </Typography>

                {/* Post Images */}
                {post.images && post.images.length > 0 && (
                  <ImageList
                    sx={{
                      mb: 2,
                      borderRadius: 1,
                      overflow: 'hidden',
                      '& img': {
                        cursor: 'pointer',
                        transition: 'transform 0.2s',
                        '&:hover': {
                          transform: 'scale(1.02)',
                        },
                      },
                    }}
                    cols={post.images.length > 2 ? 2 : 1}
                    gap={8}
                  >
                    {post.images.map((image) => (
                      <ImageListItem key={image.id}>
                        <img
                          src={image.url}
                          alt={image.name}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: 'auto',
                            borderRadius: 4,
                          }}
                        />
                      </ImageListItem>
                    ))}
                  </ImageList>
                )}

                {/* Post Stats */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mt: 1,
                    mb: 1,
                  }}
                >
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Typography variant="caption" color="textSecondary">
                      👍 {post.likes}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      💬 {post.comments}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      👁️ {post.views}
                    </Typography>
                    {post.images?.length > 0 && (
                      <Typography variant="caption" color="textSecondary">
                        📷 {post.images.length}
                      </Typography>
                    )}
                  </Box>
                </Box>
              </CardContent>

              <Divider />

              {/* Post Actions */}
              <CardActions sx={{ p: 0 }}>
                <ActionButton
                  fullWidth
                  size="small"
                  startIcon={post.liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  onClick={() => handleLike(post.id)}
                  sx={{ color: post.liked ? 'error.main' : 'text.secondary' }}
                >
                  {post.liked ? 'Liked' : 'Like'}
                </ActionButton>
                <ActionButton
                  fullWidth
                  size="small"
                  startIcon={<CommentIcon />}
                  onClick={() => handleCommentClick(post)}
                  sx={{ color: post.commented ? 'primary.main' : 'text.secondary' }}
                >
                  Comment
                </ActionButton>
                <ActionButton
                  fullWidth
                  size="small"
                  startIcon={<ShareIcon />}
                  onClick={() => handleShare(post.id)}
                >
                  Share
                </ActionButton>
              </CardActions>
            </PostCard>
          ))}

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
              <Stack direction="row" spacing={1}>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={page === currentPage ? 'contained' : 'outlined'}
                    size="small"
                    onClick={() => setCurrentPage(page)}
                    sx={{ minWidth: 32, height: 32 }}
                  >
                    {page}
                  </Button>
                ))}
              </Stack>
            </Box>
          )}
        </Box>
      ) : (
        <Box
          sx={{
            textAlign: 'center',
            p: 4,
            borderRadius: 2,
            bgcolor: 'background.paper',
            boxShadow: 1,
          }}
        >
          <Typography variant="h6" color="textSecondary" sx={{ mb: 1 }}>
            No posts found
          </Typography>
          <Button
            variant="contained"
            onClick={() => setCreatePostOpen(true)}
            startIcon={<AddIcon />}
            sx={{ mt: 2 }}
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
      {selectedPost && (
        <CommentDialog
          open={commentDialogOpen}
          post={selectedPost}
          onClose={() => setCommentDialogOpen(false)}
          onAddComment={handleAddComment}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Post Options Menu */}
      <PostOptionsMenu
        anchorEl={anchorEl}
        onClose={handleOptionsClose}
        onEdit={handleEditPost}
        onDelete={handleDeletePost}
        onReport={handleReportPost}
        isAuthor={!!posts.find(p => p.id === optionsPostId)?.isAuthor}
      />

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ borderRadius: 1.5 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default StudentPostsPage;
