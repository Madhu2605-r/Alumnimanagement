// src/pages/admin/Analytics.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Paper, Typography, Grid, FormControl, InputLabel, Select, MenuItem,
  Card, CardContent, Divider, Button, CircularProgress, Alert,
  LinearProgress, useTheme, useMediaQuery, Chip, Stack, IconButton, Tooltip,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow
} from '@mui/material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line,
  AreaChart, Area, ScatterChart, Scatter, RadarChart, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import {
  Download as DownloadIcon,
  Refresh as RefreshIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Info as InfoIcon,
  FileDownload as FileDownloadIcon,
  InsertChart as ChartIcon
} from '@mui/icons-material';

// ✅ Analytics Service
class AnalyticsService {
  static instance;

  constructor() {
    if (AnalyticsService.instance) {
      return AnalyticsService.instance;
    }
    AnalyticsService.instance = this;
  }

  static getInstance() {
    return new AnalyticsService();
  }

  getAnalyticsData(timeRange = 'month') {
    return new Promise((resolve) => {
      setTimeout(() => {
        const timeRanges = {
          week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          month: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
          year: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        };

        const data = timeRanges[timeRange].map((name, i) => ({
          name,
          totalUsers: Math.floor(Math.random() * 5000) + 8000,
          activeUsers: Math.floor(Math.random() * 4000) + 5000,
          newUsers: Math.floor(Math.random() * 2000) + 500,
          retention: Math.floor(Math.random() * 30) + 65,
          engagement: Math.floor(Math.random() * 40) + 50,
          jobsPosted: Math.floor(Math.random() * 100) + 50,
          eventsCreated: Math.floor(Math.random() * 50) + 20,
          connections: Math.floor(Math.random() * 500) + 300,
          postsCreated: Math.floor(Math.random() * 200) + 100
        }));

        resolve(data);
      }, 800);
    });
  }

  getDepartmentData() {
    return Promise.resolve([
      { name: 'CSE', users: 1250, active: 980, alumni: 450, engagement: 85 },
      { name: 'ECE', users: 850, active: 650, alumni: 320, engagement: 72 },
      { name: 'Mechanical', users: 720, active: 540, alumni: 280, engagement: 68 },
      { name: 'Civil', users: 580, active: 420, alumni: 210, engagement: 65 },
      { name: 'IT', users: 920, active: 750, alumni: 380, engagement: 82 }
    ]);
  }

  getRoleEngagement() {
    return Promise.resolve([
      { role: 'Students', engagement: 65, active: 4200, jobs: 180 },
      { role: 'Alumni', engagement: 78, active: 3100, jobs: 250 },
      { role: 'Admin', engagement: 92, active: 45, jobs: 5 },
      { role: 'Mentors', engagement: 85, active: 350, jobs: 120 }
    ]);
  }

  getGrowthMetrics() {
    return Promise.resolve({
      monthlyGrowth: 12.5,
      yearlyGrowth: 45.3,
      engagementChange: -2.1,
      retentionRate: 78.9
    });
  }

  getTopContent() {
    return Promise.resolve([
      { rank: 1, title: 'Senior Developer at Tech Corp', type: 'Job', views: 1250, applications: 45, trending: 'up' },
      { rank: 2, title: 'Career Fair 2025', type: 'Event', views: 980, registrations: 320, trending: 'up' },
      { rank: 3, title: 'React Best Practices', type: 'Post', views: 450, likes: 180, trending: 'stable' },
      { rank: 4, title: 'Mentorship Program Launch', type: 'Event', views: 620, registrations: 150, trending: 'up' },
      { rank: 5, title: 'Data Analyst Wanted', type: 'Job', views: 380, applications: 28, trending: 'down' }
    ]);
  }

  exportAnalytics(data, format = 'csv') {
    const csv = [
      ['Period', 'Total Users', 'Active Users', 'New Users', 'Engagement', 'Retention'],
      ...data.map(d => [d.name, d.totalUsers, d.activeUsers, d.newUsers, d.engagement, d.retention])
    ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `analytics-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
}

// ✅ Metric Card Component
const MetricCard = React.memo(({ title, value, change, trend, icon: Icon, color, subtitle }) => (
  <Card elevation={2} sx={{
    background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
    borderLeft: `4px solid ${color}`,
    height: '100%',
    transition: 'transform 0.3s, box-shadow 0.3s',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: 4
    }
  }}>
    <CardContent>
      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography variant="body2" color="text.secondary" gutterBottom>{title}</Typography>
          <Typography variant="h5" fontWeight="bold" sx={{ color }}>{value}</Typography>
          {subtitle && <Typography variant="caption" color="text.secondary">{subtitle}</Typography>}
          {change && (
            <Box display="flex" alignItems="center" mt={1}>
              {trend === 'up' ? (
                <TrendingUpIcon sx={{ color: '#4caf50', fontSize: 18, mr: 0.5 }} />
              ) : (
                <TrendingDownIcon sx={{ color: '#f44336', fontSize: 18, mr: 0.5 }} />
              )}
              <Typography variant="caption" sx={{ color: trend === 'up' ? '#4caf50' : '#f44336' }}>
                {change}
              </Typography>
            </Box>
          )}
        </Box>
        {Icon && <Icon sx={{ fontSize: 40, color: color, opacity: 0.2 }} />}
      </Box>
    </CardContent>
  </Card>
));

MetricCard.displayName = 'MetricCard';

// ✅ Main Analytics Component
const Analytics = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [timeRange, setTimeRange] = useState('month');
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [analyticsData, setAnalyticsData] = useState([]);
  const [departmentData, setDepartmentData] = useState([]);
  const [roleEngagement, setRoleEngagement] = useState([]);
  const [growthMetrics, setGrowthMetrics] = useState(null);
  const [topContent, setTopContent] = useState([]);

  const analyticsService = useMemo(() => AnalyticsService.getInstance(), []);

  // ✅ Load all analytics data
  useEffect(() => {
    const loadData = async (isSilent = false) => {
      if (!isSilent) setLoading(true);
      else setRefreshing(true);

      try {
        const [analytics, depts, roles, growth, top] = await Promise.all([
          analyticsService.getAnalyticsData(timeRange),
          analyticsService.getDepartmentData(),
          analyticsService.getRoleEngagement(),
          analyticsService.getGrowthMetrics(),
          analyticsService.getTopContent()
        ]);

        setAnalyticsData(analytics);
        setDepartmentData(depts);
        setRoleEngagement(roles);
        setGrowthMetrics(growth);
        setTopContent(top);
      } catch (err) {
        console.error('Error fetching analytics:', err);
      } finally {
        if (!isSilent) setLoading(false);
        else setRefreshing(false);
      }
    };

    loadData();
    const interval = setInterval(() => loadData(true), 30000);
    return () => clearInterval(interval);
  }, [timeRange, analyticsService]);

  // ✅ Derived data
  const totals = useMemo(() => {
    if (!analyticsData.length) return {};
    return {
      users: analyticsData.reduce((sum, d) => sum + d.totalUsers, 0),
      active: analyticsData.reduce((sum, d) => sum + d.activeUsers, 0),
      new: analyticsData.reduce((sum, d) => sum + d.newUsers, 0),
      engagement: (analyticsData.reduce((sum, d) => sum + d.engagement, 0) / analyticsData.length).toFixed(1),
      retention: (analyticsData.reduce((sum, d) => sum + d.retention, 0) / analyticsData.length).toFixed(1),
      jobs: analyticsData.reduce((sum, d) => sum + d.jobsPosted, 0),
      events: analyticsData.reduce((sum, d) => sum + d.eventsCreated, 0),
      posts: analyticsData.reduce((sum, d) => sum + d.postsCreated, 0)
    };
  }, [analyticsData]);

  const COLORS = ['#3f51b5', '#f50057', '#00bcd4', '#4caf50', '#ff9800'];

  // ✅ Overview Tab
  const renderOverviewTab = () => (
    <Box>
      {/* Key Metrics */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Users"
            value={totals.users?.toLocaleString() || '0'}
            change={growthMetrics?.yearlyGrowth ? `+${growthMetrics.yearlyGrowth}%` : ''}
            trend="up"
            color="#3f51b5"
            icon={ChartIcon}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Active Users"
            value={totals.active?.toLocaleString() || '0'}
            change={growthMetrics?.monthlyGrowth ? `+${growthMetrics.monthlyGrowth}%` : ''}
            trend="up"
            color="#f50057"
            icon={ChartIcon}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Engagement Rate"
            value={`${totals.engagement}%` || '0%'}
            change={growthMetrics?.engagementChange ? `${growthMetrics.engagementChange}%` : ''}
            trend={growthMetrics?.engagementChange >= 0 ? 'up' : 'down'}
            color="#4caf50"
            icon={ChartIcon}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Retention Rate"
            value={`${growthMetrics?.retentionRate}%` || '0%'}
            change="+3.2%"
            trend="up"
            color="#ff9800"
            icon={ChartIcon}
          />
        </Grid>
      </Grid>

      {/* User Growth & Distribution */}
      <Grid container spacing={3} mb={4}>
        {/* Area Chart */}
        <Grid item xs={12} md={8}>
          <Card elevation={2}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight="bold">📈 User Growth Trend</Typography>
                <FormControl size="small" variant="outlined" sx={{ minWidth: 120 }}>
                  <InputLabel>Period</InputLabel>
                  <Select
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    label="Period"
                  >
                    <MenuItem value="week">This Week</MenuItem>
                    <MenuItem value="month">This Month</MenuItem>
                    <MenuItem value="year">This Year</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box height={350}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analyticsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3f51b5" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#3f51b5" stopOpacity={0.1} />
                      </linearGradient>
                      <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f50057" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#f50057" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <RechartsTooltip />
                    <Legend />
                    <Area type="monotone" dataKey="totalUsers" name="Total Users" stroke="#3f51b5" fillOpacity={1} fill="url(#colorUsers)" />
                    <Area type="monotone" dataKey="activeUsers" name="Active Users" stroke="#f50057" fillOpacity={0.3} fill="url(#colorActive)" />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Summary Stats */}
        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>📊 Summary</Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Box>
                  <Typography variant="body2" color="text.secondary">New Signups</Typography>
                  <Typography variant="h6" fontWeight="bold">{totals.new?.toLocaleString() || '0'}</Typography>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="body2" color="text.secondary">Jobs Posted</Typography>
                  <Typography variant="h6" fontWeight="bold">{totals.jobs || '0'}</Typography>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="body2" color="text.secondary">Events Created</Typography>
                  <Typography variant="h6" fontWeight="bold">{totals.events || '0'}</Typography>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="body2" color="text.secondary">Posts/Connections</Typography>
                  <Typography variant="h6" fontWeight="bold">{totals.posts || '0'}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Department & Role Analysis */}
      <Grid container spacing={3}>
        {/* Department Bar Chart */}
        <Grid item xs={12} md={6}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>🏢 Department Analysis</Typography>
              <Box height={350}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={departmentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <RechartsTooltip />
                    <Legend />
                    <Bar dataKey="users" name="Total Users" fill="#3f51b5" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="active" name="Active" fill="#f50057" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="alumni" name="Alumni" fill="#4caf50" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Role Radar Chart */}
        <Grid item xs={12} md={6}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={2}>👥 Role Engagement</Typography>
              <Box height={350}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={roleEngagement}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="role" />
                    <PolarRadiusAxis />
                    <Radar name="Engagement %" dataKey="engagement" stroke="#3f51b5" fill="#3f51b5" fillOpacity={0.6} />
                    <RechartsTooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );

  // ✅ Content Performance Tab
  const renderContentTab = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card elevation={2}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" mb={2}>🔥 Top Performing Content</Typography>
            <TableContainer>
              <Table>
                <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                  <TableRow>
                    <TableCell><strong>Rank</strong></TableCell>
                    <TableCell><strong>Title</strong></TableCell>
                    <TableCell><strong>Type</strong></TableCell>
                    <TableCell><strong>Views/Actions</strong></TableCell>
                    <TableCell><strong>Trend</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topContent.map((item) => (
                    <TableRow key={item.rank} hover>
                      <TableCell>#{item.rank}</TableCell>
                      <TableCell sx={{ maxWidth: 300 }}>{item.title}</TableCell>
                      <TableCell>
                        <Chip 
                          label={item.type} 
                          size="small"
                          color={item.type === 'Job' ? 'primary' : item.type === 'Event' ? 'success' : 'default'}
                        />
                      </TableCell>
                      <TableCell>
                        {item.applications 
                          ? `${item.applications} applications`
                          : item.registrations
                          ? `${item.registrations} registrations`
                          : `${item.likes} likes`
                        }
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={item.trending === 'up' ? '📈 Up' : item.trending === 'down' ? '📉 Down' : '➡️ Stable'}
                          size="small"
                          color={item.trending === 'up' ? 'success' : item.trending === 'down' ? 'error' : 'default'}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Grid>

      {/* Content Distribution */}
      <Grid item xs={12} md={6}>
        <Card elevation={2}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" mb={2}>📋 Content by Type</Typography>
            <Box height={350}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Jobs', value: totals.jobs || 0 },
                      { name: 'Events', value: totals.events || 0 },
                      { name: 'Posts', value: totals.posts || 0 }
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {COLORS.map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Engagement Line Chart */}
      <Grid item xs={12} md={6}>
        <Card elevation={2}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" mb={2}>📊 Engagement Trends</Typography>
            <Box height={350}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analyticsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip />
                  <Legend />
                  <Line type="monotone" dataKey="engagement" name="Engagement" stroke="#3f51b5" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="retention" name="Retention" stroke="#f50057" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  // ✅ Department Analysis Tab
  const renderDepartmentTab = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card elevation={2}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" mb={2}>📊 Detailed Department Statistics</Typography>
            <TableContainer>
              <Table>
                <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                  <TableRow>
                    <TableCell><strong>Department</strong></TableCell>
                    <TableCell align="right"><strong>Total Users</strong></TableCell>
                    <TableCell align="right"><strong>Active</strong></TableCell>
                    <TableCell align="right"><strong>Alumni</strong></TableCell>
                    <TableCell align="right"><strong>Engagement %</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {departmentData.map((dept) => (
                    <TableRow key={dept.name} hover>
                      <TableCell fontWeight="bold">{dept.name}</TableCell>
                      <TableCell align="right">{dept.users}</TableCell>
                      <TableCell align="right">{dept.active}</TableCell>
                      <TableCell align="right">{dept.alumni}</TableCell>
                      <TableCell align="right">
                        <Chip 
                          label={`${dept.engagement}%`}
                          color={dept.engagement >= 80 ? 'success' : dept.engagement >= 70 ? 'warning' : 'error'}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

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
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4} flexWrap="wrap" gap={2}>
        <Box>
          <Typography variant="h4" fontWeight="bold">📊 Analytics Dashboard</Typography>
          <Typography variant="body2" color="text.secondary">Real-time performance metrics & insights</Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Tooltip title="Refresh Data">
            <IconButton onClick={() => window.location.reload()} disabled={refreshing}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
          <Button 
            variant="outlined" 
            size="small" 
            startIcon={<FileDownloadIcon />}
            onClick={() => analyticsService.exportAnalytics(analyticsData)}
          >
            Export
          </Button>
        </Stack>
      </Box>

      {refreshing && <LinearProgress sx={{ mb: 2 }} />}

      {/* Tab Navigation */}
      <Box display="flex" gap={1} mb={4} flexWrap="wrap">
        {[
          { id: 'overview', label: '📈 Overview', icon: '📊' },
          { id: 'content', label: '📋 Content', icon: '📝' },
          { id: 'department', label: '🏢 Department', icon: '🏢' }
        ].map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? 'contained' : 'outlined'}
            onClick={() => setActiveTab(tab.id)}
            sx={{
              fontWeight: activeTab === tab.id ? 700 : 400,
              transition: 'all 0.3s'
            }}
          >
            {tab.label}
          </Button>
        ))}
      </Box>

      {/* Content Rendering */}
      {activeTab === 'overview' && renderOverviewTab()}
      {activeTab === 'content' && renderContentTab()}
      {activeTab === 'department' && renderDepartmentTab()}
    </Box>
  );
};

export default Analytics;
