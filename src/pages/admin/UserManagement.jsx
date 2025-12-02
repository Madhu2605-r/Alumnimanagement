import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import {
  Box, Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, TextField, InputAdornment, Button, CircularProgress, Alert,
  IconButton, Tooltip, Chip, Avatar, FormControl, InputLabel, Select, MenuItem,
  Dialog, DialogTitle, DialogContent, DialogActions, Snackbar, Grid, Card, CardContent,
  LinearProgress, Divider, useTheme, useMediaQuery, Badge
} from '@mui/material';
import {
  Search as SearchIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Refresh as RefreshIcon,
  FileDownload as FileDownloadIcon,
  Block as BlockIcon,
  CheckCircle as CheckCircleIcon,
  Business as BusinessIcon,
  School as SchoolIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  People as PeopleIcon,
  Add as AddIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Security as SecurityIcon,
  VpnKey as VpnKeyIcon,
  History as HistoryIcon,
  Warning as WarningIcon
} from '@mui/icons-material';

// ✅ 1. ENHANCED API SERVICE WITH CACHING & RETRY LOGIC
class UserService {
  static instance;
  baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/users';
  timeout = 10000;
  cache = new Map();
  cacheExpiry = 5 * 60 * 1000;
  retryAttempts = 3;

  constructor() {
    if (UserService.instance) {
      return UserService.instance;
    }
    UserService.instance = this;
  }

  static getInstance() {
    return new UserService();
  }

  getFromCache(key) {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < this.cacheExpiry) {
      console.log('✅ Cache hit:', key);
      return cached.data;
    }
    this.cache.delete(key);
    return null;
  }

  setCache(key, data) {
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  clearCache(key) {
    if (key) this.cache.delete(key);
    else this.cache.clear();
  }

  async _fetchWithRetry(url, options = {}, attempt = 1) {
    try {
      return await this._fetch(url, options);
    } catch (err) {
      if (attempt < this.retryAttempts && err.message !== 'Aborted') {
        console.log(`Retry attempt ${attempt}/${this.retryAttempts}`);
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
        return this._fetchWithRetry(url, options, attempt + 1);
      }
      throw err;
    }
  }

  async _fetch(url, options = {}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          ...options.headers
        },
        signal: controller.signal,
        ...options
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Unknown error' }));
        throw new Error(error.message || `HTTP ${response.status}`);
      }

      return await response.json();
    } catch (err) {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        throw new Error('Request timeout - please check your connection');
      }
      throw err;
    }
  }

  async getUsers(filters = {}) {
    const cacheKey = `users_${JSON.stringify(filters)}`;
    const cached = this.getFromCache(cacheKey);
    if (cached) return cached;

    try {
      const data = process.env.NODE_ENV === 'development'
        ? this._generateMockUsers(50)
        : await this._fetchWithRetry(`${this.baseUrl}?${new URLSearchParams(filters)}`);

      this.setCache(cacheKey, data);
      return data;
    } catch (err) {
      console.error('Error fetching users:', err);
      throw err;
    }
  }

  async getUserById(id) {
    const cacheKey = `user_${id}`;
    const cached = this.getFromCache(cacheKey);
    if (cached) return cached;

    const data = await this._fetchWithRetry(`${this.baseUrl}/${id}`);
    this.setCache(cacheKey, data);
    return data;
  }

  async updateUser(id, data) {
    const updated = await this._fetchWithRetry(`${this.baseUrl}/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    });
    this.clearCache();
    return updated;
  }

  async deleteUser(id) {
    await this._fetchWithRetry(`${this.baseUrl}/${id}`, { method: 'DELETE' });
    this.clearCache();
  }

  async changeUserRole(userId, newRole) {
    const updated = await this._fetchWithRetry(`${this.baseUrl}/${userId}`, {
      method: 'PATCH',
      body: JSON.stringify({ role: newRole })
    });
    this.clearCache();
    return updated;
  }

  async blockUser(userId) {
    const updated = await this._fetchWithRetry(`${this.baseUrl}/${userId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'blocked' })
    });
    this.clearCache();
    return updated;
  }

  async bulkUpdate(ids, data) {
    await this._fetchWithRetry(`${this.baseUrl}/bulk-update`, {
      method: 'PATCH',
      body: JSON.stringify({ ids, data })
    });
    this.clearCache();
  }

  async bulkDelete(ids) {
    await this._fetchWithRetry(`${this.baseUrl}/bulk-delete`, {
      method: 'DELETE',
      body: JSON.stringify({ ids })
    });
    this.clearCache();
  }

  // ✅ Mock data generation
  _generateMockUsers(count) {
    const roles = ['student', 'alumni', 'admin'];
    const departments = ['CSE', 'ECE', 'Mechanical', 'Civil', 'HR'];
    const statuses = ['active', 'inactive', 'suspended', 'blocked', 'pending'];
    const names = ['John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Brown', 'Charlie Wilson',
      'Diana Prince', 'Edward Norton', 'Fiona Green', 'George Harris', 'Hannah Lee'];

    return Array.from({ length: count }, (_, i) => {
      const role = roles[i % roles.length];
      return {
        id: i + 1,
        name: names[i % names.length] + (i > 9 ? ` ${Math.floor(i / 10)}` : ''),
        email: `${role}${i + 1}@example.com`,
        phone: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
        role: role,
        department: departments[Math.floor(Math.random() * departments.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        avatar: `U${i + 1}`.substring(0, 2).toUpperCase(),
        joinedDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        lastActive: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        emailVerified: Math.random() > 0.2,
        profileComplete: Math.random() > 0.3,
        company: role === 'student' ? null : `Company ${Math.floor(Math.random() * 10) + 1}`,
        university: 'XYZ University',
        permissions: role === 'admin' ? ['view_all', 'edit_all', 'delete_all'] : ['view_profile'],
        loginCount: Math.floor(Math.random() * 100),
        activityCount: Math.floor(Math.random() * 100)
      };
    });
  }
}

// ✅ 2. CUSTOM HOOK WITH PERFORMANCE OPTIMIZATION
function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    students: 0,
    alumni: 0,
    admins: 0,
    blockedUsers: 0,
    pendingVerification: 0
  });

  const userService = useMemo(() => UserService.getInstance(), []);
  const abortControllerRef = useRef(null);

  const updateStats = useCallback((userList) => {
    setStats({
      totalUsers: userList.length,
      activeUsers: userList.filter(u => u.status === 'active').length,
      students: userList.filter(u => u.role === 'student').length,
      alumni: userList.filter(u => u.role === 'alumni').length,
      admins: userList.filter(u => u.role === 'admin').length,
      blockedUsers: userList.filter(u => u.status === 'blocked').length,
      pendingVerification: userList.filter(u => !u.emailVerified).length
    });
  }, []);

  const fetchUsers = useCallback(async (isSilent = false) => {
    abortControllerRef.current = new AbortController();

    try {
      if (!isSilent) setLoading(true);
      else setRefreshing(true);

      const data = await userService.getUsers();
      setUsers(data);
      updateStats(data);
      setError(null);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to fetch users');
        console.error('Error fetching users:', err);
      }
    } finally {
      if (!isSilent) setLoading(false);
      else setRefreshing(false);
    }
  }, [userService, updateStats]);

  useEffect(() => {
    fetchUsers();
    const interval = setInterval(() => fetchUsers(true), 60000);

    return () => {
      clearInterval(interval);
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchUsers]);

  const updateUser = useCallback(async (id, data) => {
    try {
      const updated = await userService.updateUser(id, data);
      setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updated } : u));
      updateStats(users.map(u => u.id === id ? { ...u, ...data } : u));
      return updated;
    } catch (err) {
      throw err;
    }
  }, [userService, users, updateStats]);

  const deleteUser = useCallback(async (id) => {
    try {
      await userService.deleteUser(id);
      const updated = users.filter(u => u.id !== id);
      setUsers(updated);
      updateStats(updated);
    } catch (err) {
      throw err;
    }
  }, [userService, users, updateStats]);

  const changeRole = useCallback(async (userId, newRole) => {
    try {
      const updated = await userService.changeUserRole(userId, newRole);
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole, ...updated } : u));
      updateStats(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
      return updated;
    } catch (err) {
      throw err;
    }
  }, [userService, users, updateStats]);

  const blockUser = useCallback(async (userId) => {
    try {
      const updated = await userService.blockUser(userId);
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: 'blocked', ...updated } : u));
      const newList = users.map(u => u.id === userId ? { ...u, status: 'blocked' } : u);
      updateStats(newList);
      return updated;
    } catch (err) {
      throw err;
    }
  }, [userService, users, updateStats]);

  const bulkUpdate = useCallback(async (ids, data) => {
    try {
      await userService.bulkUpdate(ids, data);
      const updated = users.map(u => ids.includes(u.id) ? { ...u, ...data } : u);
      setUsers(updated);
      updateStats(updated);
    } catch (err) {
      throw err;
    }
  }, [userService, users, updateStats]);

  const bulkDelete = useCallback(async (ids) => {
    try {
      await userService.bulkDelete(ids);
      const updated = users.filter(u => !ids.includes(u.id));
      setUsers(updated);
      updateStats(updated);
    } catch (err) {
      throw err;
    }
  }, [userService, users, updateStats]);

  return {
    users,
    stats,
    loading,
    refreshing,
    error,
    fetchUsers,
    updateUser,
    deleteUser,
    changeRole,
    blockUser,
    bulkUpdate,
    bulkDelete
  };
}

// ✅ 3. ERROR BOUNDARY
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('User Management Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box p={4} textAlign="center">
          <Alert severity="error" sx={{ mb: 2 }}>
            ❌ {this.state.error?.message || 'Something went wrong'}
          </Alert>
          <Button variant="contained" onClick={() => window.location.reload()}>
            Reload Page
          </Button>
        </Box>
      );
    }
    return this.props.children;
  }
}

// ✅ 4. STAT CARD WITH ANIMATION
const StatCard = ({ title, value, icon: Icon, color, trend, info }) => (
  <Card elevation={2} sx={{
    background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
    borderLeft: `4px solid ${color}`,
    height: '100%',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: 4
    }
  }}>
    <CardContent>
      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Tooltip title={info}>
            <Typography variant="body2" color="text.secondary" gutterBottom sx={{ cursor: 'pointer' }}>
              {title}
            </Typography>
          </Tooltip>
          <Typography variant="h5" fontWeight="bold" sx={{ color }}>{value}</Typography>
          {trend && (
            <Box display="flex" alignItems="center" mt={1}>
              {trend > 0 ? <TrendingUpIcon sx={{ color: '#4caf50', fontSize: 18 }} /> : <TrendingDownIcon sx={{ color: '#f44336', fontSize: 18 }} />}
              <Typography variant="caption" sx={{ color: trend > 0 ? '#4caf50' : '#f44336', ml: 0.5 }}>
                {Math.abs(trend)}%
              </Typography>
            </Box>
          )}
        </Box>
        {Icon && <Icon sx={{ fontSize: 40, color, opacity: 0.2 }} />}
      </Box>
    </CardContent>
  </Card>
);

// ✅ 5. MAIN COMPONENT
const UserManagement = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [filters, setFilters] = useState({
    searchTerm: '',
    roleFilter: 'all',
    statusFilter: 'all',
    departmentFilter: 'all',
    sortBy: 'name'
  });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedUsers, setSelectedUsers] = useState(new Set());

  const {
    users,
    stats,
    loading,
    refreshing,
    error,
    fetchUsers,
    updateUser,
    deleteUser,
    changeRole,
    blockUser,
    bulkUpdate,
    bulkDelete
  } = useUsers();

  // ✅ Dialogs with new features
  const [dialogs, setDialogs] = useState({
    view: { open: false, user: null },
    delete: { open: false, user: null },
    changeRole: { open: false, user: null, newRole: '' },
    bulkAction: { open: false, action: null, selectedIds: [] }
  });

  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const filteredUsers = useMemo(() => {
    let result = users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                           user.email.toLowerCase().includes(filters.searchTerm.toLowerCase());
      const matchesRole = filters.roleFilter === 'all' || user.role === filters.roleFilter;
      const matchesStatus = filters.statusFilter === 'all' || user.status === filters.statusFilter;
      const matchesDept = filters.departmentFilter === 'all' || user.department === filters.departmentFilter;
      return matchesSearch && matchesRole && matchesStatus && matchesDept;
    });

    return result.sort((a, b) => {
      if (filters.sortBy === 'name') return a.name.localeCompare(b.name);
      if (filters.sortBy === 'date') return new Date(a.joinedDate) - new Date(b.joinedDate);
      if (filters.sortBy === 'role') return a.role.localeCompare(b.role);
      return 0;
    });
  }, [users, filters]);

  const paginatedUsers = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredUsers.slice(start, start + rowsPerPage);
  }, [filteredUsers, page, rowsPerPage]);

  const handleFilterChange = useCallback((filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
    setPage(0);
  }, []);

  const handleViewUser = useCallback((user) => {
    setDialogs(prev => ({ ...prev, view: { open: true, user } }));
  }, []);

  const handleChangeRole = useCallback((user) => {
    setDialogs(prev => ({
      ...prev,
      changeRole: { open: true, user, newRole: user.role }
    }));
  }, []);

  const confirmChangeRole = useCallback(async () => {
    try {
      const { user, newRole } = dialogs.changeRole;
      const oldRole = user.role;
      await changeRole(user.id, newRole);
      showSnackbar(`✅ ${user.name} role changed from ${oldRole} to ${newRole}`);
      setDialogs(prev => ({ ...prev, changeRole: { open: false, user: null, newRole: '' } }));
    } catch (err) {
      showSnackbar('❌ Failed to change role', 'error');
    }
  }, [dialogs.changeRole, changeRole, showSnackbar]);

  const handleBlockUser = useCallback(async (user) => {
    try {
      await blockUser(user.id);
      showSnackbar(`🚫 ${user.name} has been blocked`);
    } catch (err) {
      showSnackbar('❌ Failed to block user', 'error');
    }
  }, [blockUser, showSnackbar]);

  const handleDeleteUser = useCallback((user) => {
    setDialogs(prev => ({ ...prev, delete: { open: true, user } }));
  }, []);

  const confirmDelete = useCallback(async () => {
    try {
      await deleteUser(dialogs.delete.user.id);
      showSnackbar(`✅ User "${dialogs.delete.user.name}" deleted`);
      setDialogs(prev => ({ ...prev, delete: { open: false, user: null } }));
    } catch (err) {
      showSnackbar('❌ Failed to delete user', 'error');
    }
  }, [dialogs.delete.user, deleteUser, showSnackbar]);

  const handleBulkAction = useCallback((action) => {
    if (selectedUsers.size === 0) {
      showSnackbar('⚠️ Select users first', 'warning');
      return;
    }
    setDialogs(prev => ({
      ...prev,
      bulkAction: { open: true, action, selectedIds: Array.from(selectedUsers) }
    }));
  }, [selectedUsers, showSnackbar]);

  const confirmBulkAction = useCallback(async () => {
    const { action, selectedIds } = dialogs.bulkAction;
    try {
      if (action === 'delete') {
        await bulkDelete(selectedIds);
        showSnackbar(`✅ ${selectedIds.length} users deleted`);
      } else if (action === 'activate') {
        await bulkUpdate(selectedIds, { status: 'active' });
        showSnackbar(`✅ ${selectedIds.length} users activated`);
      } else if (action === 'block') {
        await bulkUpdate(selectedIds, { status: 'blocked' });
        showSnackbar(`🚫 ${selectedIds.length} users blocked`);
      }
      setSelectedUsers(new Set());
      setDialogs(prev => ({ ...prev, bulkAction: { open: false, action: null, selectedIds: [] } }));
    } catch (err) {
      showSnackbar(`❌ Bulk action failed`, 'error');
    }
  }, [dialogs.bulkAction, bulkUpdate, bulkDelete, showSnackbar]);

  const handleExport = useCallback(() => {
    try {
      const csv = [
        ['ID', 'Name', 'Email', 'Role', 'Department', 'Status', 'Joined'],
        ...filteredUsers.map(u => [u.id, u.name, u.email, u.role, u.department, u.status, u.joinedDate])
      ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `users-${new Date().toISOString().split('T')[0]}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      showSnackbar('✅ Users exported successfully');
    } catch (err) {
      showSnackbar('❌ Export failed', 'error');
    }
  }, [filteredUsers, showSnackbar]);

  const handleToggleSelection = useCallback((userId) => {
    setSelectedUsers(prev => {
      const newSet = new Set(prev);
      newSet.has(userId) ? newSet.delete(userId) : newSet.add(userId);
      return newSet;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    if (selectedUsers.size === paginatedUsers.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(paginatedUsers.map(u => u.id)));
    }
  }, [paginatedUsers, selectedUsers.size]);

  if (error && users.length === 0) {
    return (
      <Box p={4}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
          <Box mt={2}>
            <Button variant="outlined" onClick={() => fetchUsers()}>Retry</Button>
          </Box>
        </Alert>
      </Box>
    );
  }

  if (loading && users.length === 0) {
    return (
      <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="60vh">
        <CircularProgress size={60} />
        <Typography color="text.secondary" sx={{ mt: 3 }}>Loading users...</Typography>
      </Box>
    );
  }

  return (
    <Box p={3}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Box>
          <Typography variant="h5" fontWeight="bold">👥 User Management System</Typography>
          <Typography variant="body2" color="text.secondary">Manage all system users efficiently</Typography>
        </Box>
        <Box display="flex" gap={2} flexWrap="wrap">
          <Button size="small" startIcon={<RefreshIcon />} onClick={() => fetchUsers(true)} disabled={refreshing}>
            Refresh
          </Button>
          <Button size="small" startIcon={<FileDownloadIcon />} onClick={handleExport}>
            Export CSV
          </Button>
        </Box>
      </Box>

      {refreshing && <LinearProgress sx={{ mb: 2 }} />}

      {/* Stats Grid */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard title="Total Users" value={stats.totalUsers} icon={PeopleIcon} color="#3f51b5" trend={12} info="All registered users" />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard title="Active Users" value={stats.activeUsers} icon={CheckCircleIcon} color="#4caf50" trend={8} info="Currently active" />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard title="Students" value={stats.students} icon={SchoolIcon} color="#2196f3" info="Student accounts" />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard title="Alumni" value={stats.alumni} icon={BusinessIcon} color="#ff9800" info="Alumni accounts" />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard title="Blocked Users" value={stats.blockedUsers} icon={BlockIcon} color="#f44336" info="Blocked accounts" />
        </Grid>
      </Grid>

      {/* Filters */}
      <Paper sx={{ p: 2.5, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              size="small"
              placeholder="🔍 Search..."
              value={filters.searchTerm}
              onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Role</InputLabel>
              <Select value={filters.roleFilter} label="Role" onChange={(e) => handleFilterChange('roleFilter', e.target.value)}>
                <MenuItem value="all">All Roles</MenuItem>
                <MenuItem value="student">👨‍🎓 Student</MenuItem>
                <MenuItem value="alumni">💼 Alumni</MenuItem>
                <MenuItem value="admin">🔐 Admin</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Department</InputLabel>
              <Select value={filters.departmentFilter} label="Department" onChange={(e) => handleFilterChange('departmentFilter', e.target.value)}>
                <MenuItem value="all">All Departments</MenuItem>
                <MenuItem value="CSE">CSE</MenuItem>
                <MenuItem value="ECE">ECE</MenuItem>
                <MenuItem value="Mechanical">Mechanical</MenuItem>
                <MenuItem value="Civil">Civil</MenuItem>
                <MenuItem value="HR">HR</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={filters.statusFilter} label="Status" onChange={(e) => handleFilterChange('statusFilter', e.target.value)}>
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
                <MenuItem value="blocked">Blocked</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            {selectedUsers.size > 0 && (
              <Box display="flex" gap={1} flexWrap="wrap">
                <Button size="small" variant="outlined" color="success" onClick={() => handleBulkAction('activate')}>
                  ✓ Activate ({selectedUsers.size})
                </Button>
                <Button size="small" variant="outlined" color="warning" onClick={() => handleBulkAction('block')}>
                  🚫 Block
                </Button>
                <Button size="small" variant="outlined" color="error" onClick={() => handleBulkAction('delete')}>
                  ✕ Delete
                </Button>
              </Box>
            )}
          </Grid>
        </Grid>
      </Paper>

      {/* Table */}
      <Paper>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell padding="checkbox">
                  <input type="checkbox" checked={selectedUsers.size === paginatedUsers.length && paginatedUsers.length > 0} onChange={handleSelectAll} />
                </TableCell>
                <TableCell><strong>👤 User</strong></TableCell>
                <TableCell><strong>✉️ Email</strong></TableCell>
                <TableCell><strong>👔 Role</strong></TableCell>
                <TableCell><strong>🏢 Department</strong></TableCell>
                <TableCell><strong>📊 Status</strong></TableCell>
                <TableCell><strong>📅 Joined</strong></TableCell>
                <TableCell align="center"><strong>⚙️ Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedUsers.length > 0 ? paginatedUsers.map((user) => (
                <TableRow key={user.id} hover sx={{ bgcolor: selectedUsers.has(user.id) ? '#f0f0f0' : 'inherit' }}>
                  <TableCell padding="checkbox">
                    <input type="checkbox" checked={selectedUsers.has(user.id)} onChange={() => handleToggleSelection(user.id)} />
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Avatar sx={{
                        bgcolor: user.role === 'admin' ? '#f44336' : user.role === 'alumni' ? '#ff9800' : '#2196f3',
                        width: 32, height: 32, fontSize: '0.85rem'
                      }}>
                        {user.avatar}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{user.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{user.university}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Chip
                      label={user.role}
                      size="small"
                      color={user.role === 'admin' ? 'error' : user.role === 'alumni' ? 'warning' : 'info'}
                      clickable
                      onClick={() => handleChangeRole(user)}
                      icon={<VpnKeyIcon />}
                    />
                  </TableCell>
                  <TableCell>{user.department}</TableCell>
                  <TableCell>
                    <Chip
                      label={user.status}
                      size="small"
                      color={user.status === 'active' ? 'success' : user.status === 'blocked' ? 'error' : 'default'}
                    />
                  </TableCell>
                  <TableCell>{user.joinedDate}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="View Profile">
                      <IconButton size="small" onClick={() => handleViewUser(user)}><VisibilityIcon fontSize="small" /></IconButton>
                    </Tooltip>
                    <Tooltip title="Change Role">
                      <IconButton size="small" color="primary" onClick={() => handleChangeRole(user)}><VpnKeyIcon fontSize="small" /></IconButton>
                    </Tooltip>
                    <Tooltip title="Block User">
                      <IconButton size="small" color="warning" onClick={() => handleBlockUser(user)}><BlockIcon fontSize="small" /></IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" color="error" onClick={() => handleDeleteUser(user)}><DeleteIcon fontSize="small" /></IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 3 }}>
                    <Typography color="text.secondary">📭 No users found</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={filteredUsers.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value)); setPage(0); }}
        />
      </Paper>

      {/* Dialogs */}
      {/* View Dialog */}
      <Dialog open={dialogs.view.open} onClose={() => setDialogs(prev => ({ ...prev, view: { open: false, user: null } }))} maxWidth="sm" fullWidth>
        <DialogTitle>👤 User Profile</DialogTitle>
        <DialogContent>
          {dialogs.view.user && (
            <Box mt={2} display="flex" flexDirection="column" gap={2}>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{
                  width: 60, height: 60,
                  bgcolor: dialogs.view.user.role === 'admin' ? '#f44336' : dialogs.view.user.role === 'alumni' ? '#ff9800' : '#2196f3',
                  fontSize: '1.5rem'
                }}>
                  {dialogs.view.user.avatar}
                </Avatar>
                <Box>
                  <Typography variant="h6">{dialogs.view.user.name}</Typography>
                  <Chip label={dialogs.view.user.role} size="small" />
                </Box>
              </Box>
              <Divider />
              <Typography>✉️ <strong>Email:</strong> {dialogs.view.user.email}</Typography>
              <Typography>📱 <strong>Phone:</strong> {dialogs.view.user.phone}</Typography>
              <Typography>🏢 <strong>Department:</strong> {dialogs.view.user.department}</Typography>
              <Typography>📊 <strong>Status:</strong> {dialogs.view.user.status}</Typography>
              <Typography>📅 <strong>Joined:</strong> {dialogs.view.user.joinedDate}</Typography>
              <Typography>🎯 <strong>Activity:</strong> {dialogs.view.user.activityCount} actions</Typography>
              <Typography>🔑 <strong>Logins:</strong> {dialogs.view.user.loginCount} times</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogs(prev => ({ ...prev, view: { open: false, user: null } }))}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Change Role Dialog */}
      <Dialog open={dialogs.changeRole.open} onClose={() => setDialogs(prev => ({ ...prev, changeRole: { open: false, user: null, newRole: '' } }))} maxWidth="sm" fullWidth>
        <DialogTitle>🔐 Change User Role</DialogTitle>
        <DialogContent>
          {dialogs.changeRole.user && (
            <Box mt={2} display="flex" flexDirection="column" gap={2}>
              <Typography>Changing role for: <strong>{dialogs.changeRole.user.name}</strong></Typography>
              <FormControl fullWidth>
                <InputLabel>Select New Role</InputLabel>
                <Select
                  value={dialogs.changeRole.newRole}
                  onChange={(e) => setDialogs(prev => ({ ...prev, changeRole: { ...prev.changeRole, newRole: e.target.value } }))}
                  label="Select New Role"
                >
                  <MenuItem value="student">👨‍🎓 Student</MenuItem>
                  <MenuItem value="alumni">💼 Alumni</MenuItem>
                  <MenuItem value="admin">🔐 Admin</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogs(prev => ({ ...prev, changeRole: { open: false, user: null, newRole: '' } }))}>Cancel</Button>
          <Button variant="contained" onClick={confirmChangeRole}>Change Role</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={dialogs.delete.open} onClose={() => setDialogs(prev => ({ ...prev, delete: { open: false, user: null } }))}>
        <DialogTitle>⚠️ Delete User</DialogTitle>
        <DialogContent>
          <Alert severity="error" sx={{ mt: 2 }}>
            Delete <strong>{dialogs.delete.user?.name}</strong>? This cannot be undone.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogs(prev => ({ ...prev, delete: { open: false, user: null } }))}>Cancel</Button>
          <Button variant="contained" color="error" onClick={confirmDelete}>Delete</Button>
        </DialogActions>
      </Dialog>

      {/* Bulk Action Dialog */}
      <Dialog open={dialogs.bulkAction.open} onClose={() => setDialogs(prev => ({ ...prev, bulkAction: { open: false, action: null, selectedIds: [] } }))}>
        <DialogTitle>Confirm Bulk Action</DialogTitle>
        <DialogContent>
          <Alert severity={dialogs.bulkAction.action === 'delete' ? 'error' : 'info'} sx={{ mt: 2 }}>
            {dialogs.bulkAction.action === 'delete' && `🗑️ Delete ${dialogs.bulkAction.selectedIds.length} user(s)? Cannot be undone.`}
            {dialogs.bulkAction.action === 'activate' && `✅ Activate ${dialogs.bulkAction.selectedIds.length} user(s)?`}
            {dialogs.bulkAction.action === 'block' && `🚫 Block ${dialogs.bulkAction.selectedIds.length} user(s)?`}
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogs(prev => ({ ...prev, bulkAction: { open: false, action: null, selectedIds: [] } }))}>Cancel</Button>
          <Button variant="contained" color={dialogs.bulkAction.action === 'delete' ? 'error' : 'primary'} onClick={confirmBulkAction}>
            Confirm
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
}

export default function UserManagementWithErrorBoundary() {
  return (
    <ErrorBoundary>
      <UserManagement />
    </ErrorBoundary>
  );
}
