import React, { useState } from 'react';
import './MentorSetup.css';

const MentorSetup = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        // Personal Information
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        bio: '',
        
        // Professional Information
        profession: '',
        experience: '',
        linkedin: '',
        
        // Skills & Expertise
        skills: [],
        expertiseLevel: '',
        hourlyRate: '',
        
        // Availability
        availability: {
            monday: { morning: false, afternoon: false, evening: false },
            tuesday: { morning: false, afternoon: false, evening: false },
            wednesday: { morning: false, afternoon: false, evening: false },
            thursday: { morning: false, afternoon: false, evening: false },
            friday: { morning: false, afternoon: false, evening: false },
            saturday: { morning: false, afternoon: false, evening: false },
            sunday: { morning: false, afternoon: false, evening: false }
        },
        
        // Verification
        linkedinVerified: false,
        emailVerified: false
    });

    const [errors, setErrors] = useState({});
    
    const [upcomingSessions, setUpcomingSessions] = useState([
        {
            id: 1,
            studentName: "Rahul Sharma",
            skill: "Python Programming",
            date: "Today",
            time: "3:00 PM",
            duration: "1 hour",
            type: "First Session"
        },
        {
            id: 2,
            studentName: "Priya Patel",
            skill: "Web Development",
            date: "Tomorrow",
            time: "10:00 AM", 
            duration: "1.5 hours",
            type: "Regular Session"
        },
        {
            id: 3,
            studentName: "Amit Kumar",
            skill: "JavaScript",
            date: "Nov 15",
            time: "2:00 PM",
            duration: "1 hour",
            type: "Project Review"
        }
    ]);

    const [reviews, setReviews] = useState([
        {
            id: 1,
            studentName: "Neha Gupta",
            rating: 5,
            comment: "Excellent mentor! Explained complex programming concepts in a very simple way. Highly recommended!",
            date: "2024-01-15",
            skill: "Python Programming"
        },
        {
            id: 2,
            studentName: "Rajesh Singh",
            rating: 4,
            comment: "Great teaching methodology. Patient and knowledgeable. Helped me build my first web application.",
            date: "2024-01-08",
            skill: "Web Development"
        },
        {
            id: 3,
            studentName: "Sneha Reddy",
            rating: 5,
            comment: "Amazing mentor! Went above and beyond to help me understand JavaScript concepts.",
            date: "2024-01-02",
            skill: "JavaScript"
        }
    ]);

    const skillsCategories = [
        {
            category: "💻 Technology & Programming",
            skills: [
                { name: "Java", icon: "☕" },
                { name: "Python", icon: "🐍" },
                { name: "C++", icon: "⚡" },
                { name: "C", icon: "🔧" },
                { name: "JavaScript", icon: "📜" },
                { name: "HTML/CSS", icon: "🎨" },
                { name: "Node.js", icon: "🟢" }
            ]
        },
        {
            category: "🎨 Creative Arts", 
            skills: [
                { name: "Dance", icon: "💃" },
                { name: "Handwriting", icon: "✍️" },
                { name: "Drawing", icon: "✏️" },
                { name: "Music", icon: "🎵" },
                { name: "Painting", icon: "🖌️" },
                { name: "Writing", icon: "📝" },
                { name: "UI/UX Designing", icon: "🎯" }
            ]
        },
        {
            category: "⚽ Sports & Games",
            skills: [
                { name: "Chess", icon: "♟️" },
                { name: "Rubix Cube", icon: "🎯" },
                { name: "Yoga", icon: "🧘" },
                { name: "Sudoku", icon: "🔢" },
                { name: "Memory Match", icon: "🧠" },
                { name: "Scrabble", icon: "📝" },
                { name: "Mastermind", icon: "🎯" }
            ]
        },
        {
            category: "🌟 Life Skills",
            skills: [
                { name: "Cooking", icon: "👨‍🍳" },
                { name: "Public Speaking", icon: "🎤" },
                { name: "Leadership", icon: "👑" },
                { name: "Time Management", icon: "⏰" },
                { name: "Communication", icon: "💬" },
                { name: "Problem Solving", icon: "🧩" },
                { name: "Meditation", icon: "😌" },
                { name: "Financial Planning", icon: "💰" }
            ]
        }
    ];

    const timeSlots = [
        { label: 'Morning (9 AM - 12 PM)', value: 'morning' },
        { label: 'Afternoon (1 PM - 5 PM)', value: 'afternoon' },
        { label: 'Evening (6 PM - 9 PM)', value: 'evening' }
    ];

    const daysOfWeek = [
        { label: 'Monday', value: 'monday' },
        { label: 'Tuesday', value: 'tuesday' },
        { label: 'Wednesday', value: 'wednesday' },
        { label: 'Thursday', value: 'thursday' },
        { label: 'Friday', value: 'friday' },
        { label: 'Saturday', value: 'saturday' },
        { label: 'Sunday', value: 'sunday' }
    ];

    const validateStep = (step) => {
        const newErrors = {};

        switch (step) {
            case 1:
                if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
                if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
                
                // Email validation
                if (!formData.email.trim()) {
                    newErrors.email = 'Email is required';
                } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
                    newErrors.email = 'Please enter a valid email address';
                }
                
                // Phone validation for Indian numbers
                if (!formData.phone.trim()) {
                    newErrors.phone = 'Phone number is required';
                } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
                    newErrors.phone = 'Please enter a valid 10-digit Indian phone number';
                }
                
                if (!formData.bio.trim()) {
                    newErrors.bio = 'Professional bio is required';
                }
                break;
                
            case 2:
                if (!formData.profession.trim()) newErrors.profession = 'Profession is required';
                if (!formData.experience) newErrors.experience = 'Experience level is required';
                if (!formData.linkedinVerified) newErrors.linkedin = 'LinkedIn verification is required';
                break;
                
            case 3:
                if (formData.skills.length === 0) newErrors.skills = 'Select at least one skill';
                if (!formData.expertiseLevel) newErrors.expertiseLevel = 'Expertise level is required';
                if (!formData.hourlyRate || formData.hourlyRate < 100) newErrors.hourlyRate = 'Hourly rate must be at least ₹100';
                break;
                
            case 4:
                const hasAvailability = Object.values(formData.availability).some(day => 
                    Object.values(day).some(slot => slot === true)
                );
                if (!hasAvailability) newErrors.availability = 'Select at least one time slot';
                break;
                
            default:
                break;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e) => {
        let { name, value } = e.target;
        
        // Format phone number input
        if (name === 'phone') {
            // Remove all non-digit characters and limit to 10 digits
            value = value.replace(/\D/g, '').slice(0, 10);
        }
        
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSkillToggle = (skillName) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.includes(skillName)
                ? prev.skills.filter(s => s !== skillName)
                : [...prev.skills, skillName]
        }));
        if (errors.skills) {
            setErrors(prev => ({ ...prev, skills: '' }));
        }
    };

    const handleAvailabilityToggle = (day, timeSlot) => {
        setFormData(prev => ({
            ...prev,
            availability: {
                ...prev.availability,
                [day]: {
                    ...prev.availability[day],
                    [timeSlot]: !prev.availability[day][timeSlot]
                }
            }
        }));
        if (errors.availability) {
            setErrors(prev => ({ ...prev, availability: '' }));
        }
    };

    const nextStep = () => {
        if (validateStep(currentStep)) {
            setCurrentStep(prev => Math.min(prev + 1, 5));
        }
    };

    const prevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateStep(5)) {
            console.log('Form submitted:', formData);
            alert('Profile setup completed successfully! 🎉');
        }
    };

    const connectLinkedIn = () => {
        setFormData(prev => ({ ...prev, linkedinVerified: true }));
        if (errors.linkedin) {
            setErrors(prev => ({ ...prev, linkedin: '' }));
        }
    };

    const progress = ((currentStep - 1) / 4) * 100;

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={i < rating ? 'star filled' : 'star'}>
                {i < rating ? '★' : '☆'}
            </span>
        ));
    };

    const getSelectedSkillsCount = () => {
        return formData.skills.length;
    };

    return (
        <div className="mentor-setup-container">
            {/* Header */}
            <div className="setup-header">
                <div className="header-content">
                    <div className="logo">
                        <span className="logo-icon">🎯</span>
                        <h1>SkillBridge</h1>
                        <span className="beta-tag">BETA</span>
                    </div>
                    <div className="setup-progress">
                        <div className="progress-info">
                            <span className="step-indicator">Step {currentStep} of 5</span>
                            <span className="step-title">
                                {currentStep === 1 && 'Personal Info'}
                                {currentStep === 2 && 'Professional Background'}
                                {currentStep === 3 && 'Skills & Pricing'}
                                {currentStep === 4 && 'Availability'}
                                {currentStep === 5 && 'Review & Submit'}
                            </span>
                        </div>
                        <div className="progress-bar">
                            <div 
                                className="progress-fill" 
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="setup-content-grid">
                {/* Left Column - Form */}
                <div className="form-column">
                    <div className="setup-card">
                        <div className="card-header">
                            <div className="header-main">
                                <h2>Become a SkillBridge Mentor</h2>
                                <p>Share your expertise and inspire the next generation of learners</p>
                            </div>
                            <div className="step-counter">
                                <span className="current-step">0{currentStep}</span>
                                <span className="total-steps">/05</span>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit}>
                            {/* Step 1: Personal Information */}
                            {currentStep === 1 && (
                                <div className="step-content">
                                    <div className="step-header">
                                        <div className="step-icon">👤</div>
                                        <div>
                                            <h3>Personal Information</h3>
                                            <p>Tell us about yourself</p>
                                        </div>
                                    </div>
                                    
                                    <div className="form-section">
                                        <div className="form-grid-2">
                                            <div className="input-group">
                                                <label>First Name *</label>
                                                <input
                                                    type="text"
                                                    name="firstName"
                                                    value={formData.firstName}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter your first name"
                                                    className={errors.firstName ? 'error' : ''}
                                                />
                                                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                                            </div>
                                            <div className="input-group">
                                                <label>Last Name *</label>
                                                <input
                                                    type="text"
                                                    name="lastName"
                                                    value={formData.lastName}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter your last name"
                                                    className={errors.lastName ? 'error' : ''}
                                                />
                                                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                                            </div>
                                        </div>

                                        <div className="form-grid-2">
                                            <div className="input-group">
                                                <label>Email Address *</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    placeholder="your.email@example.com"
                                                    className={errors.email ? 'error' : ''}
                                                />
                                                {errors.email && <span className="error-message">{errors.email}</span>}
                                            </div>
                                            <div className="input-group">
                                                <label>Phone Number *</label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                    placeholder="9876543210"
                                                    className={errors.phone ? 'error' : ''}
                                                    maxLength="10"
                                                />
                                                {errors.phone && <span className="error-message">{errors.phone}</span>}
                                                <div className="input-hint">10-digit Indian phone number</div>
                                            </div>
                                        </div>

                                        <div className="input-group">
                                            <label>Professional Bio *</label>
                                            <textarea
                                                name="bio"
                                                value={formData.bio}
                                                onChange={handleInputChange}
                                                placeholder="Share your professional background, teaching experience, and what makes you passionate about mentoring..."
                                                rows="4"
                                                className={errors.bio ? 'error' : ''}
                                            ></textarea>
                                            {errors.bio && <span className="error-message">{errors.bio}</span>}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Professional Information */}
                            {currentStep === 2 && (
                                <div className="step-content">
                                    <div className="step-header">
                                        <div className="step-icon">💼</div>
                                        <div>
                                            <h3>Professional Background</h3>
                                            <p>Your work experience and credentials</p>
                                        </div>
                                    </div>
                                    
                                    <div className="form-section">
                                        <div className="input-group">
                                            <label>Current Profession *</label>
                                            <input
                                                type="text"
                                                name="profession"
                                                value={formData.profession}
                                                onChange={handleInputChange}
                                                placeholder="e.g., Senior Developer, Dance Instructor, Chess Coach"
                                                className={errors.profession ? 'error' : ''}
                                            />
                                            {errors.profession && <span className="error-message">{errors.profession}</span>}
                                        </div>

                                        <div className="form-grid-2">
                                            <div className="input-group">
                                                <label>Years of Experience *</label>
                                                <select
                                                    name="experience"
                                                    value={formData.experience}
                                                    onChange={handleInputChange}
                                                    className={errors.experience ? 'error' : ''}
                                                >
                                                    <option value="">Select experience</option>
                                                    <option value="0-2">0-2 years</option>
                                                    <option value="3-5">3-5 years</option>
                                                    <option value="6-10">6-10 years</option>
                                                    <option value="10+">10+ years</option>
                                                </select>
                                                {errors.experience && <span className="error-message">{errors.experience}</span>}
                                            </div>
                                            
                                            {/* LinkedIn Profile Link Input */}
                                            <div className="input-group">
                                                <label>LinkedIn Profile URL *</label>
                                                <div className="linkedin-input-group">
                                                    <div className="linkedin-profile-input">
                                                        <div className="linkedin-url-input" style={{position: 'relative'}}>
                                                            <span className="linkedin-prefix">linkedin.com/in/</span>
                                                            <input
                                                                type="text"
                                                                name="linkedin"
                                                                value={formData.linkedin}
                                                                onChange={handleInputChange}
                                                                placeholder=""
                                                                className={errors.linkedin ? 'error' : ''}
                                                            />
                                                        </div>
                                                        <button 
                                                            type="button"
                                                            className="verify-linkedin-btn"
                                                            onClick={connectLinkedIn}
                                                            disabled={!formData.linkedin.trim()}
                                                        >
                                                            <i className="fab fa-linkedin"></i>
                                                            Verify
                                                        </button>
                                                    </div>
                                                    {formData.linkedinVerified && (
                                                        <div className="linkedin-verified-status">
                                                            <div className="verified-badge">
                                                                <span className="badge-icon">✅</span>
                                                                LinkedIn Verified
                                                            </div>
                                                            <span className="verified-text">Your professional identity has been confirmed</span>
                                                        </div>
                                                    )}
                                                    {errors.linkedin && <span className="error-message">{errors.linkedin}</span>}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Skills & Pricing */}
                            {currentStep === 3 && (
                                <div className="step-content">
                                    <div className="step-header">
                                        <div className="step-icon">🎯</div>
                                        <div>
                                            <h3>Skills & Pricing</h3>
                                            <p>Select what you teach and set your rates</p>
                                        </div>
                                    </div>
                                    
                                    <div className="form-section">
                                        <div className="input-group">
                                            <label>
                                                Select Your Skills * 
                                                <span className="skills-count">({getSelectedSkillsCount()} selected)</span>
                                            </label>
                                            
                                            <div className="skills-categories">
                                                {skillsCategories.map((category, categoryIndex) => (
                                                    <div key={categoryIndex} className="skills-category">
                                                        <h4 className="category-title">{category.category}</h4>
                                                        <div className="skills-grid">
                                                            {category.skills.map((skill, skillIndex) => (
                                                                <button
                                                                    key={skillIndex}
                                                                    type="button"
                                                                    className={`skill-chip ${formData.skills.includes(skill.name) ? 'selected' : ''}`}
                                                                    onClick={() => handleSkillToggle(skill.name)}
                                                                >
                                                                    <span className="skill-icon">{skill.icon}</span>
                                                                    <span className="skill-name">{skill.name}</span>
                                                                    {formData.skills.includes(skill.name) && (
                                                                        <span className="checkmark">✓</span>
                                                                    )}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            {errors.skills && <span className="error-message">{errors.skills}</span>}
                                        </div>

                                        <div className="form-grid-2">
                                            <div className="input-group">
                                                <label>Expertise Level *</label>
                                                <select
                                                    name="expertiseLevel"
                                                    value={formData.expertiseLevel}
                                                    onChange={handleInputChange}
                                                    className={errors.expertiseLevel ? 'error' : ''}
                                                >
                                                    <option value="">Select level</option>
                                                    <option value="beginner">Beginner</option>
                                                    <option value="intermediate">Intermediate</option>
                                                    <option value="advanced">Advanced</option>
                                                    <option value="expert">Expert</option>
                                                </select>
                                                {errors.expertiseLevel && <span className="error-message">{errors.expertiseLevel}</span>}
                                            </div>
                                            <div className="input-group">
                                                <label>Hourly Rate (₹) *</label>
                                                <div className="price-input">
                                                    <span className="currency">₹</span>
                                                    <input
                                                        type="number"
                                                        name="hourlyRate"
                                                        value={formData.hourlyRate}
                                                        onChange={handleInputChange}
                                                        placeholder="500"
                                                        min="100"
                                                        max="5000"
                                                        className={errors.hourlyRate ? 'error' : ''}
                                                    />
                                                    <span className="per-hour">/ hour</span>
                                                </div>
                                                {errors.hourlyRate && <span className="error-message">{errors.hourlyRate}</span>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 4: Availability */}
                            {currentStep === 4 && (
                                <div className="step-content">
                                    <div className="step-header">
                                        <div className="step-icon">📅</div>
                                        <div>
                                            <h3>Teaching Availability</h3>
                                            <p>When are you available for sessions in the next 7 days?</p>
                                        </div>
                                    </div>
                                    
                                    <div className="form-section">
                                        <div className="input-group">
                                            <label>Next 7 Days Availability *</label>
                                            <div className="availability-container">
                                                <div className="availability-header">
                                                    <div className="time-slots-header">
                                                        <div className="day-label">Day</div>
                                                        {timeSlots.map(slot => (
                                                            <div key={slot.value} className="time-slot-header">
                                                                {slot.label}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="availability-grid">
                                                    {daysOfWeek.map(day => (
                                                        <div key={day.value} className="availability-row">
                                                            <div className="day-label">{day.label}</div>
                                                            {timeSlots.map(slot => (
                                                                <button
                                                                    key={slot.value}
                                                                    type="button"
                                                                    className={`time-slot ${formData.availability[day.value][slot.value] ? 'selected' : ''}`}
                                                                    onClick={() => handleAvailabilityToggle(day.value, slot.value)}
                                                                >
                                                                    {formData.availability[day.value][slot.value] && (
                                                                        <span className="slot-checkmark">✓</span>
                                                                    )}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            {errors.availability && <span className="error-message">{errors.availability}</span>}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 5: Review & Submit */}
                            {currentStep === 5 && (
                                <div className="step-content">
                                    <div className="step-header">
                                        <div className="step-icon">🎉</div>
                                        <div>
                                            <h3>Review Your Profile</h3>
                                            <p>Almost done! Review your information</p>
                                        </div>
                                    </div>
                                    
                                    <div className="review-sections">
                                        <div className="review-section">
                                            <h4>Personal Information</h4>
                                            <div className="review-grid">
                                                <div className="review-item">
                                                    <label>Name:</label>
                                                    <span>{formData.firstName} {formData.lastName}</span>
                                                </div>
                                                <div className="review-item">
                                                    <label>Email:</label>
                                                    <span>{formData.email}</span>
                                                </div>
                                                <div className="review-item">
                                                    <label>Phone:</label>
                                                    <span>+91 {formData.phone}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="review-section">
                                            <h4>Professional Background</h4>
                                            <div className="review-grid">
                                                <div className="review-item">
                                                    <label>Profession:</label>
                                                    <span>{formData.profession}</span>
                                                </div>
                                                <div className="review-item">
                                                    <label>Experience:</label>
                                                    <span>{formData.experience} years</span>
                                                </div>
                                                <div className="review-item">
                                                    <label>LinkedIn:</label>
                                                    <span className={formData.linkedinVerified ? 'verified' : 'not-verified'}>
                                                        {formData.linkedinVerified ? '✅ Verified' : '❌ Not Connected'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="review-section">
                                            <h4>Skills & Pricing</h4>
                                            <div className="review-grid">
                                                <div className="review-item">
                                                    <label>Skills:</label>
                                                    <span>{formData.skills.join(', ')}</span>
                                                </div>
                                                <div className="review-item">
                                                    <label>Expertise Level:</label>
                                                    <span>{formData.expertiseLevel}</span>
                                                </div>
                                                <div className="review-item">
                                                    <label>Hourly Rate:</label>
                                                    <span>₹{formData.hourlyRate}/hour</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="review-section">
                                            <h4>Availability</h4>
                                            <div className="review-grid">
                                                <div className="review-item full-width">
                                                    <label>Available Time Slots:</label>
                                                    <span>
                                                        {Object.entries(formData.availability)
                                                            .filter(([day, slots]) => Object.values(slots).some(slot => slot))
                                                            .map(([day, slots]) => {
                                                                const activeSlots = Object.entries(slots)
                                                                    .filter(([_, isActive]) => isActive)
                                                                    .map(([slot]) => {
                                                                        if (slot === 'morning') return '9AM-12PM';
                                                                        if (slot === 'afternoon') return '1PM-5PM';
                                                                        if (slot === 'evening') return '6PM-9PM';
                                                                        return slot;
                                                                    });
                                                                return `${day.charAt(0).toUpperCase() + day.slice(1)}: ${activeSlots.join(', ')}`;
                                                            })
                                                            .join('; ')}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Student Reviews Section */}
                                    {reviews.length > 0 && (
                                        <div className="reviews-section">
                                            <h4>Student Reviews</h4>
                                            <div className="reviews-grid">
                                                {reviews.map(review => (
                                                    <div key={review.id} className="review-card">
                                                        <div className="review-header">
                                                            <div className="student-info">
                                                                <div className="student-avatar">
                                                                    {review.studentName.split(' ').map(n => n[0]).join('')}
                                                                </div>
                                                                <div>
                                                                    <div className="student-name">{review.studentName}</div>
                                                                    <div className="review-skill">{review.skill}</div>
                                                                </div>
                                                            </div>
                                                            <div className="review-rating">
                                                                {renderStars(review.rating)}
                                                                <span className="rating-date">{new Date(review.date).toLocaleDateString()}</span>
                                                            </div>
                                                        </div>
                                                        <p className="review-comment">"{review.comment}"</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="consent-section">
                                        <label className="checkbox-label">
                                            <input type="checkbox" required />
                                            <span className="checkmark"></span>
                                            I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                                        </label>
                                    </div>
                                </div>
                            )}

                            {/* Navigation Buttons */}
                            <div className="navigation-buttons">
                                <div className="nav-left">
                                    {currentStep > 1 && (
                                        <button type="button" className="btn btn-outline" onClick={prevStep}>
                                            <span className="btn-icon">←</span>
                                            Back
                                        </button>
                                    )}
                                </div>
                                
                                <div className="nav-right">
                                    {currentStep < 5 ? (
                                        <button type="button" className="btn btn-primary" onClick={nextStep}>
                                            Continue
                                            <span className="btn-icon">→</span>
                                        </button>
                                    ) : (
                                        <button type="submit" className="btn btn-success">
                                            Complete Setup
                                            <span className="btn-icon">🎉</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Right Column - Enhanced Info Panels */}
                <div className="info-column">
                    {/* Upcoming Sessions Card */}
                    <div className="info-card sessions-card">
                        <div className="card-header">
                            <h3>📋 Upcoming Sessions</h3>
                        </div>
                        <div className="sessions-list">
                            {upcomingSessions.map(session => (
                                <div key={session.id} className="session-item">
                                    <div className="session-time">
                                        <div className="session-date">{session.date}</div>
                                        <div className="session-hour">{session.time}</div>
                                    </div>
                                    <div className="session-details">
                                        <div className="session-student">{session.studentName}</div>
                                        <div className="session-skill">{session.skill}</div>
                                        <div className="session-meta">
                                            <span className="session-duration">{session.duration}</span>
                                            <span className="session-type">{session.type}</span>
                                        </div>
                                    </div>
                                    <div className="session-actions">
                                        <button className="session-join">Join</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="sessions-footer">
                            <button className="btn-view-all">View All Sessions</button>
                        </div>
                    </div>

                    {/* Stats Card */}
                    <div className="info-card stats-card">
                        <div className="card-header">
                            <h3>Mentor Benefits</h3>
                        </div>
                        <div className="stats-grid">
                            <div className="stat-item">
                                <div className="stat-icon">💰</div>
                                <div className="stat-content">
                                    <div className="stat-value">Earn ₹500-2000/hr</div>
                                    <div className="stat-label">Competitive rates</div>
                                </div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-icon">👥</div>
                                <div className="stat-content">
                                    <div className="stat-value">50,000+</div>
                                    <div className="stat-label">Indian learners</div>
                                </div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-icon">⭐</div>
                                <div className="stat-content">
                                    <div className="stat-value">4.8/5</div>
                                    <div className="stat-label">Average rating</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Features Card */}
                    <div className="info-card features-card">
                        <div className="card-header">
                            <h3>Why Choose SkillBridge?</h3>
                        </div>
                        <div className="features-list">
                            <div className="feature-item">
                                <div className="feature-icon">🎯</div>
                                <div className="feature-content">
                                    <h4>Smart Matching</h4>
                                    <p>AI-powered student matching</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon">🛡️</div>
                                <div className="feature-content">
                                    <h4>Verified Profiles</h4>
                                    <p>Build trust with verification</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon">💸</div>
                                <div className="feature-content">
                                    <h4>Secure Payments</h4>
                                    <p>Get paid securely and on time</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MentorSetup;