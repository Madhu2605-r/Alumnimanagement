// src/pages/student/courses/CoursesPage.jsx
import React, { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiBook, 
  FiArrowRight, 
  FiSearch, 
  FiFilter,
  FiUsers,
  FiClock,
  FiUser,
  FiX,
  FiCheck,
  FiAlertCircle
} from 'react-icons/fi';

const CoursesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [registeredCourses, setRegisteredCourses] = useState(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Mock courses data with more details
  const courses = [
    {
      id: 1,
      code: 'CS401',
      name: 'Advanced Web Development',
      department: 'Computer Science',
      instructor: 'Dr. Smith',
      credits: 4,
      schedule: 'Mon, Wed 10:00 AM - 11:30 AM',
      location: 'Room 301, Tech Building',
      capacity: 40,
      enrolled: 32,
      description: 'Learn advanced web development techniques including React, Node.js, and cloud deployment. This course covers modern web architecture, API design, and scalable application development.',
      prerequisites: ['CS201: Basic Programming', 'CS301: Web Fundamentals'],
      objectives: [
        'Master React and component-based architecture',
        'Build scalable backend applications with Node.js',
        'Deploy applications on cloud platforms',
        'Implement security best practices'
      ],
      semester: 'Spring 2024',
      color: 'bg-blue-100 text-blue-800'
    },
    {
      id: 2,
      code: 'CS402',
      name: 'Machine Learning',
      department: 'Computer Science',
      instructor: 'Dr. Johnson',
      credits: 4,
      schedule: 'Tue, Thu 1:00 PM - 2:30 PM',
      location: 'Room 215, Tech Building',
      capacity: 35,
      enrolled: 33,
      description: 'Introduction to machine learning algorithms, data preprocessing, model evaluation, and practical applications using Python and scikit-learn.',
      prerequisites: ['CS301: Data Structures', 'MATH201: Linear Algebra'],
      objectives: [
        'Understand supervised and unsupervised learning',
        'Implement ML algorithms from scratch',
        'Work with real-world datasets',
        'Build predictive models and evaluate performance'
      ],
      semester: 'Spring 2024',
      color: 'bg-green-100 text-green-800'
    },
    {
      id: 3,
      code: 'CS403',
      name: 'Cloud Computing Fundamentals',
      department: 'Computer Science',
      instructor: 'Dr. Williams',
      credits: 3,
      schedule: 'Wed, Fri 2:00 PM - 3:30 PM',
      location: 'Room 410, Tech Building',
      capacity: 45,
      enrolled: 28,
      description: 'Explore cloud computing platforms (AWS, Azure, GCP), virtualization, containerization, and infrastructure as code.',
      prerequisites: ['CS301: Operating Systems'],
      objectives: [
        'Deploy applications on cloud platforms',
        'Understand microservices architecture',
        'Work with Docker and Kubernetes',
        'Implement CI/CD pipelines'
      ],
      semester: 'Spring 2024',
      color: 'bg-purple-100 text-purple-800'
    },
    {
      id: 4,
      code: 'CS404',
      name: 'Cybersecurity Essentials',
      department: 'Computer Science',
      instructor: 'Dr. Brown',
      credits: 3,
      schedule: 'Mon, Wed, Fri 3:00 PM - 3:50 PM',
      location: 'Room 305, Tech Building',
      capacity: 30,
      enrolled: 30,
      description: 'Learn security fundamentals, cryptography, network security, and best practices for securing applications and infrastructure.',
      prerequisites: ['CS201: Basic Programming', 'CS301: Networking Basics'],
      objectives: [
        'Understand security threats and vulnerabilities',
        'Implement encryption and authentication',
        'Secure web applications',
        'Perform security audits and penetration testing'
      ],
      semester: 'Spring 2024',
      color: 'bg-red-100 text-red-800'
    },
    {
      id: 5,
      code: 'CS405',
      name: 'Mobile App Development',
      department: 'Computer Science',
      instructor: 'Dr. Davis',
      credits: 4,
      schedule: 'Tue, Thu 10:00 AM - 11:30 AM',
      location: 'Lab 102, Tech Building',
      capacity: 35,
      enrolled: 20,
      description: 'Develop cross-platform mobile applications using React Native and Flutter. Learn mobile UI/UX design and app deployment.',
      prerequisites: ['CS301: Web Development'],
      objectives: [
        'Build iOS and Android apps',
        'Master React Native framework',
        'Design responsive mobile UIs',
        'Deploy to app stores'
      ],
      semester: 'Spring 2024',
      color: 'bg-orange-100 text-orange-800'
    }
  ];

  const departments = [
    { value: 'all', label: 'All Departments' },
    { value: 'Computer Science', label: 'Computer Science' },
    { value: 'Engineering', label: 'Engineering' },
    { value: 'Business', label: 'Business' }
  ];

  // Filter courses based on search and department
  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = 
        course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDepartment = selectedDepartment === 'all' || course.department === selectedDepartment;
      
      return matchesSearch && matchesDepartment;
    });
  }, [searchQuery, selectedDepartment]);

  // Handle course registration
  const handleRegister = useCallback((courseId) => {
    setIsLoading(true);
    setTimeout(() => {
      setRegisteredCourses(prev => new Set([...prev, courseId]));
      setIsLoading(false);
      alert('Successfully registered for the course!');
      setShowModal(false);
    }, 500);
  }, []);

  // Handle course unregistration
  const handleUnregister = useCallback((courseId) => {
    setIsLoading(true);
    setTimeout(() => {
      setRegisteredCourses(prev => {
        const newSet = new Set(prev);
        newSet.delete(courseId);
        return newSet;
      });
      setIsLoading(false);
      alert('Successfully unregistered from the course!');
    }, 500);
  }, []);

  // Open course details modal
  const openModal = (course) => {
    setSelectedCourse(course);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedCourse(null);
    document.body.style.overflow = 'unset';
  };

  // Get availability percentage
  const getAvailability = (enrolled, capacity) => {
    return ((enrolled / capacity) * 100).toFixed(0);
  };

  // Get availability status
  const getAvailabilityStatus = (enrolled, capacity) => {
    const percentage = getAvailability(enrolled, capacity);
    if (percentage >= 90) return { text: 'Nearly Full', color: 'text-red-600', bg: 'bg-red-50' };
    if (percentage >= 70) return { text: 'Limited Spots', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    return { text: 'Available', color: 'text-green-600', bg: 'bg-green-50' };
  };

  // Course Card Component
  const CourseCard = ({ course }) => {
    const isRegistered = registeredCourses.has(course.id);
    const isFull = course.enrolled >= course.capacity;
    const availability = getAvailability(course.enrolled, course.capacity);
    const availabilityStatus = getAvailabilityStatus(course.enrolled, course.capacity);

    return (
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-blue-300">
        {/* Header with Department Badge */}
        <div className={`px-6 py-4 ${course.color}`}>
          <div className="flex justify-between items-start mb-2">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{course.name}</h2>
              <p className="text-sm font-semibold text-gray-700">{course.code}</p>
            </div>
            {isRegistered && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-500 text-white">
                <FiCheck className="w-3 h-3 mr-1" />
                Registered
              </span>
            )}
          </div>
        </div>

        {/* Course Details */}
        <div className="px-6 py-4">
          {/* Instructor and Credits */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex items-center text-gray-700">
              <FiUser className="w-4 h-4 mr-2 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Instructor</p>
                <p className="text-sm font-semibold">{course.instructor}</p>
              </div>
            </div>
            <div className="flex items-center text-gray-700">
              <FiBook className="w-4 h-4 mr-2 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Credits</p>
                <p className="text-sm font-semibold">{course.credits}</p>
              </div>
            </div>
          </div>

          {/* Schedule and Location */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-gray-700">
              <FiClock className="w-4 h-4 mr-2 text-gray-400" />
              <p className="text-sm">{course.schedule}</p>
            </div>
            <div className="flex items-center text-gray-700">
              <FiAlertCircle className="w-4 h-4 mr-2 text-gray-400" />
              <p className="text-sm">{course.location}</p>
            </div>
          </div>

          {/* Enrollment Status */}
          <div className={`p-3 rounded-lg ${availabilityStatus.bg} mb-4`}>
            <div className="flex justify-between items-center mb-2">
              <span className={`text-xs font-semibold ${availabilityStatus.color}`}>
                {availabilityStatus.text}
              </span>
              <span className="text-xs text-gray-600">
                {course.enrolled}/{course.capacity}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all ${
                  availability >= 90 ? 'bg-red-500' : 
                  availability >= 70 ? 'bg-yellow-500' : 
                  'bg-green-500'
                }`}
                style={{ width: `${availability}%` }}
              />
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{course.description}</p>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button 
              type="button"
              onClick={() => openModal(course)}
              className="flex-1 px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm"
            >
              View Details
            </button>
            {isRegistered ? (
              <button
                type="button"
                onClick={() => handleUnregister(course.id)}
                disabled={isLoading}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm disabled:opacity-50"
              >
                {isLoading ? 'Processing...' : 'Unregister'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleRegister(course.id)}
                disabled={isLoading || isFull}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors font-medium text-sm ${
                  isFull
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                } disabled:opacity-50`}
              >
                {isFull ? 'Full' : isLoading ? 'Processing...' : 'Register'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Course Details Modal
  const CourseDetailsModal = () => {
    if (!selectedCourse) return null;

    const isRegistered = registeredCourses.has(selectedCourse.id);
    const isFull = selectedCourse.enrolled >= selectedCourse.capacity;

    return (
      <div 
        className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4 overflow-y-auto"
        onClick={closeModal}
      >
        <div 
          className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className={`${selectedCourse.color} px-6 py-4 flex justify-between items-start rounded-t-2xl`}>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-1">{selectedCourse.name}</h2>
              <p className="text-sm font-semibold text-gray-700">{selectedCourse.code}</p>
            </div>
            <button
              type="button"
              onClick={closeModal}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <FiX className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="px-6 py-6 overflow-y-auto max-h-[70vh]">
            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Instructor</p>
                <p className="font-semibold text-gray-900">{selectedCourse.instructor}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Credits</p>
                <p className="font-semibold text-gray-900">{selectedCourse.credits}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Schedule</p>
                <p className="font-semibold text-gray-900 text-sm">{selectedCourse.schedule}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Location</p>
                <p className="font-semibold text-gray-900 text-sm">{selectedCourse.location}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Course Description</h3>
              <p className="text-gray-600 leading-relaxed">{selectedCourse.description}</p>
            </div>

            {/* Objectives */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Learning Objectives</h3>
              <ul className="space-y-2">
                {selectedCourse.objectives.map((obj, index) => (
                  <li key={index} className="flex items-start text-gray-700">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    {obj}
                  </li>
                ))}
              </ul>
            </div>

            {/* Prerequisites */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Prerequisites</h3>
              <div className="flex flex-wrap gap-2">
                {selectedCourse.prerequisites.map((prereq, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                  >
                    {prereq}
                  </span>
                ))}
              </div>
            </div>

            {/* Enrollment Status */}
            <div className="p-4 bg-blue-50 rounded-lg mb-6">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center">
                  <FiUsers className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="font-semibold text-gray-900">Enrollment</span>
                </div>
                <span className="text-sm font-semibold text-gray-700">
                  {selectedCourse.enrolled}/{selectedCourse.capacity}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="h-3 rounded-full bg-blue-600 transition-all"
                  style={{ width: `${getAvailability(selectedCourse.enrolled, selectedCourse.capacity)}%` }}
                />
              </div>
              <p className="text-xs text-gray-600 mt-2">
                {selectedCourse.capacity - selectedCourse.enrolled} spots available
              </p>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="border-t border-gray-200 px-6 py-4 flex gap-3 rounded-b-2xl bg-gray-50">
            {isRegistered ? (
              <button
                type="button"
                onClick={() => {
                  handleUnregister(selectedCourse.id);
                  closeModal();
                }}
                disabled={isLoading}
                className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-50"
              >
                {isLoading ? 'Processing...' : 'Unregister from Course'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  handleRegister(selectedCourse.id);
                }}
                disabled={isLoading || isFull}
                className={`flex-1 px-6 py-3 rounded-lg transition-colors font-medium ${
                  isFull
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                } disabled:opacity-50`}
              >
                {isFull ? 'Course Full' : isLoading ? 'Processing...' : 'Register for Course'}
              </button>
            )}
            <button
              type="button"
              onClick={closeModal}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Registration</h1>
            <p className="text-gray-600">Spring 2024 Semester</p>
          </div>
          <Link 
            to="/student" 
            className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            Back to Dashboard <FiArrowRight className="ml-2" />
          </Link>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Search Bar */}
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by course name, code, or instructor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            {/* Department Filter */}
            <div className="relative">
              <FiFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none cursor-pointer transition-all bg-white"
              >
                {departments.map((dept) => (
                  <option key={dept.value} value={dept.value}>
                    {dept.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 text-sm">
            Showing <span className="font-semibold">{filteredCourses.length}</span> courses
            {registeredCourses.size > 0 && ` • You are registered for ${registeredCourses.size} course(s)`}
          </p>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-md">
            <FiBook className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Courses Found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Course Details Modal */}
      {showModal && <CourseDetailsModal />}
    </div>
  );
};

export default CoursesPage;
