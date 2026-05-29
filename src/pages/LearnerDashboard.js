import React, { useState, useEffect } from 'react';
import './LearnerDashboard.css';

const LearnerDashboard = () => {
  const [activePage, setActivePage] = useState('discover');
  
  // User data
  const [user, setUser] = useState({
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'JD',
    membership: 'Premium'
  });

  const [mentors, setMentors] = useState([
    // Creative Arts Domain
    {
      id: 1,
      avatar: 'DK',
      name: 'David Kim',
      title: 'Graphic Design Mentor',
      rating: 4.7,
      students: 213,
      description: 'Award-winning designer with 12+ years in branding and digital design.',
      expertise: ['UI/UX Design', 'Painting', 'Drawing'],
      availability: ['Mon: 9:00 AM - 1:00 PM', 'Wed: 9:00 AM - 1:00 PM', 'Fri: 3:00 PM - 7:00 PM'],
      price: 600,
      badge: 'creative',
      connected: false,
      domain: 'Creative Arts'
    },
    {
      id: 2,
      avatar: 'IM',
      name: 'Isabella Martinez',
      title: 'Arts Specialist',
      rating: 4.8,
      students: 167,
      description: 'Grammy-nominated producer specializing in electronic and pop music production.',
      expertise: ['Writing', 'Music', 'Dance'],
      availability: ['Tue: 6:00 PM - 10:00 PM', 'Thu: 6:00 PM - 10:00 PM', 'Sun: 2:00 PM - 6:00 PM'],
      price: 700,
      badge: 'creative',
      connected: false,
      domain: 'Creative Arts'
    },
    
    // Technology Domain
    {
      id: 3,
      avatar: 'SC',
      name: 'Dr. Sarah Chen',
      title: 'AI Research Scientist',
      rating: 4.9,
      students: 234,
      description: 'Making AI accessible to everyone. Former Google AI researcher.',
      expertise: ['Node.js', 'Python', 'Cryptography'],
      availability: ['Mon: 2:00 PM - 6:00 PM', 'Wed: 10:00 AM - 2:00 PM', 'Fri: 1:00 PM - 5:00 PM'],
      price: 800,
      badge: 'tech',
      connected: false,
      domain: 'Technology'
    },
    {
      id: 4,
      avatar: 'MR',
      name: 'Michael Rodriguez',
      title: 'Programming Languages Expert',
      rating: 4.8,
      students: 189,
      description: 'Building scalable web applications for Fortune 500 companies. 8+ years in software development.',
      expertise: ['C', 'C++', 'Python', 'Java'],
      availability: ['Mon: 2:00 PM - 6:00 PM', 'Wed: 2:00 PM - 6:00 PM', 'Fri: 10:00 AM - 2:00 PM'],
      price: 900,
      badge: 'tech',
      connected: false,
      domain: 'Technology'
    },
    
    // Sports & Games Domain
    {
      id: 5,
      avatar: 'ED',
      name: 'Emily Davis',
      title: 'Sports and Games Coach',
      rating: 4.9,
      students: 278,
      description: 'Certified yoga teacher specializing in mindfulness and stress relief.',
      expertise: ['Yoga', 'Chess', 'Rubix'],
      availability: ['Tue: 8:00 AM - 12:00 PM', 'Thu: 8:00 AM - 12:00 PM', 'Sat: 9:00 AM - 1:00 PM'],
      price: 500,
      badge: 'sports',
      connected: false,
      domain: 'Sports & Games'
    },
    {
      id: 6,
      avatar: 'AT',
      name: 'Alex Thompson',
      title: 'Chess Grandmaster',
      rating: 5.0,
      students: 156,
      description: 'National champion with 15+ years teaching experience.',
      expertise: ['Chess Strategy', 'Mastermind', 'Scrabble'],
      availability: ['Tue: 4:00 PM - 8:00 PM', 'Thu: 4:00 PM - 8:00 PM', 'Sat: 10:00 AM - 2:00 PM'],
      price: 600,
      badge: 'sports',
      connected: false,
      domain: 'Sports & Games'
    },
    {
      id: 7,
      avatar: 'JW',
      name: 'James Wilson',
      title: 'Mind Games Expert',
      rating: 4.9,
      students: 198,
      description: 'Helping entrepreneurs secure funding and scale their businesses successfully.',
      expertise: ['Sudoku', 'Memory Matching', 'Rubix'],
      availability: ['Mon: 11:00 AM - 3:00 PM', 'Wed: 11:00 AM - 3:00 PM', 'Fri: 4:00 PM - 8:00 PM'],
      price: 700,
      badge: 'sports',
      connected: false,
      domain: 'Sports & Games'
    },
    
    // Life Skills Domain
    {
      id: 8,
      avatar: 'PS',
      name: 'Priya Sharma',
      title: 'Life Skills Coach',
      rating: 4.9,
      students: 142,
      description: 'Protecting organizations from cyber threats. Former security consultant at IBM.',
      expertise: ['Cooking', 'Public Speaking', 'Problem Solving'],
      availability: ['Tue: 1:00 PM - 5:00 PM', 'Thu: 1:00 PM - 5:00 PM', 'Sat: 11:00 AM - 3:00 PM'],
      price: 750,
      badge: 'life',
      connected: false,
      domain: 'Life Skills'
    },
    {
      id: 9,
      avatar: 'LT',
      name: 'Lisa Thompson',
      title: 'Life Skills Mentor',
      rating: 4.7,
      students: 224,
      description: 'Driving revenue growth through data-driven marketing strategies for tech companies.',
      expertise: ['Communication', 'Meditation', 'Financial Planning'],
      availability: ['Tue: 10:00 AM - 2:00 PM', 'Thu: 10:00 AM - 2:00 PM', 'Sat: 1:00 PM - 5:00 PM'],
      price: 650,
      badge: 'life',
      connected: false,
      domain: 'Life Skills'
    },
    {
      id: 10,
      avatar: 'RC',
      name: 'Ryan Cooper',
      title: 'Career Development Coach',
      rating: 4.8,
      students: 156,
      description: 'Certified Financial Planner helping individuals achieve financial independence.',
      expertise: ['Leadership', 'Time Management', 'Public Speaking'],
      availability: ['Mon: 3:00 PM - 7:00 PM', 'Wed: 3:00 PM - 7:00 PM', 'Sat: 9:00 AM - 1:00 PM'],
      price: 800,
      badge: 'life',
      connected: false,
      domain: 'Life Skills'
    }
  ]);

  const [bookingData, setBookingData] = useState({
    mentor: '',
    people: '1',
    duration: '1',
    date: '',
    time: 'Select a time'
  });

  const [totalCost, setTotalCost] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [showDropdown, setShowDropdown] = useState(false);

  // User Profile Data
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'JD',
    membership: 'Premium',
    joinDate: '2024-01-15',
    skills: ['JavaScript', 'React', 'Node.js', 'Python'],
    learningGoals: ['Become Full Stack Developer', 'Learn AI/ML', 'Master Data Structures'],
    completedSessions: 24,
    hoursLearned: 36,
    achievementBadges: ['Fast Learner', 'Consistent Student', 'Project Master']
  });

  // My Mentors Data
  const [myMentors, setMyMentors] = useState([
    {
      id: 3,
      avatar: 'SC',
      name: 'Dr. Sarah Chen',
      title: 'AI Research Scientist',
      connectedSince: '2024-01-15',
      nextSession: '2024-02-20 at 2:00 PM',
      sessionsCompleted: 5,
      status: 'active'
    },
    {
      id: 5,
      avatar: 'ED',
      name: 'Emily Davis',
      title: 'Sports and Games Coach',
      connectedSince: '2024-01-20',
      nextSession: '2024-02-22 at 9:00 AM',
      sessionsCompleted: 3,
      status: 'active'
    }
  ]);

  // Bookings Data
  const [bookings, setBookings] = useState([
    {
      id: 1,
      mentorId: 3,
      mentorName: 'Dr. Sarah Chen',
      mentorAvatar: 'SC',
      date: '2024-02-20',
      time: '2:00 PM',
      duration: '1 Hour',
      status: 'confirmed',
      price: 800,
      meetingLink: 'https://meet.skillbridge.com/abc123'
    },
    {
      id: 2,
      mentorId: 5,
      mentorName: 'Emily Davis',
      mentorAvatar: 'ED',
      date: '2024-02-22',
      time: '9:00 AM',
      duration: '1.5 Hours',
      status: 'upcoming',
      price: 750,
      meetingLink: ''
    },
    {
      id: 3,
      mentorId: 6,
      mentorName: 'Alex Thompson',
      mentorAvatar: 'AT',
      date: '2024-02-15',
      time: '4:00 PM',
      duration: '1 Hour',
      status: 'completed',
      price: 600,
      meetingLink: ''
    }
  ]);

  // Messages Data
  const [messages, setMessages] = useState([
    {
      id: 1,
      mentorId: 3,
      mentorName: 'Dr. Sarah Chen',
      mentorAvatar: 'SC',
      lastMessage: 'Looking forward to our session tomorrow! I have some exciting AI projects to discuss.',
      timestamp: '2 hours ago',
      unread: true
    },
    {
      id: 2,
      mentorId: 5,
      mentorName: 'Emily Davis',
      mentorAvatar: 'ED',
      lastMessage: 'Great progress on your yoga practice! Remember to practice the breathing exercises daily.',
      timestamp: '1 day ago',
      unread: false
    },
    {
      id: 3,
      mentorId: 6,
      mentorName: 'Alex Thompson',
      mentorAvatar: 'AT',
      lastMessage: 'Your chess strategy has improved significantly. Ready for the tournament next week?',
      timestamp: '3 days ago',
      unread: false
    }
  ]);

  // Learning Progress Data
  const [learningProgress, setLearningProgress] = useState({
    totalHours: 36,
    sessionsCompleted: 24,
    skillsLearned: 8,
    currentStreak: 12,
    weeklyGoal: 5,
    weeklyProgress: 3
  });

  // Certificates Data
  const [certificates, setCertificates] = useState([
    {
      id: 1,
      title: 'Python Fundamentals',
      mentor: 'Dr. Sarah Chen',
      date: '2024-01-20',
      skills: ['Python', 'Data Structures', 'Algorithms'],
      level: 'Beginner'
    },
    {
      id: 2,
      title: 'Web Development Basics',
      mentor: 'Michael Rodriguez',
      date: '2024-01-28',
      skills: ['HTML', 'CSS', 'JavaScript'],
      level: 'Beginner'
    }
  ]);

  // Learning Resources Data
  const [learningResources, setLearningResources] = useState([
    {
      id: 1,
      title: 'React Masterclass',
      type: 'Video Course',
      duration: '8 hours',
      level: 'Intermediate',
      progress: 65,
      mentor: 'David Kim',
      category: 'Technology'
    },
    {
      id: 2,
      title: 'AI for Beginners',
      type: 'Interactive Tutorial',
      duration: '6 hours',
      level: 'Beginner',
      progress: 30,
      mentor: 'Dr. Sarah Chen',
      category: 'Technology'
    }
  ]);

  // Community Events Data
  const [communityEvents, setCommunityEvents] = useState([
    {
      id: 1,
      title: 'Tech Meetup: Future of AI',
      date: '2024-02-25',
      time: '6:00 PM',
      type: 'Virtual Meetup',
      attendees: 45,
      mentor: 'Dr. Sarah Chen'
    }
  ]);

  useEffect(() => {
    setDefaultBookingDate();
  }, []);

  useEffect(() => {
    calculateCost();
  }, [bookingData.mentor, bookingData.duration, bookingData.people]);

  const setDefaultBookingDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setBookingData(prev => ({ ...prev, date: `${yyyy}-${mm}-${dd}` }));
  };

  const calculateCost = () => {
    const mentorRate = getMentorRate(bookingData.mentor);
    const duration = parseFloat(bookingData.duration) || 1;
    const people = parseInt(bookingData.people) || 1;
    
    // Base session fee for 1 person
    const baseSessionFee = mentorRate * duration;
    
    // Apply DISCOUNT based on number of people (bulk discount)
    let discountMultiplier = 1;
    switch (people) {
      case 1:
        discountMultiplier = 1.0; // No discount for 1 person
        break;
      case 2:
        discountMultiplier = 0.8; // 20% discount for 2 people
        break;
      case 3:
        discountMultiplier = 0.7; // 30% discount for 3 people
        break;
      case 4:
        discountMultiplier = 0.6; // 40% discount for 4+ people
        break;
      default:
        discountMultiplier = 0.6; // Same as 4 people for any higher number
    }
    
    const sessionFee = baseSessionFee * discountMultiplier;
    const platformFee = 100; // ₹100 platform fee
    setTotalCost(sessionFee + platformFee);
  };

  const getMentorRate = (mentorName) => {
    const rates = {
      'Dr. Sarah Chen': 800,
      'Emily Davis': 500,
      'Alex Thompson': 600,
      'Michael Rodriguez': 900,
      'Priya Sharma': 750,
      'David Kim': 600,
      'Isabella Martinez': 700,
      'James Wilson': 700,
      'Lisa Thompson': 650,
      'Ryan Cooper': 800
    };
    const name = mentorName.split(' - ')[0];
    return rates[name] || 600;
  };

  const handleConnect = (mentorId) => {
    const mentor = mentors.find(m => m.id === mentorId);
    showNotification(`Connection request sent to ${mentor.name}!`, 'success');
    
    setMentors(prev => prev.map(m => 
      m.id === mentorId ? { ...m, connected: true } : m
    ));

    if (!myMentors.find(m => m.id === mentorId)) {
      const newMentor = {
        id: mentor.id,
        avatar: mentor.avatar,
        name: mentor.name,
        title: mentor.title,
        connectedSince: new Date().toISOString().split('T')[0],
        nextSession: '',
        sessionsCompleted: 0,
        status: 'pending'
      };
      setMyMentors(prev => [...prev, newMentor]);
    }
  };

  const handleViewProfile = (mentorId) => {
    const mentor = mentors.find(m => m.id === mentorId);
    showNotification(`Opening ${mentor.name}'s profile...`, 'info');
  };


  const handleBookingChange = (field, value) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  const handleBookSession = (e) => {
    e.preventDefault();
    if (!bookingData.mentor || !bookingData.date || bookingData.time === 'Select a time') {
      showNotification('Please fill in all required fields.', 'error');
      return;
    }

    const mentorName = bookingData.mentor.split(' - ')[0];
    const mentor = mentors.find(m => m.name === mentorName);
    
    const newBooking = {
      id: bookings.length + 1,
      mentorId: mentor.id,
      mentorName: mentor.name,
      mentorAvatar: mentor.avatar,
      date: bookingData.date,
      time: bookingData.time,
      duration: bookingData.duration + ' Hour' + (bookingData.duration > 1 ? 's' : ''),
      status: 'upcoming',
      price: totalCost - 100,
      meetingLink: ''
    };

    setBookings(prev => [newBooking, ...prev]);
    showNotification('Booking confirmed! You will receive a confirmation email shortly.', 'success');
    
    setBookingData({
      mentor: '',
      people: '1',
      duration: '1',
      date: '',
      time: 'Select a time'
    });
    setDefaultBookingDate();
  };

  const handleCancelBooking = (bookingId) => {
    setBookings(prev => prev.filter(booking => booking.id !== bookingId));
    showNotification('Booking cancelled successfully!', 'info');
  };

  const handleJoinSession = (bookingId) => {
    const booking = bookings.find(b => b.id === bookingId);
    showNotification(`Joining session with ${booking.mentorName}...`, 'success');
  };

  const showNotification = (message, type) => {
    const id = Date.now();
    const notification = { id, message, type };
    setNotifications(prev => [...prev, notification]);
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const getBadgeClass = (badge) => {
    switch (badge) {
      case 'popular': return 'popular-badge';
      case 'wellness': return 'wellness-badge';
      case 'featured': return 'featured-badge';
      case 'tech': return 'tech-badge';
      case 'creative': return 'creative-badge';
      case 'sports': return 'sports-badge';
      case 'life': return 'life-badge';
      default: return '';
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star"></i>);
    }
    
    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt"></i>);
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star"></i>);
    }
    
    return stars;
  };

  const handleBookingsPage = () => {
    setActivePage('bookings');
    setShowDropdown(false);
  };

  const handleProfilePage = () => {
    setActivePage('profile');
    setShowDropdown(false);
  };

  const handleCertificatesPage = () => {
    setActivePage('certificates');
    setShowDropdown(false);
  };

  const handleProgressPage = () => {
    setActivePage('progress');
    setShowDropdown(false);
  };

  const handleResourcesPage = () => {
    setActivePage('resources');
    setShowDropdown(false);
  };

  const handleEventsPage = () => {
    setActivePage('events');
    setShowDropdown(false);
  };

  const filteredMentors = activeFilter === 'all' 
    ? mentors 
    : mentors.filter(mentor => mentor.domain === activeFilter);

  // Render different pages based on activePage state
  const renderPageContent = () => {
    switch (activePage) {
      case 'discover':
        return (
          <>
            <div className="hero-section">
              <h1 className="page-title">Featured Mentors</h1>
              <p className="page-subtitle">Top-rated experts ready to guide you on your learning journey</p>
            </div>

            <section className="filter-section">
              <h2 className="section-title">Browse by Domain</h2>
              <div className="domain-filters">
                <button 
                  className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('all')}
                >
                  All Mentors
                </button>
                <button 
                  className={`filter-btn ${activeFilter === 'Creative Arts' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('Creative Arts')}
                >
                  <i className="fas fa-palette"></i> Creative Arts
                </button>
                <button 
                  className={`filter-btn ${activeFilter === 'Technology' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('Technology')}
                >
                  <i className="fas fa-laptop-code"></i> Technology
                </button>
                <button 
                  className={`filter-btn ${activeFilter === 'Sports & Games' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('Sports & Games')}
                >
                  <i className="fas fa-gamepad"></i> Sports & Games
                </button>
                <button 
                  className={`filter-btn ${activeFilter === 'Life Skills' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('Life Skills')}
                >
                  <i className="fas fa-heart"></i> Life Skills
                </button>
              </div>
            </section>

            <section className="mentors-section">
              <h2 className="section-title">
                {activeFilter === 'all' ? 'Discover More Mentors' : `${activeFilter} Mentors`}
                <span className="mentor-count">({filteredMentors.length} mentors)</span>
              </h2>
              <div className="mentor-grid">
                {filteredMentors.map(mentor => (
                  <div key={mentor.id} className="mentor-card">
                    {mentor.badge && (
                      <div className={`card-badge ${getBadgeClass(mentor.badge)}`}>
                        {mentor.badge.toUpperCase()}
                      </div>
                    )}
                    <div className="card-header">
                      <div className="mentor-avatar">{mentor.avatar}</div>
                      <div className="mentor-info">
                        <h3 className="mentor-name">{mentor.name}</h3>
                        <p className="mentor-title">{mentor.title}</p>
                        <div className="rating">
                          <div className="stars">
                            {renderStars(mentor.rating)}
                          </div>
                          <span className="rating-value">{mentor.rating}</span>
                          <span className="rating-count">• {mentor.students} students</span>
                        </div>
                      </div>
                    </div>
                    <div className="card-body">
                      <p className="mentor-description">{mentor.description}</p>
                      
                      <div className="expertise">
                        <div className="expertise-title">Expertise:</div>
                        <div className="expertise-tags">
                          {mentor.expertise.map((skill, index) => (
                            <span key={index} className="tag">{skill}</span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="availability">
                        <div className="availability-title">Available:</div>
                        <div className="availability-slots">
                          {mentor.availability.map((slot, index) => (
                            <span key={index} className="slot">{slot}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="card-footer">
                      <div className="price">₹{mentor.price}/hr</div>
                      <div className="card-actions">
                       






                       
                        <button 
                          className={`connect-btn ${mentor.connected ? 'connected' : ''}`}
                          onClick={() => handleConnect(mentor.id)}
                          disabled={mentor.connected}
                        >
                          {mentor.connected ? (
                            <>
                              <i className="fas fa-check"></i> Request Sent
                            </>
                          ) : (
                            'Connect'
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="booking-section">
              <h2 className="booking-title">Book Your Session</h2>
              <form className="booking-form" onSubmit={handleBookSession}>
                <div className="form-group">
                  <label className="form-label" htmlFor="mentor">Mentor</label>
                  <select 
                    className="form-control" 
                    id="mentor"
                    value={bookingData.mentor}
                    onChange={(e) => handleBookingChange('mentor', e.target.value)}
                    required
                  >
                    <option value="">Select a mentor</option>
                    {mentors.map(mentor => (
                      <option key={mentor.id} value={`${mentor.name} - ${mentor.title}`}>
                        {mentor.name} - {mentor.title}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="people">Number of People</label>
                  <select 
                    className="form-control" 
                    id="people"
                    value={bookingData.people}
                    onChange={(e) => handleBookingChange('people', e.target.value)}
                  >
                    <option value="1">1 Person (Full Price)</option>
                    <option value="2">2 People (20% Discount)</option>
                    <option value="3">3 People (30% Discount)</option>
                    <option value="4">4+ People (40% Discount)</option>
                  </select>
                  <small className="form-text">
                    Group sessions offer discounted rates per person - the more people, the better the discount!
                  </small>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="duration">Session Duration</label>
                  <select 
                    className="form-control" 
                    id="duration"
                    value={bookingData.duration}
                    onChange={(e) => handleBookingChange('duration', e.target.value)}
                  >
                    <option value="1">1 Hour</option>
                    <option value="1.5">1.5 Hours</option>
                    <option value="2">2 Hours</option>
                    <option value="3">3 Hours</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="date">Preferred Date</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    id="date"
                    value={bookingData.date}
                    onChange={(e) => handleBookingChange('date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="time">Preferred Time</label>
                  <select 
                    className="form-control" 
                    id="time"
                    value={bookingData.time}
                    onChange={(e) => handleBookingChange('time', e.target.value)}
                    required
                  >
                    <option value="Select a time">Select a time</option>
                    <option value="9:00 AM">9:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="1:00 PM">1:00 PM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="3:00 PM">3:00 PM</option>
                    <option value="4:00 PM">4:00 PM</option>
                    <option value="5:00 PM">5:00 PM</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <div className="cost-summary">
                    <div className="cost-line">
                      <span>Session Fee ({bookingData.duration} hour{bookingData.duration > 1 ? 's' : ''})</span>
                      <span>₹{(totalCost - 100).toFixed(0)}</span>
                    </div>
                    <div className="cost-line">
                      <span>Platform Fee</span>
                      <span>₹100</span>
                    </div>
                    <div className="cost-line total-cost">
                      <span>Total Cost</span>
                      <span>₹{totalCost.toFixed(0)}</span>
                    </div>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="book-btn"
                    disabled={!bookingData.mentor || !bookingData.date || bookingData.time === 'Select a time'}
                  >
                    Book Appointment
                  </button>
                </div>
              </form>
            </section>
          </>
        );

      case 'my-mentors':
        return (
          <div className="page-content">
            <div className="hero-section">
              <h1 className="page-title">My Mentors</h1>
              <p className="page-subtitle">Your connected mentors and learning progress</p>
            </div>

            <div className="mentors-grid">
              {myMentors.map(mentor => (
                <div key={mentor.id} className="mentor-connection-card">
                  <div className="mentor-connection-header">
                    <div className="mentor-avatar">{mentor.avatar}</div>
                    <div className="mentor-info">
                      <h3 className="mentor-name">{mentor.name}</h3>
                      <p className="mentor-title">{mentor.title}</p>
                      <div className="connection-status">
                        <span className={`status-badge ${mentor.status}`}>
                          {mentor.status === 'active' ? 'Active' : 'Pending'}
                        </span>
                        <span className="connected-since">Connected since {mentor.connectedSince}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mentor-stats">
                    <div className="stat">
                      <div className="stat-value">{mentor.sessionsCompleted}</div>
                      <div className="stat-label">Sessions Completed</div>
                    </div>
                    <div className="stat">
                      <div className="stat-value">
                        {mentor.nextSession ? 'Scheduled' : 'None'}
                      </div>
                      <div className="stat-label">Next Session</div>
                    </div>
                  </div>

                  {mentor.nextSession && (
                    <div className="next-session">
                      <i className="fas fa-calendar-alt"></i>
                      <span>Next: {mentor.nextSession}</span>
                    </div>
                  )}

                  <div className="mentor-actions">
                    <button className="btn btn-outline">
                      <i className="fas fa-comment"></i> Message
                    </button>
                    <button className="btn btn-primary">
                      <i className="fas fa-video"></i> Book Session
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {myMentors.length === 0 && (
              <div className="empty-state">
                <i className="fas fa-users"></i>
                <h3>No mentors yet</h3>
                <p>Connect with mentors to start your learning journey</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => setActivePage('discover')}
                >
                  Discover Mentors
                </button>
              </div>
            )}
          </div>
        );

      case 'bookings':
        return (
          <div className="page-content">
            <div className="hero-section">
              <h1 className="page-title">My Bookings</h1>
              <p className="page-subtitle">Manage your scheduled sessions and view booking history</p>
            </div>

            <div className="bookings-container">
              {bookings.map(booking => (
                <div key={booking.id} className="booking-card">
                  <div className="booking-header">
                    <div className="mentor-info">
                      <div className="mentor-avatar">{booking.mentorAvatar}</div>
                      <div>
                        <h4 className="mentor-name">{booking.mentorName}</h4>
                        <p className="booking-datetime">
                          {new Date(booking.date).toLocaleDateString()} at {booking.time}
                        </p>
                      </div>
                    </div>
                    <span className={`booking-status ${booking.status}`}>
                      {booking.status}
                    </span>
                  </div>
                  
                  <div className="booking-details">
                    <div className="detail">
                      <span className="label">Duration:</span>
                      <span className="value">{booking.duration}</span>
                    </div>
                    <div className="detail">
                      <span className="label">Price:</span>
                      <span className="value">₹{booking.price}</span>
                    </div>
                    <div className="detail">
                      <span className="label">Booking ID:</span>
                      <span className="value">#{booking.id.toString().padStart(6, '0')}</span>
                    </div>
                  </div>

                  <div className="booking-actions">
                    {booking.status === 'upcoming' && (
                      <>
                        <button 
                          className="btn btn-outline"
                          onClick={() => handleCancelBooking(booking.id)}
                        >
                          Cancel Booking
                        </button>
                        <button className="btn btn-primary" disabled>
                          Join 30 min before
                        </button>
                      </>
                    )}
                    {booking.status === 'confirmed' && (
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleJoinSession(booking.id)}
                      >
                        <i className="fas fa-video"></i> Join Session
                      </button>
                    )}
                    {booking.status === 'completed' && (
                      <button className="btn btn-outline">
                        <i className="fas fa-star"></i> Rate Session
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {bookings.length === 0 && (
              <div className="empty-state">
                <i className="fas fa-calendar-times"></i>
                <h3>No bookings yet</h3>
                <p>Book your first session with a mentor to get started</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => setActivePage('discover')}
                >
                  Book a Session
                </button>
              </div>
            )}
          </div>
        );

      case 'messages':
        return (
          <div className="page-content">
            <div className="hero-section">
              <h1 className="page-title">Messages</h1>
              <p className="page-subtitle">Communicate with your mentors</p>
            </div>

            <div className="messages-container">
              {messages.map(message => (
                <div key={message.id} className="message-card">
                  <div className="message-avatar">{message.mentorAvatar}</div>
                  <div className="message-content">
                    <div className="message-header">
                      <h4 className="mentor-name">{message.mentorName}</h4>
                      <span className="message-time">{message.timestamp}</span>
                      {message.unread && <span className="unread-indicator"></span>}
                    </div>
                    <p className="message-preview">{message.lastMessage}</p>
                  </div>
                </div>
              ))}
            </div>

            {messages.length === 0 && (
              <div className="empty-state">
                <i className="fas fa-comments"></i>
                <h3>No messages yet</h3>
                <p>Start a conversation with your mentors</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => setActivePage('my-mentors')}
                >
                  View My Mentors
                </button>
              </div>
            )}
          </div>
        );

      case 'profile':
        return (
          <div className="page-content">
            <div className="hero-section">
              <h1 className="page-title">My Profile</h1>
              <p className="page-subtitle">Manage your account and learning preferences</p>
            </div>

            <div className="profile-container">
              <div className="profile-header">
                <div className="profile-avatar-large">{userProfile.avatar}</div>
                <div className="profile-info">
                  <h2>{userProfile.name}</h2>
                  <p className="profile-email">{userProfile.email}</p>
                  <p className="profile-membership">{userProfile.membership} Member since {userProfile.joinDate}</p>
                </div>
              </div>

              <div className="profile-stats">
                <div className="stat-card">
                  <div className="stat-value">{learningProgress.sessionsCompleted}</div>
                  <div className="stat-label">Sessions</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{learningProgress.totalHours}h</div>
                  <div className="stat-label">Hours Learned</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{learningProgress.skillsLearned}</div>
                  <div className="stat-label">Skills</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{learningProgress.currentStreak} days</div>
                  <div className="stat-label">Learning Streak</div>
                </div>
              </div>

              <div className="profile-sections">
                <div className="profile-section">
                  <h3>My Skills</h3>
                  <div className="skills-list">
                    {userProfile.skills.map((skill, index) => (
                      <span key={index} className="skill-badge">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="profile-section">
                  <h3>Learning Goals</h3>
                  <ul className="goals-list">
                    {userProfile.learningGoals.map((goal, index) => (
                      <li key={index}>{goal}</li>
                    ))}
                  </ul>
                </div>

                <div className="profile-section">
                  <h3>Achievement Badges</h3>
                  <div className="badges-list">
                    {userProfile.achievementBadges.map((badge, index) => (
                      <span key={index} className="achievement-badge">{badge}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'certificates':
        return (
          <div className="page-content">
            <div className="hero-section">
              <h1 className="page-title">My Certificates</h1>
              <p className="page-subtitle">Your learning achievements and certifications</p>
            </div>

            <div className="certificates-grid">
              {certificates.map(certificate => (
                <div key={certificate.id} className="certificate-card">
                  <div className="certificate-header">
                    <i className="fas fa-certificate certificate-icon"></i>
                    <div className="certificate-info">
                      <h3>{certificate.title}</h3>
                      <p className="certificate-mentor">by {certificate.mentor}</p>
                      <p className="certificate-date">Completed on {certificate.date}</p>
                    </div>
                  </div>
                  <div className="certificate-level">
                    <span className={`level-badge ${certificate.level.toLowerCase()}`}>
                      {certificate.level}
                    </span>
                  </div>
                  <div className="certificate-skills">
                    {certificate.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                  <button className="btn btn-outline download-btn">
                    <i className="fas fa-download"></i> Download Certificate
                  </button>
                </div>
              ))}
            </div>

            {certificates.length === 0 && (
              <div className="empty-state">
                <i className="fas fa-certificate"></i>
                <h3>No certificates yet</h3>
                <p>Complete courses with mentors to earn certificates</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => setActivePage('discover')}
                >
                  Find Courses
                </button>
              </div>
            )}
          </div>
        );

      case 'progress':
        return (
          <div className="page-content">
            <div className="hero-section">
              <h1 className="page-title">Learning Progress</h1>
              <p className="page-subtitle">Track your learning journey and achievements</p>
            </div>

            <div className="progress-container">
              <div className="progress-stats">
                <div className="progress-card">
                  <h3>Weekly Goal</h3>
                  <div className="progress-circle">
                    <span className="progress-value">
                      {learningProgress.weeklyProgress}/{learningProgress.weeklyGoal} sessions
                    </span>
                  </div>
                  <p>Complete {learningProgress.weeklyGoal} sessions per week</p>
                </div>

                <div className="progress-card">
                  <h3>Learning Streak</h3>
                  <div className="streak-display">
                    <span className="streak-value">{learningProgress.currentStreak}</span>
                    <span className="streak-label">days</span>
                  </div>
                  <p>Keep learning to maintain your streak!</p>
                </div>
              </div>

              <div className="progress-details">
                <div className="detail-card">
                  <h3>Total Learning Time</h3>
                  <p className="detail-value">{learningProgress.totalHours} hours</p>
                </div>
                <div className="detail-card">
                  <h3>Sessions Completed</h3>
                  <p className="detail-value">{learningProgress.sessionsCompleted}</p>
                </div>
                <div className="detail-card">
                  <h3>Skills Acquired</h3>
                  <p className="detail-value">{learningProgress.skillsLearned}</p>
                </div>
                <div className="detail-card">
                  <h3>Mentors Connected</h3>
                  <p className="detail-value">{myMentors.length}</p>
                </div>
              </div>

              <div className="recent-activity">
                <h3>Recent Activity</h3>
                <div className="activity-list">
                  <div className="activity-item">
                    <i className="fas fa-video activity-icon"></i>
                    <div className="activity-content">
                      <p>Completed session with Dr. Sarah Chen</p>
                      <span className="activity-time">2 hours ago</span>
                    </div>
                  </div>
                  <div className="activity-item">
                    <i className="fas fa-certificate activity-icon"></i>
                    <div className="activity-content">
                      <p>Earned Python Fundamentals certificate</p>
                      <span className="activity-time">1 day ago</span>
                    </div>
                  </div>
                  <div className="activity-item">
                    <i className="fas fa-user-plus activity-icon"></i>
                    <div className="activity-content">
                      <p>Connected with Emily Davis</p>
                      <span className="activity-time">2 days ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'resources':
        return (
          <div className="page-content">
            <div className="hero-section">
              <h1 className="page-title">Learning Resources</h1>
              <p className="page-subtitle">Continue your learning journey with curated resources</p>
            </div>

            <div className="resources-grid">
              {learningResources.map(resource => (
                <div key={resource.id} className="resource-card">
                  <div className="resource-header">
                    <div className="resource-type">{resource.type}</div>
                    <div className="resource-level">{resource.level}</div>
                  </div>
                  <h3 className="resource-title">{resource.title}</h3>
                  <p className="resource-mentor">By {resource.mentor}</p>
                  <div className="resource-meta">
                    <span className="resource-duration">{resource.duration}</span>
                    <span className="resource-category">{resource.category}</span>
                  </div>
                  <div className="progress-section">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${resource.progress}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{resource.progress}% Complete</span>
                  </div>
                  <div className="resource-actions">
                    <button className="btn btn-outline">
                      {resource.progress === 0 ? 'Start Learning' : 'Continue'}
                    </button>
                    <button className="btn btn-primary">
                      <i className="fas fa-bookmark"></i> Save
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'events':
        return (
          <div className="page-content">
            <div className="hero-section">
              <h1 className="page-title">Community Events</h1>
              <p className="page-subtitle">Join upcoming events and connect with fellow learners</p>
            </div>

            <div className="events-container">
              {communityEvents.map(event => (
                <div key={event.id} className="event-card">
                  <div className="event-date">
                    <div className="event-day">{new Date(event.date).getDate()}</div>
                    <div className="event-month">{new Date(event.date).toLocaleString('default', { month: 'short' })}</div>
                  </div>
                  <div className="event-content">
                    <div className="event-header">
                      <h3 className="event-title">{event.title}</h3>
                      <span className="event-type">{event.type}</span>
                    </div>
                    <p className="event-description">Join us for an exciting discussion about AI trends and career opportunities.</p>
                    <div className="event-details">
                      <div className="event-time">
                        <i className="fas fa-clock"></i>
                        {event.time} • {event.date}
                      </div>
                      <div className="event-mentor">
                        <i className="fas fa-user"></i>
                        Hosted by {event.mentor}
                      </div>
                      <div className="event-attendees">
                        <i className="fas fa-users"></i>
                        {event.attendees} attending
                      </div>
                    </div>
                    <div className="event-actions">
                      <button className="btn btn-outline">
                        <i className="fas fa-info-circle"></i> Details
                      </button>
                      <button className="btn btn-primary">
                        <i className="fas fa-calendar-plus"></i> RSVP
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <>
            <div className="hero-section">
              <h1 className="page-title">Welcome to SkillBridge</h1>
              <p className="page-subtitle">Your personalized learning journey starts here</p>
            </div>
            
            <div className="quick-stats">
              <div className="stat-card">
                <h3>Learning Progress</h3>
                <p>{learningProgress.weeklyProgress}/{learningProgress.weeklyGoal} weekly sessions</p>
              </div>
              <div className="stat-card">
                <h3>Upcoming Sessions</h3>
                <p>{bookings.filter(b => b.status === 'upcoming' || b.status === 'confirmed').length} sessions</p>
              </div>
              <div className="stat-card">
                <h3>Connected Mentors</h3>
                <p>{myMentors.length} mentors</p>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="learner-dashboard">
      {/* Notifications */}
      <div className="notifications-container">
        {notifications.map(notification => (
          <div key={notification.id} className={`notification notification-${notification.type}`}>
            <div className="notification-content">
              <i className={`fas fa-${notification.type === 'success' ? 'check-circle' : notification.type === 'error' ? 'exclamation-circle' : 'info-circle'}`}></i>
              <span>{notification.message}</span>
            </div>
            <button 
              className="notification-close"
              onClick={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        ))}
      </div>

      <header className="dashboard-header">
        <div className="logo">
          <i className="fas fa-graduation-cap"></i>
          <span>SkillBridge</span>
        </div>
        <nav className="nav-links">
          <a 
            href="#" 
            className={activePage === 'discover' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setActivePage('discover'); }}
          >
            Discover
          </a>
          <a 
            href="#" 
            className={activePage === 'my-mentors' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setActivePage('my-mentors'); }}
          >
            My Mentors
          </a>
          <a 
            href="#" 
            className={activePage === 'bookings' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setActivePage('bookings'); }}
          >
            Bookings
          </a>
          <a 
            href="#" 
            className={activePage === 'messages' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setActivePage('messages'); }}
          >
            Messages
          </a>
          <a 
            href="#" 
            className={activePage === 'resources' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setActivePage('resources'); }}
          >
            Resources
          </a>
          <a 
            href="#" 
            className={activePage === 'events' ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); setActivePage('events'); }}
          >
            Events
          </a>
        </nav>
        
        <div className="user-actions">
          <div className="user-menu">
            <div 
              className="user-avatar"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              {userProfile.avatar}
            </div>
            {showDropdown && (
              <div className="dropdown-menu">
                <div className="dropdown-header">
                  <div className="user-avatar-large">{userProfile.avatar}</div>
                  <div className="user-info">
                    <div className="user-name">{userProfile.name}</div>
                    <div className="user-email">{userProfile.email}</div>
                    <div className="user-membership">{userProfile.membership} Member</div>
                  </div>
                </div>
                <div className="dropdown-divider"></div>
                
                {/* All dropdown options */}
                <button className="dropdown-item" onClick={() => setActivePage('profile')}>
                  <i className="fas fa-user"></i>
                  My Profile
                </button>
                
                <button className="dropdown-item" onClick={() => setActivePage('bookings')}>
                  <i className="fas fa-calendar-check"></i>
                  My Bookings
                  <span className="badge">{bookings.filter(b => b.status === 'upcoming').length}</span>
                </button>
                
                <button className="dropdown-item" onClick={() => setActivePage('certificates')}>
                  <i className="fas fa-certificate"></i>
                  My Certificates
                  <span className="badge">{certificates.length}</span>
                </button>
                
                <button className="dropdown-item" onClick={() => setActivePage('progress')}>
                  <i className="fas fa-chart-line"></i>
                  Learning Progress
                </button>

                <button className="dropdown-item" onClick={() => setActivePage('resources')}>
                  <i className="fas fa-book"></i>
                  Learning Resources
                </button>

                <button className="dropdown-item" onClick={() => setActivePage('events')}>
                  <i className="fas fa-calendar"></i>
                  Community Events
                  <span className="badge">{communityEvents.length}</span>
                </button>
                
                <div className="dropdown-divider"></div>
                
                <button className="dropdown-item" onClick={() => setActivePage('messages')}>
                  <i className="fas fa-comments"></i>
                  Messages
                  <span className="badge">{messages.filter(m => m.unread).length}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        {renderPageContent()}
      </main>
    </div>
  );
};

export default LearnerDashboard;