// src/pages/student/events/EventsPage.jsx
import React, { useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiCalendar, 
  FiArrowRight, 
  FiMapPin, 
  FiClock, 
  FiSearch,
  FiFilter,
  FiUsers,
  FiBriefcase,
  FiAward,
  FiTrendingUp,
  FiInfo,
  FiX
} from 'react-icons/fi';

const EventsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [registeredEvents, setRegisteredEvents] = useState(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [showBenefits, setShowBenefits] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Event benefits data
  const eventBenefits = [
    {
      icon: <FiBriefcase className="w-6 h-6" />,
      title: "Career Opportunities",
      description: "Access exclusive job postings, internships, and direct recruitment opportunities",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <FiUsers className="w-6 h-6" />,
      title: "Networking",
      description: "Connect with alumni professionals and build valuable industry relationships",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: <FiAward className="w-6 h-6" />,
      title: "Skill Development",
      description: "Learn from experts through workshops, seminars, and hands-on training sessions",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: <FiTrendingUp className="w-6 h-6" />,
      title: "Industry Insights",
      description: "Stay updated on trends, emerging technologies, and market demands",
      color: "bg-orange-100 text-orange-600"
    }
  ];

  // Mock events data with working image URLs
  const events = [
    {
      id: 1,
      title: 'Alumni Career Fair 2024',
      date: '2024-12-01',
      time: '9:00 AM - 5:00 PM',
      location: 'Convention Center',
      description: 'Connect with 50+ top employers and explore job opportunities across various industries.',
      fullDescription: 'Join us for the largest career fair of the year! This event brings together over 50 top employers from various industries including tech, finance, healthcare, and more. Attendees will have the opportunity to network with recruiters, participate in on-the-spot interviews, and attend career development workshops throughout the day.',
      category: 'career',
      capacity: 500,
      registered: 320,
      benefits: ['Job Opportunities', 'Networking', 'Resume Review'],
      speakers: ['Industry Leaders', 'HR Managers'],
      agenda: [
        { time: '9:00 AM - 10:00 AM', activity: 'Registration & Networking Breakfast' },
        { time: '10:00 AM - 12:00 PM', activity: 'Company Booths & Interviews' },
        { time: '12:00 PM - 1:00 PM', activity: 'Lunch & Panel Discussion' },
        { time: '1:00 PM - 3:00 PM', activity: 'Resume Review Sessions' },
        { time: '3:00 PM - 5:00 PM', activity: 'Final Networking & Closing' }
      ],
      requirements: ['Updated Resume', 'Professional Attire', 'Student ID'],
      image: 'https://placehold.co/600x400/2563eb/white?text=Career+Fair+2024'
    },
    {
      id: 2,
      title: 'Alumni Networking Meet 2024',
      date: '2024-11-15',
      time: '10:00 AM - 2:00 PM',
      location: 'Main Auditorium',
      description: 'Annual alumni gathering with keynote speakers, mentorship sessions, and networking opportunities.',
      fullDescription: 'Our annual alumni networking event brings together current students and successful alumni from various fields. This is your chance to connect with mentors, learn from their experiences, and build lasting professional relationships. The event features keynote speeches, panel discussions, and structured networking sessions.',
      category: 'networking',
      capacity: 200,
      registered: 145,
      benefits: ['Mentorship', 'Professional Connections', 'Career Guidance'],
      speakers: ['Alumni Executives', 'Industry Experts'],
      agenda: [
        { time: '10:00 AM - 10:30 AM', activity: 'Welcome & Registration' },
        { time: '10:30 AM - 11:30 AM', activity: 'Keynote Speech' },
        { time: '11:30 AM - 12:30 PM', activity: 'Networking Sessions' },
        { time: '12:30 PM - 1:30 PM', activity: 'Lunch & Informal Networking' },
        { time: '1:30 PM - 2:00 PM', activity: 'Q&A and Closing Remarks' }
      ],
      requirements: ['Student ID', 'Networking Mindset'],
      image: 'https://placehold.co/600x400/9333ea/white?text=Networking+Meet'
    },
    {
      id: 3,
      title: 'Tech Workshop: AI & ML',
      date: '2024-11-20',
      time: '2:00 PM - 5:00 PM',
      location: 'Computer Lab 3',
      description: 'Hands-on workshop on artificial intelligence and machine learning with industry professionals.',
      fullDescription: 'Dive deep into the world of AI and Machine Learning with this intensive hands-on workshop. Led by industry experts, you will learn fundamental concepts, work on real-world projects, and gain practical skills in Python, TensorFlow, and popular ML frameworks. Perfect for beginners and intermediate learners.',
      category: 'workshop',
      capacity: 50,
      registered: 42,
      benefits: ['Skill Development', 'Hands-on Training', 'Certificate'],
      speakers: ['AI Engineers', 'Data Scientists'],
      agenda: [
        { time: '2:00 PM - 2:30 PM', activity: 'Introduction to AI & ML' },
        { time: '2:30 PM - 3:30 PM', activity: 'Hands-on Coding Session 1' },
        { time: '3:30 PM - 4:00 PM', activity: 'Break & Networking' },
        { time: '4:00 PM - 5:00 PM', activity: 'Advanced Topics & Project Work' }
      ],
      requirements: ['Laptop', 'Basic Python Knowledge', 'Jupyter Notebook Installed'],
      image: 'https://placehold.co/600x400/16a34a/white?text=AI+Workshop'
    },
    {
      id: 4,
      title: 'Startup Founder Panel Discussion',
      date: '2024-11-25',
      time: '4:00 PM - 6:00 PM',
      location: 'Innovation Hub',
      description: 'Learn from successful alumni entrepreneurs about their startup journey and get inspired.',
      fullDescription: 'Hear directly from alumni who have successfully launched and scaled their own startups. This panel discussion covers topics like finding product-market fit, fundraising, building teams, and overcoming challenges. A must-attend for aspiring entrepreneurs and anyone curious about the startup world.',
      category: 'networking',
      capacity: 100,
      registered: 78,
      benefits: ['Inspiration', 'Entrepreneurship Tips', 'Q&A Session'],
      speakers: ['Startup Founders', 'Investors'],
      agenda: [
        { time: '4:00 PM - 4:15 PM', activity: 'Welcome & Introduction' },
        { time: '4:15 PM - 5:00 PM', activity: 'Panel Discussion' },
        { time: '5:00 PM - 5:30 PM', activity: 'Q&A Session' },
        { time: '5:30 PM - 6:00 PM', activity: 'Networking & Refreshments' }
      ],
      requirements: ['Student ID', 'Curiosity about Startups'],
      image: 'https://placehold.co/600x400/ea580c/white?text=Startup+Panel'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Events' },
    { value: 'networking', label: 'Networking' },
    { value: 'career', label: 'Career' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'sports', label: 'Sports' }
  ];

  // Filter events
  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Handle event registration
  const handleRegister = useCallback((eventId) => {
    setIsLoading(true);
    setTimeout(() => {
      setRegisteredEvents(prev => new Set([...prev, eventId]));
      setIsLoading(false);
      alert('Successfully registered! Check your email for confirmation.');
    }, 500);
  }, []);

  const handleUnregister = useCallback((eventId) => {
    setIsLoading(true);
    setTimeout(() => {
      setRegisteredEvents(prev => {
        const newSet = new Set(prev);
        newSet.delete(eventId);
        return newSet;
      });
      setIsLoading(false);
      alert('Successfully unregistered from the event.');
    }, 500);
  }, []);

  // Handle modal open/close - Fixed version
  const openModal = (event) => {
    console.log('Opening modal for event:', event.title); // Debug log
    setSelectedEvent(event);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    console.log('Closing modal'); // Debug log
    setShowModal(false);
    setSelectedEvent(null);
    document.body.style.overflow = 'unset';
  };

  // Close modal on ESC key
  React.useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && showModal) {
        closeModal();
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [showModal]);

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Get availability
  const getAvailability = (registered, capacity) => {
    return ((registered / capacity) * 100).toFixed(0);
  };

  // Get category color
  const getCategoryColor = (category) => {
    const colors = {
      networking: 'bg-purple-100 text-purple-800',
      career: 'bg-green-100 text-green-800',
      workshop: 'bg-blue-100 text-blue-800',
      sports: 'bg-orange-100 text-orange-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  // Event card component - Fixed onClick
  const EventCard = ({ event }) => {
    const isRegistered = registeredEvents.has(event.id);
    const isFull = event.registered >= event.capacity;
    const availability = getAvailability(event.registered, event.capacity);

    const handleDetailsClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('Details button clicked for:', event.title); // Debug log
      openModal(event);
    };

    return (
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        {/* Event Image */}
        <div className="relative h-48 overflow-hidden bg-gray-200">
          <img 
            src={event.image} 
            alt={event.title} 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://placehold.co/600x400/gray/white?text=Event+Image';
            }}
          />
          <div className="absolute top-4 right-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(event.category)}`}>
              {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
            </span>
          </div>
          {isRegistered && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500 text-white">
                Registered ✓
              </span>
            </div>
          )}
        </div>

        {/* Event Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h2>
              <p className="text-sm text-gray-500 flex items-center mb-2">
                <FiMapPin className="w-4 h-4 mr-1" />
                {event.location}
              </p>
            </div>
          </div>

          <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>

          {/* Event Details */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm text-gray-700">
              <FiCalendar className="w-4 h-4 mr-2 text-gray-400" />
              <span className="font-medium">{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center text-sm text-gray-700">
              <FiClock className="w-4 h-4 mr-2 text-gray-400" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center text-sm text-gray-700">
              <FiUsers className="w-4 h-4 mr-2 text-gray-400" />
              <span>{event.registered}/{event.capacity} registered</span>
            </div>
          </div>

          {/* What You'll Gain */}
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-xs font-semibold text-blue-900 mb-2">What You'll Gain:</p>
            <div className="flex flex-wrap gap-2">
              {event.benefits.map((benefit, index) => (
                <span key={index} className="text-xs px-2 py-1 bg-white text-blue-700 rounded-full border border-blue-200">
                  {benefit}
                </span>
              ))}
            </div>
          </div>

          {/* Speakers */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-gray-700 mb-1">Featured Speakers:</p>
            <p className="text-xs text-gray-600">{event.speakers.join(', ')}</p>
          </div>

          {/* Availability Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-600 mb-1">
              <span>Availability</span>
              <span>{100 - availability}% remaining</span>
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

          {/* Action Buttons - Fixed onClick */}
          <div className="flex gap-2">
            {isRegistered ? (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  handleUnregister(event.id);
                }}
                disabled={isLoading}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {isLoading ? 'Processing...' : 'Unregister'}
              </button>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  handleRegister(event.id);
                }}
                disabled={isLoading || isFull}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors font-medium ${
                  isFull
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                } disabled:opacity-50`}
              >
                {isFull ? 'Event Full' : isLoading ? 'Processing...' : 'Register Now'}
              </button>
            )}
            <button 
              type="button"
              onClick={handleDetailsClick}
              className="px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Details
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Events</h1>
            <p className="text-gray-600">Discover opportunities to grow your career and network</p>
          </div>
          <Link 
            to="/student" 
            className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            Back to Dashboard <FiArrowRight className="ml-2" />
          </Link>
        </div>

        {/* Why Attend Events Section */}
        {showBenefits && (
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 mb-8 text-white relative">
            <button
              type="button"
              onClick={() => setShowBenefits(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-200 text-2xl leading-none"
            >
              ✕
            </button>
            <div className="flex items-center mb-4">
              <FiInfo className="w-6 h-6 mr-2" />
              <h2 className="text-2xl font-bold">Why Attend Alumni Events?</h2>
            </div>
            <p className="mb-6 text-blue-100">
              Alumni events provide invaluable opportunities for current students to connect with successful professionals, 
              gain industry insights, and accelerate their career growth.
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {eventBenefits.map((benefit, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="inline-flex p-2 rounded-lg bg-white/20 mb-3">
                    {benefit.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-blue-100">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="relative">
              <FiFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none cursor-pointer transition-all bg-white"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory === 'all' ? 'All Events' : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Events`}
              </h2>
              <span className="text-gray-600">{filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'} found</span>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <FiCalendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Events Found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Event Details Modal */}
      {showModal && selectedEvent && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center rounded-t-2xl z-10">
              <h2 className="text-2xl font-bold text-gray-900">{selectedEvent.title}</h2>
              <button
                type="button"
                onClick={closeModal}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <FiX className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Event Image */}
              <div className="mb-6">
                <img 
                  src={selectedEvent.image} 
                  alt={selectedEvent.title}
                  className="w-full h-64 object-cover rounded-xl"
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/800x400/gray/white?text=Event+Image';
                  }}
                />
              </div>

              {/* Event Info Grid */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="flex items-center text-gray-700">
                    <FiCalendar className="w-5 h-5 mr-3 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-500">Date</p>
                      <p className="font-semibold">{formatDate(selectedEvent.date)}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <FiClock className="w-5 h-5 mr-3 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-500">Time</p>
                      <p className="font-semibold">{selectedEvent.time}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center text-gray-700">
                    <FiMapPin className="w-5 h-5 mr-3 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-semibold">{selectedEvent.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <FiUsers className="w-5 h-5 mr-3 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-500">Capacity</p>
                      <p className="font-semibold">{selectedEvent.registered}/{selectedEvent.capacity} registered</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">About This Event</h3>
                <p className="text-gray-600 leading-relaxed">{selectedEvent.fullDescription}</p>
              </div>

              {/* Benefits */}
              <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                <h3 className="text-lg font-bold text-gray-900 mb-3">What You'll Gain</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedEvent.benefits.map((benefit, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1 bg-white text-blue-700 rounded-full text-sm font-medium border border-blue-200"
                    >
                      ✓ {benefit}
                    </span>
                  ))}
                </div>
              </div>

              {/* Agenda */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Event Agenda</h3>
                <div className="space-y-3">
                  {selectedEvent.agenda.map((item, index) => (
                    <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg">
                      <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold mr-4 whitespace-nowrap">
                        {item.time}
                      </div>
                      <p className="text-gray-700 pt-1">{item.activity}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Speakers */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Featured Speakers</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedEvent.speakers.map((speaker, index) => (
                    <span 
                      key={index} 
                      className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium"
                    >
                      {speaker}
                    </span>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">What to Bring</h3>
                <ul className="space-y-2">
                  {selectedEvent.requirements.map((req, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                {registeredEvents.has(selectedEvent.id) ? (
                  <button
                    type="button"
                    onClick={() => {
                      handleUnregister(selectedEvent.id);
                      closeModal();
                    }}
                    disabled={isLoading}
                    className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 font-medium"
                  >
                    {isLoading ? 'Processing...' : 'Unregister from Event'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      handleRegister(selectedEvent.id);
                      closeModal();
                    }}
                    disabled={isLoading || selectedEvent.registered >= selectedEvent.capacity}
                    className={`flex-1 px-6 py-3 rounded-lg transition-colors font-medium ${
                      selectedEvent.registered >= selectedEvent.capacity
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    } disabled:opacity-50`}
                  >
                    {selectedEvent.registered >= selectedEvent.capacity ? 'Event Full' : isLoading ? 'Processing...' : 'Register for Event'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsPage;
