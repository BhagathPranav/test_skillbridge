import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    bio: '',
    goals: '',
    experience: '',
    avatar: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Onboarding data:', formData);
    
    // Get the user's role from localStorage
    const userRole = localStorage.getItem('userRole');
    
    // Redirect based on role
    if (userRole === 'learner') {
      navigate('/learner'); // 👈 Go to Learner dashboard
    } else if (userRole === 'mentor') {
      navigate('/mentor-setup'); // 👈 Go to Mentor setup
    } else {
      navigate('/dashboard'); // 👈 Go to generic dashboard for "both"
    }
  };

  const steps = [
    { number: 1, title: 'Personal Info', icon: '👤' },
    { number: 2, title: 'About You', icon: '📝' },
    { number: 3, title: 'Goals', icon: '🎯' }
  ];

  const avatars = ['😊', '🤩', '😎', '🧑‍💻', '👩‍🎓', '👨‍🏫', '👩‍🔬', '🧑‍🎨'];

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div style={styles.stepContent}>
            <div style={styles.stepHeader}>
              <span style={styles.stepIcon}>👤</span>
              <h2 style={styles.stepTitle}>Tell Us About Yourself</h2>
              <p style={styles.stepDescription}>Let's start with the basics to personalize your experience</p>
            </div>
            
            <div style={styles.avatarSection}>
              <h3 style={styles.sectionTitle}>Choose Your Avatar</h3>
              <div style={styles.avatarsGrid}>
                {avatars.map((avatar, index) => (
                  <div
                    key={index}
                    style={{
                      ...styles.avatarOption,
                      ...(formData.avatar === avatar ? styles.avatarSelected : {})
                    }}
                    onClick={() => setFormData(prev => ({ ...prev, avatar }))}
                  >
                    <span style={styles.avatarEmoji}>{avatar}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.formGrid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>First Name 🌟</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Enter your first name"
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Last Name 🌟</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter your last name"
                  required
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Email Address 📧</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                required
                style={styles.input}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div style={styles.stepContent}>
            <div style={styles.stepHeader}>
              <span style={styles.stepIcon}>📝</span>
              <h2 style={styles.stepTitle}>Share Your Story</h2>
              <p style={styles.stepDescription}>Help us understand your background and interests</p>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Professional Bio 🚀</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Tell us about your professional background, interests, and what makes you unique..."
                rows="5"
                style={styles.textarea}
              />
              <div style={styles.charCount}>{formData.bio.length}/500 characters</div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Experience Level 💼</label>
              <div style={styles.experienceOptions}>
                {['Beginner', 'Intermediate', 'Advanced', 'Expert'].map(level => (
                  <div
                    key={level}
                    style={{
                      ...styles.experienceOption,
                      ...(formData.experience === level ? styles.experienceSelected : {})
                    }}
                    onClick={() => setFormData(prev => ({ ...prev, experience: level }))}
                  >
                    <span style={styles.experienceText}>{level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div style={styles.stepContent}>
            <div style={styles.stepHeader}>
              <span style={styles.stepIcon}>🎯</span>
              <h2 style={styles.stepTitle}>Set Your Goals</h2>
              <p style={styles.stepDescription}>What do you hope to achieve with SkillBridge?</p>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Learning Goals 🌈</label>
              <textarea
                name="goals"
                value={formData.goals}
                onChange={handleInputChange}
                placeholder="Describe what you want to learn, skills you want to develop, or goals you want to achieve..."
                rows="6"
                style={styles.textarea}
              />
              <div style={styles.charCount}>{formData.goals.length}/300 characters</div>
            </div>

            <div style={styles.motivationSection}>
              <h3 style={styles.sectionTitle}>What motivates you? 💫</h3>
              <div style={styles.motivationGrid}>
                {[
                  { icon: '💼', text: 'Career Growth' },
                  { icon: '🤝', text: 'Networking' },
                  { icon: '🎓', text: 'Skill Development' },
                  { icon: '🌍', text: 'Community' },
                  { icon: '⚡', text: 'Personal Challenge' },
                  { icon: '🌟', text: 'Passion Project' }
                ].map((item, index) => (
                  <div key={index} style={styles.motivationItem}>
                    <span style={styles.motivationIcon}>{item.icon}</span>
                    <span style={styles.motivationText}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
      {/* Progress Header */}
      <div style={styles.header}>
        <div style={styles.progressSection}>
          <h1 style={styles.mainTitle}>Complete Your Profile 🎉</h1>
          <p style={styles.mainSubtitle}>Just a few steps to unlock your SkillBridge journey</p>
          
          <div style={styles.stepsContainer}>
            {steps.map((step) => (
              <div key={step.number} style={styles.stepIndicator}>
                <div style={{
                  ...styles.stepCircle,
                  ...(currentStep >= step.number ? styles.stepCircleActive : {})
                }}>
                  <span style={styles.stepNumber}>
                    {currentStep > step.number ? '✓' : step.icon}
                  </span>
                </div>
                <span style={{
                  ...styles.stepLabel,
                  ...(currentStep >= step.number ? styles.stepLabelActive : {})
                }}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={styles.content}>
        <form onSubmit={handleSubmit} style={styles.form}>
          {renderStep()}
          
          <div style={styles.actions}>
            {currentStep > 1 && (
              <button 
                type="button" 
                onClick={prevStep}
                style={styles.backButton}
              >
                ← Previous
              </button>
            )}
            
            {currentStep < 3 ? (
              <button 
                type="button" 
                onClick={nextStep}
                style={{
                  ...styles.nextButton,
                  ...((
                    (currentStep === 1 && formData.firstName && formData.lastName && formData.email) ||
                    (currentStep === 2 && formData.bio && formData.experience) ||
                    (currentStep === 3 && formData.goals)
                  ) ? styles.nextButtonActive : {})
                }}
                disabled={!(
                  (currentStep === 1 && formData.firstName && formData.lastName && formData.email) ||
                  (currentStep === 2 && formData.bio && formData.experience) ||
                  (currentStep === 3 && formData.goals)
                )}
              >
                Continue to {steps[currentStep]?.title} →
              </button>
            ) : (
              <button 
                type="submit"
                style={styles.submitButton}
              >
                🎉 Complete My Profile!
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

// Beautiful Colorful Styles
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  header: {
    background: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(20px)',
    padding: '2rem',
    borderBottom: '1px solid rgba(255,255,255,0.2)'
  },
  progressSection: {
    maxWidth: '800px',
    margin: '0 auto',
    textAlign: 'center'
  },
  mainTitle: {
    fontSize: '3rem',
    fontWeight: '800',
    color: 'white',
    marginBottom: '0.5rem',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
  },
  mainSubtitle: {
    fontSize: '1.3rem',
    color: 'rgba(255,255,255,0.9)',
    marginBottom: '3rem'
  },
  stepsContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '3rem',
    alignItems: 'center'
  },
  stepIndicator: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem'
  },
  stepCircle: {
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '3px solid rgba(255,255,255,0.3)',
    transition: 'all 0.3s ease'
  },
  stepCircleActive: {
    background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
    borderColor: 'rgba(255,255,255,0.8)',
    boxShadow: '0 8px 25px rgba(255,107,107,0.4)'
  },
  stepNumber: {
    fontSize: '1.5rem',
    color: 'white',
    fontWeight: 'bold'
  },
  stepLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
    fontSize: '0.9rem'
  },
  stepLabelActive: {
    color: 'white',
    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
  },
  content: {
    maxWidth: '700px',
    margin: '0 auto',
    padding: '3rem 2rem'
  },
  form: {
    background: 'rgba(255,255,255,0.95)',
    borderRadius: '25px',
    padding: '3rem',
    boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
    backdropFilter: 'blur(20px)'
  },
  stepContent: {
    animation: 'fadeIn 0.5s ease'
  },
  stepHeader: {
    textAlign: 'center',
    marginBottom: '3rem'
  },
  stepIcon: {
    fontSize: '4rem',
    display: 'block',
    marginBottom: '1rem'
  },
  stepTitle: {
    fontSize: '2.2rem',
    fontWeight: '700',
    color: '#333',
    marginBottom: '0.5rem',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    color: 'transparent'
  },
  stepDescription: {
    fontSize: '1.1rem',
    color: '#666',
    marginBottom: '0'
  },
  avatarSection: {
    marginBottom: '2rem'
  },
  sectionTitle: {
    fontSize: '1.3rem',
    fontWeight: '600',
    color: '#333',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  avatarsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '1rem',
    marginBottom: '1rem'
  },
  avatarOption: {
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    background: '#f8f9fa',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    border: '3px solid #e0e0e0',
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'scale(1.1)',
      borderColor: '#667eea'
    }
  },
  avatarSelected: {
    borderColor: '#667eea',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    transform: 'scale(1.1)',
    boxShadow: '0 8px 25px rgba(102,126,234,0.4)'
  },
  avatarEmoji: {
    fontSize: '2rem'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.5rem',
    marginBottom: '1.5rem'
  },
  formGroup: {
    marginBottom: '2rem'
  },
  label: {
    display: 'block',
    marginBottom: '0.75rem',
    color: '#333',
    fontWeight: '600',
    fontSize: '1rem'
  },
  input: {
    width: '100%',
    padding: '1rem 1.5rem',
    border: '2px solid #e0e0e0',
    borderRadius: '15px',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    background: 'white',
    ':focus': {
      outline: 'none',
      borderColor: '#667eea',
      boxShadow: '0 0 0 3px rgba(102,126,234,0.1)',
      transform: 'translateY(-2px)'
    }
  },
  textarea: {
    width: '100%',
    padding: '1rem 1.5rem',
    border: '2px solid #e0e0e0',
    borderRadius: '15px',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    background: 'white',
    resize: 'vertical',
    minHeight: '120px',
    ':focus': {
      outline: 'none',
      borderColor: '#667eea',
      boxShadow: '0 0 0 3px rgba(102,126,234,0.1)'
    }
  },
  charCount: {
    textAlign: 'right',
    color: '#666',
    fontSize: '0.8rem',
    marginTop: '0.5rem'
  },
  experienceOptions: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1rem'
  },
  experienceOption: {
    padding: '1.5rem',
    background: '#f8f9fa',
    border: '2px solid #e0e0e0',
    borderRadius: '15px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontWeight: '500',
    ':hover': {
      borderColor: '#667eea',
      transform: 'translateY(-2px)'
    }
  },
  experienceSelected: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: 'white',
    borderColor: '#667eea',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(102,126,234,0.3)'
  },
  experienceText: {
    fontSize: '1rem',
    fontWeight: '600'
  },
  motivationSection: {
    marginTop: '2rem'
  },
  motivationGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1rem'
  },
  motivationItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem 1.5rem',
    background: 'linear-gradient(135deg, #a8edea, #fed6e3)',
    borderRadius: '15px',
    border: '2px solid rgba(255,255,255,0.5)'
  },
  motivationIcon: {
    fontSize: '1.5rem'
  },
  motivationText: {
    fontWeight: '500',
    color: '#333'
  },
  actions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '3rem',
    paddingTop: '2rem',
    borderTop: '2px solid #f0f0f0'
  },
  backButton: {
    background: 'rgba(102,126,234,0.1)',
    color: '#667eea',
    border: '2px solid #667eea',
    padding: '1rem 2rem',
    borderRadius: '15px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    ':hover': {
      background: '#667eea',
      color: 'white',
      transform: 'translateX(-5px)'
    }
  },
  nextButton: {
    background: '#e0e0e0',
    color: '#999',
    border: 'none',
    padding: '1rem 2rem',
    borderRadius: '15px',
    cursor: 'not-allowed',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    marginLeft: 'auto'
  },
  nextButtonActive: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: 'white',
    cursor: 'pointer',
    boxShadow: '0 8px 25px rgba(102,126,234,0.4)',
    ':hover': {
      transform: 'translateX(5px)',
      boxShadow: '0 12px 35px rgba(102,126,234,0.6)'
    }
  },
  submitButton: {
    background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
    color: 'white',
    border: 'none',
    padding: '1.25rem 3rem',
    borderRadius: '15px',
    cursor: 'pointer',
    fontSize: '1.1rem',
    fontWeight: '700',
    transition: 'all 0.3s ease',
    marginLeft: 'auto',
    boxShadow: '0 8px 25px rgba(255,107,107,0.4)',
    ':hover': {
      transform: 'translateY(-3px)',
      boxShadow: '0 15px 40px rgba(255,107,107,0.6)'
    }
  }
};

export default Onboarding;