// src/pages/student/jobs/JobsPage.jsx
import React, { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiBriefcase, 
  FiSearch, 
  FiMapPin, 
  FiDollarSign, 
  FiArrowRight,
  FiBookmark,
  FiCalendar,
  FiTrendingUp,
  FiFilter,
  FiX,
  FiCheck,
  FiUploadCloud,
  FiFile,
  FiAlertCircle,
  FiRotateCcw,
  FiUsers,
  FiStar,
  FiLoader
} from 'react-icons/fi';

const JobsPage = () => {
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    jobType: '',
    experience: '',
    salaryMin: 0,
    salaryMax: 300000,
    skills: []
  });
  const [savedJobs, setSavedJobs] = useState(new Set());
  const [appliedJobs, setAppliedJobs] = useState(new Set());
  const [selectedJob, setSelectedJob] = useState(null);
  const [showJobModal, setShowJobModal] = useState(false);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [applicationError, setApplicationError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [applicationForm, setApplicationForm] = useState({
    coverLetter: '',
    experience: '',
    resume: null,
    linkedinProfile: ''
  });

  const [tempFilters, setTempFilters] = useState({ ...filters });

  // Company colors for avatar backgrounds
  const companyColors = {
    'Flipkart': 'bg-blue-600',
    'TCS': 'bg-cyan-600',
    'Amazon': 'bg-orange-600',
    'HireQuotient': 'bg-purple-600',
    'Swiggy': 'bg-red-600',
    'Microsoft': 'bg-green-600',
    'Google India': 'bg-yellow-600',
    'PhonePe': 'bg-indigo-600',
    'Unacademy': 'bg-pink-600',
    'Myntra': 'bg-rose-600',
    'PayPal': 'bg-blue-700',
    'Netflix India': 'bg-red-700',
    'Uber': 'bg-black',
    'Adobe': 'bg-red-800',
    'Infosys': 'bg-blue-800'
  };

  // ========== ALL 15 JOBS DATA ==========
  const jobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'Flipkart',
      location: 'Bangalore, India',
      type: 'Full-time',
      salaryMin: 1500000,
      salaryMax: 2500000,
      salaryDisplay: '₹15-25 LPA',
      posted: '1 day ago',
      postedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      description: 'Join Flipkart as a Senior React Developer and work on cutting-edge e-commerce applications.',
      fullDescription: 'Flipkart is India\'s leading e-commerce platform. We are looking for an experienced Senior React Developer to join our team. You will work on building scalable, high-performance web applications that serve millions of users daily.',
      requirements: ['5+ years of React', 'TypeScript knowledge', 'Redux/Context API', 'REST API integration', 'Git proficiency'],
      responsibilities: ['Design React components', 'Optimize performance', 'Mentor junior developers', 'Code reviews', 'Collaborate with teams'],
      benefits: ['Competitive salary', 'Health insurance', 'Flexible hours', 'Remote options', '40 days leave'],
      skills: ['React', 'JavaScript', 'TypeScript', 'Redux', 'REST API'],
      experience: 'Senior (5+ years)',
      industry: 'E-commerce',
      featured: true,
      applicants: 245,
      views: 1200
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'TCS',
      location: 'Pune, India',
      type: 'Full-time',
      salaryMin: 800000,
      salaryMax: 1500000,
      salaryDisplay: '₹8-15 LPA',
      posted: '2 days ago',
      postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      description: 'Tata Consultancy Services (TCS) is hiring Full Stack Developers for our Pune office.',
      fullDescription: 'TCS, a global leader in IT services, is seeking talented Full Stack Developers. You will work on diverse projects for Fortune 500 clients, developing web applications using modern technologies.',
      requirements: ['3-6 years experience', 'React/Angular', 'Node.js', 'SQL databases', 'REST API design'],
      responsibilities: ['Full-stack development', 'Write clean code', 'Agile sprints', 'Test applications', 'Team collaboration'],
      benefits: ['Competitive salary', 'Family insurance', 'Provident Fund', 'Paid leave', 'Wellness programs'],
      skills: ['React', 'Node.js', 'MongoDB', 'Express', 'SQL'],
      experience: 'Mid-level (3-6 years)',
      industry: 'IT Services',
      featured: false,
      applicants: 512,
      views: 2100
    },
    {
      id: 3,
      title: 'Frontend Developer Intern',
      company: 'Amazon',
      location: 'Remote',
      type: 'Internship',
      salaryMin: 50000,
      salaryMax: 100000,
      salaryDisplay: '₹50K - ₹1L/month',
      posted: '3 days ago',
      postedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      description: 'Amazon is hiring Frontend Developer Interns for a 6-month paid internship program.',
      fullDescription: 'Join Amazon\'s internship program and work on real projects with experienced mentors. You will develop web applications, learn industry best practices, and build your professional network.',
      requirements: ['B.Tech/Bachelor\'s degree', 'HTML, CSS, JavaScript', 'React basics', 'Quick learner', 'Good communication'],
      responsibilities: ['Develop UI components', 'Fix bugs', 'Optimize code', 'Unit tests', 'Sprint reviews'],
      benefits: ['₹50K-₹1L/month', 'Mentorship', 'Free meals', 'Work from home', 'Pre-placement offer'],
      skills: ['HTML', 'CSS', 'JavaScript', 'React'],
      experience: 'Entry-level (0-2 years)',
      industry: 'Technology',
      featured: true,
      applicants: 1200,
      views: 3500
    },
    {
      id: 4,
      title: 'MERN Stack Developer',
      company: 'HireQuotient',
      location: 'Bangalore, India',
      type: 'Full-time',
      salaryMin: 1200000,
      salaryMax: 1800000,
      salaryDisplay: '₹12-18 LPA',
      posted: '4 days ago',
      postedDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      description: 'HireQuotient is a HR Tech company looking for experienced MERN Stack Developers.',
      fullDescription: 'HireQuotient helps companies hire better through AI-powered recruitment. We\'re seeking MERN Stack developers to build scalable solutions for recruitment challenges.',
      requirements: ['3-5 years MERN', 'MongoDB expertise', 'React proficiency', 'Express.js', 'Node.js', 'RESTful API'],
      responsibilities: ['Build full-stack apps', 'Design databases', 'Authentication systems', 'Optimize queries', 'Cloud deployment'],
      benefits: ['Competitive salary', 'Stock options', 'Health insurance', 'Flexible hours', 'Remote-friendly'],
      skills: ['MERN', 'MongoDB', 'React', 'Node.js', 'Express'],
      experience: 'Mid-level (3-6 years)',
      industry: 'HR Tech',
      featured: false,
      applicants: 340,
      views: 1800
    },
    {
      id: 5,
      title: 'UI/UX Designer',
      company: 'Swiggy',
      location: 'Bangalore, India',
      type: 'Full-time',
      salaryMin: 900000,
      salaryMax: 1600000,
      salaryDisplay: '₹9-16 LPA',
      posted: '5 days ago',
      postedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      description: 'Swiggy is looking for talented UI/UX Designers to enhance our food delivery platform.',
      fullDescription: 'Swiggy, India\'s leading food delivery platform, seeks UI/UX designers to improve user experience for millions of users. Work on mobile and web applications.',
      requirements: ['3-5 years experience', 'Figma/Adobe XD', 'Mobile app design', 'Design systems', 'User research'],
      responsibilities: ['Design interfaces', 'User research', 'Create prototypes', 'Develop systems', 'Developer collaboration'],
      benefits: ['Competitive salary', 'Flexible hours', 'Work hybrid', 'Health insurance', 'Annual bonus'],
      skills: ['Figma', 'UI Design', 'UX Design', 'Prototyping', 'Design Systems'],
      experience: 'Mid-level (3-6 years)',
      industry: 'Food Tech',
      featured: false,
      applicants: 178,
      views: 890
    },
    {
      id: 6,
      title: 'DevOps Engineer',
      company: 'Microsoft',
      location: 'Noida, India',
      type: 'Full-time',
      salaryMin: 1800000,
      salaryMax: 2800000,
      salaryDisplay: '₹18-28 LPA',
      posted: '6 days ago',
      postedDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      description: 'Microsoft is hiring DevOps Engineers for Azure Cloud infrastructure projects.',
      fullDescription: 'Join Microsoft\'s DevOps team and work on Azure cloud infrastructure. Build and maintain CI/CD pipelines for enterprise applications serving millions of users worldwide.',
      requirements: ['5+ years DevOps', 'AWS/Azure', 'Docker/Kubernetes', 'CI/CD pipelines', 'Linux admin'],
      responsibilities: ['Manage infrastructure', 'Build CI/CD', 'Monitor performance', 'Security practices', 'Automate deployment'],
      benefits: ['Excellent salary', 'International assignments', 'Wellness programs', 'Certifications', 'Stock options'],
      skills: ['Kubernetes', 'Docker', 'Azure', 'CI/CD', 'Linux'],
      experience: 'Senior (5+ years)',
      industry: 'Cloud Technology',
      featured: true,
      applicants: 289,
      views: 1450
    },
    {
      id: 7,
      title: 'Machine Learning Engineer',
      company: 'Google India',
      location: 'Bangalore, India',
      type: 'Full-time',
      salaryMin: 2000000,
      salaryMax: 4000000,
      salaryDisplay: '₹20-40 LPA',
      posted: '1 week ago',
      postedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      description: 'Google is seeking ML Engineers to work on AI/ML projects serving billions of users.',
      fullDescription: 'Work on cutting-edge machine learning projects at Google. Develop algorithms that power Google\'s products and services globally.',
      requirements: ['5+ years ML', 'Python expertise', 'TensorFlow/PyTorch', 'Data analysis', 'Deep learning'],
      responsibilities: ['Develop ML models', 'Conduct research', 'Optimize algorithms', 'Deploy ML systems', 'Mentor engineers'],
      benefits: ['Premium salary', 'Stock options', 'Unlimited PTO', 'Top insurance', 'Free meals'],
      skills: ['Python', 'TensorFlow', 'Machine Learning', 'Deep Learning', 'Data Science'],
      experience: 'Senior (5+ years)',
      industry: 'AI/ML',
      featured: true,
      applicants: 425,
      views: 2800
    },
    {
      id: 8,
      title: 'QA Automation Engineer',
      company: 'PhonePe',
      location: 'Bangalore, India',
      type: 'Full-time',
      salaryMin: 1000000,
      salaryMax: 1800000,
      salaryDisplay: '₹10-18 LPA',
      posted: '1 week ago',
      postedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      description: 'PhonePe is looking for QA Automation Engineers for payment and fintech applications.',
      fullDescription: 'PhonePe, India\'s leading digital payments platform, seeks QA engineers to ensure quality of our applications used by millions daily.',
      requirements: ['3-5 years QA', 'Selenium/Appium', 'JavaScript/Python', 'API testing', 'Test case design'],
      responsibilities: ['Write tests', 'Test APIs', 'Report bugs', 'Improve coverage', 'Developer collaboration'],
      benefits: ['Competitive salary', 'Performance bonus', 'Health insurance', 'Flexible policy', 'Stock options'],
      skills: ['Selenium', 'QA', 'Automation', 'Python', 'JavaScript'],
      experience: 'Mid-level (3-6 years)',
      industry: 'FinTech',
      featured: false,
      applicants: 267,
      views: 1320
    },
    {
      id: 9,
      title: 'Backend Engineer - Python',
      company: 'Unacademy',
      location: 'Bangalore, India',
      type: 'Full-time',
      salaryMin: 1300000,
      salaryMax: 2000000,
      salaryDisplay: '₹13-20 LPA',
      posted: '2 days ago',
      postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      description: 'Unacademy is hiring Backend Engineers to build scalable learning platforms.',
      fullDescription: 'Unacademy, India\'s largest learning platform, seeks Backend Engineers to build APIs and services supporting millions of learners.',
      requirements: ['3-5 years Python', 'Django/FastAPI', 'PostgreSQL', 'Redis', 'Microservices'],
      responsibilities: ['Build APIs', 'Database design', 'Performance optimization', 'System design', 'Infrastructure'],
      benefits: ['Competitive salary', 'Flexible hours', 'Remote options', 'Learning budget', 'Health insurance'],
      skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'REST API'],
      experience: 'Mid-level (3-6 years)',
      industry: 'EdTech',
      featured: false,
      applicants: 198,
      views: 950
    },
    {
      id: 10,
      title: 'Data Analyst',
      company: 'Myntra',
      location: 'Bangalore, India',
      type: 'Full-time',
      salaryMin: 900000,
      salaryMax: 1400000,
      salaryDisplay: '₹9-14 LPA',
      posted: '3 days ago',
      postedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      description: 'Myntra is looking for Data Analysts to drive business insights and decisions.',
      fullDescription: 'Myntra, India\'s fashion e-commerce leader, seeks Data Analysts to analyze customer behavior and optimize operations.',
      requirements: ['2-4 years experience', 'SQL expertise', 'Python/R', 'Tableau/PowerBI', 'Statistical analysis'],
      responsibilities: ['Analyze data', 'Create dashboards', 'Business insights', 'Report generation', 'Data visualization'],
      benefits: ['Competitive salary', 'Bonus structure', 'Health insurance', 'Flexible hours', 'Professional development'],
      skills: ['SQL', 'Python', 'Tableau', 'Data Analysis', 'Business Intelligence'],
      experience: 'Mid-level (2-4 years)',
      industry: 'E-commerce',
      featured: false,
      applicants: 156,
      views: 780
    },
    {
      id: 11,
      title: 'iOS Developer',
      company: 'PayPal',
      location: 'Bangalore, India',
      type: 'Full-time',
      salaryMin: 1600000,
      salaryMax: 2400000,
      salaryDisplay: '₹16-24 LPA',
      posted: '4 days ago',
      postedDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      description: 'PayPal is hiring iOS Developers for their payment and financial services app.',
      fullDescription: 'Join PayPal\'s mobile team and develop iOS applications used by millions of users worldwide for secure payments.',
      requirements: ['4+ years iOS', 'Swift expertise', 'Objective-C', 'MVVM/MVC', 'Core Data'],
      responsibilities: ['Build iOS apps', 'UI implementation', 'API integration', 'Performance optimization', 'Testing'],
      benefits: ['Excellent salary', 'Stock options', 'Flexible work', 'Health benefits', 'Learning opportunities'],
      skills: ['Swift', 'iOS', 'Objective-C', 'MVVM', 'Core Data'],
      experience: 'Senior (4+ years)',
      industry: 'FinTech',
      featured: true,
      applicants: 312,
      views: 1620
    },
    {
      id: 12,
      title: 'Android Developer',
      company: 'Netflix India',
      location: 'Mumbai, India',
      type: 'Full-time',
      salaryMin: 1500000,
      salaryMax: 2300000,
      salaryDisplay: '₹15-23 LPA',
      posted: '5 days ago',
      postedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      description: 'Netflix is looking for Android Developers to build the next-gen entertainment app.',
      fullDescription: 'Netflix India seeks Android Developers to enhance the streaming experience for millions of Indian users.',
      requirements: ['4+ years Android', 'Kotlin', 'Java', 'RxJava', 'Jetpack'],
      responsibilities: ['Develop Android apps', 'UI/UX implementation', 'Video streaming', 'Performance tuning', 'Debugging'],
      benefits: ['Premium salary', 'Stock grants', 'Flexible schedule', 'Health insurance', 'Home office setup'],
      skills: ['Kotlin', 'Java', 'Android', 'RxJava', 'Jetpack'],
      experience: 'Senior (4+ years)',
      industry: 'Entertainment',
      featured: false,
      applicants: 289,
      views: 1540
    },
    {
      id: 13,
      title: 'Product Manager',
      company: 'Uber',
      location: 'Bangalore, India',
      type: 'Full-time',
      salaryMin: 1800000,
      salaryMax: 2700000,
      salaryDisplay: '₹18-27 LPA',
      posted: '6 days ago',
      postedDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      description: 'Uber is hiring Product Managers to build the future of mobility in India.',
      fullDescription: 'Join Uber\'s product team to lead initiatives that impact millions of users in the Indian market.',
      requirements: ['3-5 years PM', 'Product strategy', 'Analytics', 'User research', 'Cross-functional leadership'],
      responsibilities: ['Define product strategy', 'Roadmap planning', 'User interviews', 'Stakeholder management', 'Data analysis'],
      benefits: ['Competitive salary', 'Stock options', 'Flexible work', 'Learning budget', 'Global exposure'],
      skills: ['Product Strategy', 'Data Analysis', 'Leadership', 'Communication', 'Analytics'],
      experience: 'Mid-level (3-6 years)',
      industry: 'Mobility',
      featured: true,
      applicants: 423,
      views: 2100
    },
    {
      id: 14,
      title: 'Cloud Architect',
      company: 'Adobe',
      location: 'Bangalore, India',
      type: 'Full-time',
      salaryMin: 2000000,
      salaryMax: 3200000,
      salaryDisplay: '₹20-32 LPA',
      posted: '1 week ago',
      postedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      description: 'Adobe is seeking Cloud Architects to design scalable cloud solutions.',
      fullDescription: 'Join Adobe\'s infrastructure team to architect cloud solutions for enterprise customers worldwide.',
      requirements: ['6+ years cloud', 'AWS/Azure/GCP', 'Architecture design', 'Security', 'Compliance'],
      responsibilities: ['Design solutions', 'Architecture review', 'Performance planning', 'Security implementation', 'Team mentoring'],
      benefits: ['Excellent salary', 'Stock options', 'Global mobility', 'Health insurance', 'Professional development'],
      skills: ['AWS', 'Azure', 'Architecture', 'Kubernetes', 'Terraform'],
      experience: 'Senior (6+ years)',
      industry: 'Cloud Technology',
      featured: false,
      applicants: 187,
      views: 1240
    },
    {
      id: 15,
      title: 'Security Engineer',
      company: 'Infosys',
      location: 'Pune, India',
      type: 'Full-time',
      salaryMin: 1100000,
      salaryMax: 1700000,
      salaryDisplay: '₹11-17 LPA',
      posted: '2 days ago',
      postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      description: 'Infosys is hiring Security Engineers to protect client infrastructure.',
      fullDescription: 'Infosys seeks Security Engineers to implement and maintain security protocols for global clients.',
      requirements: ['3-5 years security', 'Penetration testing', 'Network security', 'Cryptography', 'Compliance'],
      responsibilities: ['Security assessments', 'Vulnerability testing', 'Implementation', 'Compliance monitoring', 'Incident response'],
      benefits: ['Competitive salary', 'Health insurance', 'Certifications support', 'Flexible hours', 'Career growth'],
      skills: ['Network Security', 'Penetration Testing', 'Cryptography', 'OWASP', 'Compliance'],
      experience: 'Mid-level (3-6 years)',
      industry: 'Cybersecurity',
      featured: false,
      applicants: 203,
      views: 1100
    }
  ];

  const jobTypes = [
    { value: 'Full-time', label: 'Full-time' },
    { value: 'Part-time', label: 'Part-time' },
    { value: 'Contract', label: 'Contract' },
    { value: 'Internship', label: 'Internship' }
  ];

  const experienceLevels = [
    { value: 'Entry-level', label: 'Entry-level (0-2 years)' },
    { value: 'Mid-level', label: 'Mid-level (3-6 years)' },
    { value: 'Senior', label: 'Senior (5+ years)' }
  ];

  const allSkills = ['React', 'Node.js', 'Python', 'Java', 'JavaScript', 'TypeScript', 'MongoDB', 'SQL', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'Machine Learning', 'DevOps'];

  // ========== FILTER LOGIC ==========
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch = 
          job.title.toLowerCase().includes(searchLower) ||
          job.company.toLowerCase().includes(searchLower) ||
          job.description.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      if (filters.location) {
        const locationLower = filters.location.toLowerCase();
        if (!job.location.toLowerCase().includes(locationLower)) return false;
      }

      if (filters.jobType && job.type !== filters.jobType) return false;

      if (filters.experience) {
        if (!job.experience.toLowerCase().includes(filters.experience.toLowerCase())) return false;
      }

      const jobSalaryMin = job.salaryMin;
      const jobSalaryMax = job.salaryMax;
      if (!((jobSalaryMin <= filters.salaryMax) && (jobSalaryMax >= filters.salaryMin))) return false;

      if (filters.skills.length > 0) {
        const hasSkill = filters.skills.some(skill => job.skills.includes(skill));
        if (!hasSkill) return false;
      }

      return true;
    });
  }, [filters]);

  // ========== TRENDING JOBS ==========
  const trendingJobs = useMemo(() => {
    return [...jobs].sort((a, b) => b.views - a.views).slice(0, 3);
  }, []);

  // ========== HELPER FUNCTIONS ==========
  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return `${Math.floor(days / 30)} months ago`;
  };

  const CompanyAvatar = ({ company }) => {
    const bgColor = companyColors[company] || 'bg-gray-600';
    const initials = company.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
    
    return (
      <div className={`${bgColor} w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg`}>
        {initials}
      </div>
    );
  };

  // ========== FILE UPLOAD HANDLER ==========
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFileError('');

    if (!file) return;

    console.log('File selected:', file.name, file.size, file.type);

    const allowedTypes = [
      'application/pdf', 
      'application/msword', 
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (!allowedTypes.includes(file.type)) {
      console.error('Invalid file type:', file.type);
      setFileError('Only PDF and DOC files are allowed');
      setUploadedFile(null);
      return;
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      console.error('File too large:', file.size);
      setFileError(`File size must be less than 5MB. Your file is ${(file.size / 1024 / 1024).toFixed(2)}MB`);
      setUploadedFile(null);
      return;
    }

    console.log('File validated successfully');
    setUploadedFile(file);
    setApplicationForm({ ...applicationForm, resume: file });
  };

  const handleSaveJob = useCallback((jobId) => {
    setSavedJobs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });
  }, []);

  // ========== APPLY JOB HANDLER ==========
  const handleApplyJob = useCallback(async (e) => {
    e.preventDefault();
    setApplicationError('');
    setSuccessMessage('');
    setIsLoading(true);

    try {
      console.log('Starting application submission...');
      
      if (!applicationForm.resume) {
        console.error('No resume selected');
        setApplicationError('Please upload your resume');
        setIsLoading(false);
        return;
      }

      if (!applicationForm.coverLetter.trim()) {
        console.error('No cover letter');
        setApplicationError('Please write a cover letter');
        setIsLoading(false);
        return;
      }

      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        console.error('No user logged in');
        setApplicationError('Please login to apply for jobs');
        setIsLoading(false);
        return;
      }

      console.log('Creating FormData with file:', applicationForm.resume.name);

      const formData = new FormData();
      formData.append('jobId', selectedJob.id);
      formData.append('userId', user.email);
      formData.append('userName', user.name);
      formData.append('coverLetter', applicationForm.coverLetter);
      formData.append('experience', applicationForm.experience);
      formData.append('linkedinProfile', applicationForm.linkedinProfile);
      formData.append('resume', applicationForm.resume);
      formData.append('jobTitle', selectedJob.title);
      formData.append('company', selectedJob.company);
      formData.append('appliedAt', new Date().toISOString());

      console.log('FormData prepared, attempting to upload...');

      try {
        const response = await fetch('/api/applications/apply', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${user.token || 'mock-token'}`
          },
          body: formData
        });

        console.log('Response received:', response.status);

        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }

        const result = await response.json();
        console.log('Success response:', result);

        setAppliedJobs(prev => new Set([...prev, selectedJob.id]));
        setSuccessMessage('Application submitted successfully! Check your email for confirmation.');
        
        setApplicationForm({
          coverLetter: '',
          experience: '',
          resume: null,
          linkedinProfile: ''
        });
        setUploadedFile(null);

        setTimeout(() => {
          setShowApplicationForm(false);
          setShowJobModal(false);
        }, 2000);

      } catch (fetchError) {
        console.log('Backend not available, using mock submission:', fetchError.message);
        
        await new Promise(resolve => setTimeout(resolve, 1500));

        setAppliedJobs(prev => new Set([...prev, selectedJob.id]));
        setSuccessMessage('Application submitted successfully! Check your email for confirmation.');
        
        setApplicationForm({
          coverLetter: '',
          experience: '',
          resume: null,
          linkedinProfile: ''
        });
        setUploadedFile(null);

        setTimeout(() => {
          setShowApplicationForm(false);
          setShowJobModal(false);
        }, 2000);
      }

    } catch (error) {
      console.error('Application error:', error);
      setApplicationError(error.message || 'Failed to submit application. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedJob, applicationForm]);

  const applyFilters = () => {
    setFilters({ ...tempFilters });
    setShowMoreFilters(false);
  };

  const clearAllFilters = () => {
    const defaultFilters = {
      search: '',
      location: '',
      jobType: '',
      experience: '',
      salaryMin: 0,
      salaryMax: 300000,
      skills: []
    };
    setTempFilters(defaultFilters);
    setFilters(defaultFilters);
    setShowMoreFilters(false);
  };

  const openJobModal = (job) => {
    setSelectedJob(job);
    setShowJobModal(true);
    setShowApplicationForm(false);
    document.body.style.overflow = 'hidden';
  };

  const closeJobModal = () => {
    setShowJobModal(false);
    setSelectedJob(null);
    document.body.style.overflow = 'unset';
  };

  const closeApplicationForm = () => {
    setShowApplicationForm(false);
    setApplicationForm({ coverLetter: '', experience: '', resume: null, linkedinProfile: '' });
    setUploadedFile(null);
    setFileError('');
    setApplicationError('');
  };

  const openMoreFiltersModal = () => {
    setTempFilters({ ...filters });
    setShowMoreFilters(true);
  };

  const closeMoreFiltersModal = () => {
    setShowMoreFilters(false);
  };

  // ========== JOB CARD COMPONENT ==========
  const JobCard = ({ job }) => {
    const isSaved = savedJobs.has(job.id);
    const isApplied = appliedJobs.has(job.id);

    return (
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-blue-300">
        <div className="px-6 py-4">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-3 flex-1">
              <CompanyAvatar company={job.company} />
              <div>
                <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                <p className="text-sm text-gray-600">{job.company}</p>
              </div>
            </div>
            {job.featured && (
              <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold flex items-center">
                <FiStar className="w-3 h-3 mr-1" /> Featured
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="flex items-center text-gray-700">
              <FiMapPin className="w-4 h-4 mr-2 text-gray-400" />
              <span className="text-sm">{job.location}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <FiBriefcase className="w-4 h-4 mr-2 text-gray-400" />
              <span className="text-sm">{job.type}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <FiDollarSign className="w-4 h-4 mr-2 text-green-500" />
              <span className="text-sm font-semibold text-green-600">{job.salaryDisplay}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <FiTrendingUp className="w-4 h-4 mr-2 text-gray-400" />
              <span className="text-sm">{job.experience}</span>
            </div>
          </div>

          <p className="text-gray-600 mb-3 line-clamp-2 text-sm">{job.description}</p>

          <div className="flex flex-wrap gap-2 mb-3">
            {job.skills.slice(0, 3).map((skill, idx) => (
              <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                {skill}
              </span>
            ))}
            {job.skills.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                +{job.skills.length - 3}
              </span>
            )}
          </div>

          <div className="flex justify-between items-center pt-3 border-t border-gray-200">
            <div className="flex gap-4 text-xs text-gray-500">
              <span className="flex items-center">
                <FiCalendar className="w-3 h-3 mr-1" /> {formatTimeAgo(job.postedDate)}
              </span>
              <span className="flex items-center">
                <FiUsers className="w-3 h-3 mr-1" /> {job.applicants} applied
              </span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleSaveJob(job.id)}
                className={`p-2 rounded-lg transition-colors ${
                  isSaved 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <FiBookmark className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => openJobModal(job)}
                className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm"
              >
                View
              </button>
              {!isApplied ? (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedJob(job);
                    setShowApplicationForm(true);
                    setShowJobModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                >
                  Apply
                </button>
              ) : (
                <button
                  disabled
                  className="flex-1 px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium text-sm flex items-center justify-center"
                >
                  <FiCheck className="w-4 h-4 mr-1" /> Applied
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ========== TRENDING JOBS SIDEBAR ==========
  const TrendingJobs = () => {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
          <FiTrendingUp className="w-5 h-5 mr-2 text-blue-600" />
          Trending Jobs
        </h3>
        <div className="space-y-4">
          {trendingJobs.map((job) => (
            <div 
              key={job.id}
              onClick={() => openJobModal(job)}
              className="p-3 border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-start gap-2 mb-2">
                <CompanyAvatar company={job.company} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">{job.title}</p>
                  <p className="text-xs text-gray-600 truncate">{job.company}</p>
                </div>
              </div>
              <p className="text-xs text-green-600 font-semibold">{job.salaryDisplay}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ========== MORE FILTERS MODAL ==========
  const MoreFiltersModal = () => {
    if (!showMoreFilters) return null;

    return (
      <div 
        className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4 overflow-y-auto"
        onClick={closeMoreFiltersModal}
      >
        <div 
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full my-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center rounded-t-2xl">
            <h2 className="text-2xl font-bold text-gray-900">Advanced Filters</h2>
            <button
              type="button"
              onClick={closeMoreFiltersModal}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <FiX className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          <div className="px-6 py-6 space-y-6 overflow-y-auto max-h-[60vh]">
            {/* Salary Range */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-4">
                Salary Range
              </label>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">
                    Minimum: ₹{(tempFilters.salaryMin / 100000).toFixed(0)}L
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="300000"
                    step="100000"
                    value={tempFilters.salaryMin}
                    onChange={(e) => setTempFilters({
                      ...tempFilters,
                      salaryMin: Math.min(Number(e.target.value), tempFilters.salaryMax)
                    })}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">
                    Maximum: ₹{(tempFilters.salaryMax / 100000).toFixed(0)}L
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="300000"
                    step="100000"
                    value={tempFilters.salaryMax}
                    onChange={(e) => setTempFilters({
                      ...tempFilters,
                      salaryMax: Math.max(Number(e.target.value), tempFilters.salaryMin)
                    })}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Skills */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Skills
              </label>
              <div className="flex flex-wrap gap-2">
                {allSkills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => {
                      const newSkills = tempFilters.skills.includes(skill)
                        ? tempFilters.skills.filter(s => s !== skill)
                        : [...tempFilters.skills, skill];
                      setTempFilters({...tempFilters, skills: newSkills});
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      tempFilters.skills.includes(skill)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience Level */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Experience Level
              </label>
              <div className="space-y-2">
                {experienceLevels.map((level) => (
                  <label key={level.value} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="experience"
                      value={level.value}
                      checked={tempFilters.experience === level.value}
                      onChange={(e) => setTempFilters({...tempFilters, experience: e.target.value})}
                      className="w-4 h-4 text-blue-600 cursor-pointer"
                    />
                    <span className="ml-3 text-sm text-gray-700">{level.label}</span>
                  </label>
                ))}
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="experience"
                    value=""
                    checked={tempFilters.experience === ''}
                    onChange={(e) => setTempFilters({...tempFilters, experience: e.target.value})}
                    className="w-4 h-4 text-blue-600 cursor-pointer"
                  />
                  <span className="ml-3 text-sm text-gray-700">Any Level</span>
                </label>
              </div>
            </div>

            {/* Job Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Job Type
              </label>
              <div className="space-y-2">
                {jobTypes.map((type) => (
                  <label key={type.value} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="jobType"
                      value={type.value}
                      checked={tempFilters.jobType === type.value}
                      onChange={(e) => setTempFilters({...tempFilters, jobType: e.target.value})}
                      className="w-4 h-4 text-blue-600 cursor-pointer"
                    />
                    <span className="ml-3 text-sm text-gray-700">{type.label}</span>
                  </label>
                ))}
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="jobType"
                    value=""
                    checked={tempFilters.jobType === ''}
                    onChange={(e) => setTempFilters({...tempFilters, jobType: e.target.value})}
                    className="w-4 h-4 text-blue-600 cursor-pointer"
                  />
                  <span className="ml-3 text-sm text-gray-700">All Types</span>
                </label>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 px-6 py-4 flex gap-3 rounded-b-2xl bg-gray-50">
            <button
              type="button"
              onClick={applyFilters}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Apply Filters
            </button>
            <button
              type="button"
              onClick={clearAllFilters}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium flex items-center justify-center"
            >
              <FiRotateCcw className="w-4 h-4 mr-2" />
              Clear
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ========== JOB DETAILS MODAL ==========
  const JobDetailsModal = () => {
    if (!selectedJob || !showJobModal) return null;
    const isApplied = appliedJobs.has(selectedJob.id);
    const isSaved = savedJobs.has(selectedJob.id);

    return (
      <div 
        className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4 overflow-y-auto"
        onClick={closeJobModal}
      >
        <div 
          className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-start rounded-t-2xl">
            <div className="flex items-start gap-3">
              <CompanyAvatar company={selectedJob.company} />
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-1">{selectedJob.title}</h2>
                <p className="text-gray-600 mb-2">{selectedJob.company}</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                    {selectedJob.type}
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                    {selectedJob.salaryDisplay}
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={closeJobModal}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <FiX className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          <div className="px-6 py-6 overflow-y-auto max-h-[70vh]">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Location</p>
                <p className="font-semibold text-gray-900">{selectedJob.location}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Job Type</p>
                <p className="font-semibold text-gray-900">{selectedJob.type}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Experience</p>
                <p className="font-semibold text-gray-900">{selectedJob.experience}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Applicants</p>
                <p className="font-semibold text-gray-900">{selectedJob.applicants}</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">About the Role</h3>
              <p className="text-gray-600 leading-relaxed">{selectedJob.fullDescription}</p>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Requirements</h3>
              <ul className="space-y-2">
                {selectedJob.requirements.map((req, index) => (
                  <li key={index} className="flex items-start text-gray-700">
                    <FiCheck className="w-4 h-4 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Responsibilities</h3>
              <ul className="space-y-2">
                {selectedJob.responsibilities.map((resp, index) => (
                  <li key={index} className="flex items-start text-gray-700">
                    <FiCheck className="w-4 h-4 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    {resp}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Skills Required</h3>
              <div className="flex flex-wrap gap-2">
                {selectedJob.skills.map((skill, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Benefits</h3>
              <div className="grid grid-cols-2 gap-2">
                {selectedJob.benefits.map((benefit, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium flex items-center"
                  >
                    <FiCheck className="w-4 h-4 mr-2" /> {benefit}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 px-6 py-4 flex gap-3 rounded-b-2xl bg-gray-50">
            {!isApplied ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setShowApplicationForm(true);
                    setShowJobModal(false);
                  }}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Apply Now
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveJob(selectedJob.id)}
                  className={`px-6 py-3 rounded-lg transition-colors font-medium ${
                    isSaved
                      ? 'bg-blue-100 text-blue-700'
                      : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <FiBookmark className="w-5 h-5" />
                </button>
              </>
            ) : (
              <div className="flex-1 px-6 py-3 bg-green-100 text-green-700 rounded-lg font-medium flex items-center justify-center">
                <FiCheck className="w-5 h-5 mr-2" /> Already Applied
              </div>
            )}
            <button
              type="button"
              onClick={closeJobModal}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ========== APPLICATION FORM MODAL ==========
  const ApplicationFormModal = () => {
    if (!selectedJob || !showApplicationForm) return null;

    return (
      <div 
        className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4 overflow-y-auto"
        onClick={closeApplicationForm}
      >
        <div 
          className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-start rounded-t-2xl">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">Apply for Position</h2>
              <p className="text-gray-600">{selectedJob.title} at {selectedJob.company}</p>
            </div>
            <button
              type="button"
              onClick={closeApplicationForm}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <FiX className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          <form onSubmit={handleApplyJob} className="px-6 py-6 overflow-y-auto max-h-[70vh] space-y-4">
            {successMessage && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-start">
                <FiCheck className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-green-700 text-sm font-semibold">Success!</p>
                  <p className="text-green-700 text-sm">{successMessage}</p>
                </div>
              </div>
            )}

            {(fileError || applicationError) && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
                <FiAlertCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-red-700 text-sm font-semibold">Error</p>
                  <p className="text-red-700 text-sm">{fileError || applicationError}</p>
                </div>
              </div>
            )}

            {/* Resume Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Upload Your Resume <span className="text-red-500">*</span>
              </label>
              
              {!uploadedFile ? (
                <label className="relative border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer group">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    required
                  />
                  <div className="flex flex-col items-center">
                    <FiUploadCloud className="w-10 h-10 text-gray-400 mb-2 group-hover:text-blue-400 transition-colors" />
                    <p className="text-sm font-semibold text-gray-900">Drop your resume here</p>
                    <p className="text-xs text-gray-500 mt-1">or click to browse</p>
                    <p className="text-xs text-gray-400 mt-3">
                      Accepted formats: PDF, DOC, DOCX<br/>Max file size: 5MB
                    </p>
                  </div>
                </label>
              ) : (
                <div className="border-2 border-green-300 rounded-lg p-4 bg-green-50">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <FiFile className="w-8 h-8 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{uploadedFile.name}</p>
                        <p className="text-xs text-gray-600 mt-1">
                          {(uploadedFile.size / 1024).toFixed(2)} KB
                        </p>
                        <p className="text-xs text-green-600 font-semibold mt-1">✓ Ready to upload</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setUploadedFile(null);
                        setApplicationForm({ ...applicationForm, resume: null });
                      }}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* LinkedIn Profile */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                LinkedIn Profile <span className="text-gray-400">(Optional)</span>
              </label>
              <input
                type="url"
                placeholder="https://linkedin.com/in/yourprofile"
                value={applicationForm.linkedinProfile}
                onChange={(e) => setApplicationForm({...applicationForm, linkedinProfile: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            {/* Experience */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Years of Relevant Experience
              </label>
              <input
                type="text"
                placeholder="e.g., 3 years of React development"
                value={applicationForm.experience}
                onChange={(e) => setApplicationForm({...applicationForm, experience: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            {/* Cover Letter */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Cover Letter <span className="text-red-500">*</span>
              </label>
              <textarea
                placeholder="Tell us why you're interested in this position and what you can bring to the team..."
                value={applicationForm.coverLetter}
                onChange={(e) => setApplicationForm({...applicationForm, coverLetter: e.target.value})}
                rows="5"
                maxLength="1000"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                required
              />
              <div className="flex justify-between items-center mt-2">
                <p className="text-xs text-gray-500">Share why you're a great fit for this role</p>
                <p className="text-xs text-gray-500">
                  {applicationForm.coverLetter.length}/1000
                </p>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start p-3 bg-gray-50 rounded-lg">
              <input
                type="checkbox"
                id="terms"
                defaultChecked
                className="w-4 h-4 mt-1 cursor-pointer"
                required
              />
              <label htmlFor="terms" className="ml-3 text-sm text-gray-600 cursor-pointer">
                I agree that my information will be submitted to the employer for consideration.
              </label>
            </div>
          </form>

          {/* Footer */}
          <div className="border-t border-gray-200 px-6 py-4 flex gap-3 rounded-b-2xl bg-gray-50">
            <button
              type="submit"
              onClick={handleApplyJob}
              disabled={isLoading || !applicationForm.resume || !applicationForm.coverLetter.trim()}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <FiLoader className="w-4 h-4 animate-spin" />
                  Submitting Application...
                </>
              ) : (
                <>
                  <FiCheck className="w-4 h-4" />
                  Submit Application
                </>
              )}
            </button>
            <button
              type="button"
              onClick={closeApplicationForm}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ========== MAIN RENDER ==========
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header with Applied Count */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Job Board</h1>
            <p className="text-gray-600">Discover jobs from top companies in India</p>
          </div>
          <div className="flex items-center gap-4">
            {appliedJobs.size > 0 && (
              <div className="bg-blue-50 px-4 py-3 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-600">Applied to</p>
                <p className="text-2xl font-bold text-blue-600">{appliedJobs.size} {appliedJobs.size === 1 ? 'job' : 'jobs'}</p>
              </div>
            )}
            <Link 
              to="/student" 
              className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              Back to Dashboard <FiArrowRight className="ml-2" />
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Job title or company"
                value={filters.search}
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="relative">
              <FiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Location"
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <select
              value={filters.jobType}
              onChange={(e) => setFilters({...filters, jobType: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none cursor-pointer transition-all bg-white"
            >
              <option value="">All Job Types</option>
              {jobTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>

            <select
              value={filters.experience}
              onChange={(e) => setFilters({...filters, experience: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none cursor-pointer transition-all bg-white"
            >
              <option value="">All Levels</option>
              {experienceLevels.map((level) => (
                <option key={level.value} value={level.value}>
                  {level.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={openMoreFiltersModal}
              className="w-full px-4 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium flex items-center justify-center"
            >
              <FiFilter className="w-5 h-5 mr-2" />
              More Filters
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <p className="text-gray-600 text-sm">
                Showing <span className="font-semibold">{filteredJobs.length}</span> of <span className="font-semibold">{jobs.length}</span> jobs
                {savedJobs.size > 0 && ` • ${savedJobs.size} saved`}
                {appliedJobs.size > 0 && ` • Applied to ${appliedJobs.size}`}
              </p>
            </div>

            {filteredJobs.length > 0 ? (
              <div className="space-y-6">
                {filteredJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl shadow-md">
                <FiBriefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No Jobs Found</h3>
                <p className="text-gray-500">Try adjusting your search or filters</p>
              </div>
            )}
          </div>

          <div>
            <TrendingJobs />
          </div>
        </div>
      </div>

      {/* Modals */}
      <MoreFiltersModal />
      <JobDetailsModal />
      <ApplicationFormModal />
    </div>
  );
};

export default JobsPage;
