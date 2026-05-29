import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [hoveredRole, setHoveredRole] = useState('');
  const navigate = useNavigate();

  const roles = [
    {
      id: 'mentor',
      title: 'Mentor',
      icon: '👨‍🏫',
      description: 'Share your expertise and guide learners',
      details: [
        'Help others grow in their careers',
        'Share your knowledge and experience',
        'Build your mentoring portfolio',
        'Make a positive impact on learners'
      ],
      color: '#667eea'
    },
    {
      id: 'learner',
      title: 'Learner',
      icon: '🎓',
      description: 'Learn new skills from experienced mentors',
      details: [
        'Accelerate your learning journey',
        'Get personalized guidance from experts',
        'Build practical, real-world skills',
        'Advance your career and personal growth'
      ],
      color: '#fc5c7d'
    },
    {
      id: 'both',
      title: 'Both',
      icon: '🔄',
      description: 'Mentor in some areas while learning in others',
      details: [
        'Share your existing expertise with others',
        'Learn new skills simultaneously',
        'Flexible role switching based on topics',
        'Complete skill exchange experience'
      ],
      color: '#45b649'
    }
  ];

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  const handleContinue = () => {
    if (!selectedRole) {
      alert('Please select a role to continue');
      return;
    }

    console.log('Selected role:', selectedRole);
    localStorage.setItem('userRole', selectedRole);
    
    // Redirect to appropriate page based on role
    if (selectedRole === 'mentor') {
      navigate('/mentor-setup');
    } else if (selectedRole === 'learner') {
      navigate('/skills-selection'); // Goes to skills selection first
    } else {
      navigate('/skills-selection'); // Both also goes to skills selection
    }
  };

  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.title}>Choose Your Path at SkillBridge 🚀</h1>
          <p style={styles.subtitle}>
            How would you like to start your journey? Select the role that best fits your goals
          </p>
          <div style={styles.progressIndicator}>
            <div style={styles.progressStep}>
              <div style={styles.stepNumber}>1</div>
              <div style={styles.stepText}>Choose Role</div>
            </div>
            <div style={styles.progressLine}></div>
            <div style={styles.progressStep}>
              <div style={{...styles.stepNumber, ...styles.stepInactive}}>2</div>
              <div style={styles.stepText}>Select Skills</div>
            </div>
            <div style={styles.progressLine}></div>
            <div style={styles.progressStep}>
              <div style={{...styles.stepNumber, ...styles.stepInactive}}>3</div>
              <div style={styles.stepText}>Get Started</div>
            </div>
          </div>
        </div>
      </div>

      {/* Roles Grid */}
      <div style={styles.content}>
        <div style={styles.rolesGrid}>
          {roles.map((role) => {
            const isSelected = selectedRole === role.id;
            const isHovered = hoveredRole === role.id;
            
            return (
              <div
                key={role.id}
                style={{
                  ...styles.roleCard,
                  ...(isSelected ? styles.roleCardSelected : {}),
                  ...(isHovered && !isSelected ? styles.roleCardHover : {}),
                  borderColor: isSelected ? role.color : '#e0e0e0',
                  transform: isSelected ? 'translateY(-10px)' : (isHovered ? 'translateY(-5px)' : 'translateY(0)')
                }}
                onClick={() => handleRoleSelect(role.id)}
                onMouseEnter={() => setHoveredRole(role.id)}
                onMouseLeave={() => setHoveredRole('')}
              >
                {/* Role Icon */}
                <div style={{
                  ...styles.roleIcon,
                  background: `linear-gradient(135deg, ${role.color}, ${role.color}99)`
                }}>
                  {role.icon}
                </div>

                {/* Role Title */}
                <h3 style={styles.roleTitle}>{role.title}</h3>

                {/* Role Description */}
                <p style={styles.roleDescription}>{role.description}</p>

                {/* Role Details */}
                <ul style={styles.detailsList}>
                  {role.details.map((detail, index) => (
                    <li key={index} style={styles.detailItem}>
                      <span style={styles.checkmark}>✓</span>
                      {detail}
                    </li>
                  ))}
                </ul>

                {/* Selection Indicator */}
                <div style={{
                  ...styles.selectionIndicator,
                  background: isSelected ? role.color : '#6c757d',
                  transform: isSelected ? 'scale(1.05)' : 'scale(1)'
                }}>
                  {isSelected ? (
                    <>
                      <span style={styles.selectedIcon}>✓</span>
                      Selected
                    </>
                  ) : (
                    'Select'
                  )}
                </div>

                {/* Glow Effect for Selected Card */}
                {isSelected && (
                  <div style={{
                    ...styles.glowEffect,
                    background: `radial-gradient(circle, ${role.color}33 0%, transparent 70%)`
                  }}></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Continue Button */}
        <div style={styles.actions}>
          <button 
            onClick={handleContinue}
            style={{
              ...styles.continueButton,
              ...(selectedRole ? styles.continueButtonActive : {})
            }}
            disabled={!selectedRole}
          >
            <span style={styles.buttonText}>
              Continue as {selectedRole ? roles.find(r => r.id === selectedRole)?.title : '...'}
            </span>
            <span style={styles.buttonArrow}>→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Beautiful Styles
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  header: {
    background: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(20px)',
    padding: '3rem 2rem 2rem 2rem',
    borderBottom: '1px solid rgba(255,255,255,0.2)'
  },
  headerContent: {
    maxWidth: '1000px',
    margin: '0 auto',
    textAlign: 'center',
    color: 'white'
  },
  title: {
    fontSize: '3.5rem',
    fontWeight: '800',
    marginBottom: '1rem',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
    background: 'linear-gradient(45deg, #fff, #e3f2fd)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    color: 'transparent'
  },
  subtitle: {
    fontSize: '1.3rem',
    opacity: 0.9,
    marginBottom: '3rem',
    maxWidth: '600px',
    margin: '0 auto 3rem auto',
    lineHeight: '1.6'
  },
  progressIndicator: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    maxWidth: '400px',
    margin: '0 auto'
  },
  progressStep: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem'
  },
  stepNumber: {
    width: '40px',
    height: '40px',
    background: 'rgba(255,255,255,0.9)',
    color: '#667eea',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '1.1rem',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
  },
  stepInactive: {
    background: 'rgba(255,255,255,0.3)',
    color: 'rgba(255,255,255,0.7)'
  },
  stepText: {
    fontSize: '0.9rem',
    fontWeight: '600',
    opacity: 0.8
  },
  progressLine: {
    flex: 1,
    height: '3px',
    background: 'rgba(255,255,255,0.3)',
    maxWidth: '60px'
  },
  content: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '3rem 2rem'
  },
  rolesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '2.5rem',
    marginBottom: '4rem'
  },
  roleCard: {
    background: 'rgba(255,255,255,0.95)',
    borderRadius: '25px',
    padding: '3rem 2.5rem',
    textAlign: 'center',
    position: 'relative',
    border: '3px solid #e0e0e0',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    cursor: 'pointer',
    overflow: 'hidden',
    backdropFilter: 'blur(20px)',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
  },
  roleCardHover: {
    borderColor: '#667eea',
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
  },
  roleCardSelected: {
    borderColor: '#667eea',
    boxShadow: '0 25px 80px rgba(0,0,0,0.2)',
    background: 'rgba(255,255,255,0.98)'
  },
  roleIcon: {
    fontSize: '4rem',
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 2rem auto',
    boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
    transition: 'transform 0.3s ease'
  },
  roleTitle: {
    fontSize: '2.2rem',
    fontWeight: '700',
    color: '#2d3436',
    marginBottom: '1rem',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    color: 'transparent'
  },
  roleDescription: {
    fontSize: '1.2rem',
    color: '#636e72',
    marginBottom: '2rem',
    lineHeight: '1.6'
  },
  detailsList: {
    textAlign: 'left',
    margin: '2rem 0',
    padding: '0',
    listStyle: 'none'
  },
  detailItem: {
    color: '#555',
    marginBottom: '1rem',
    lineHeight: '1.5',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    fontSize: '1rem'
  },
  checkmark: {
    color: '#00b894',
    fontWeight: '700',
    fontSize: '1.1rem',
    minWidth: '20px'
  },
  selectionIndicator: {
    marginTop: '2rem',
    padding: '1rem 2rem',
    color: 'white',
    borderRadius: '25px',
    fontWeight: '700',
    fontSize: '1.1rem',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    boxShadow: '0 5px 20px rgba(0,0,0,0.2)'
  },
  selectedIcon: {
    fontSize: '1.2rem'
  },
  glowEffect: {
    position: 'absolute',
    top: '-50%',
    left: '-50%',
    width: '200%',
    height: '200%',
    opacity: 0.3,
    animation: 'pulse 2s infinite',
    pointerEvents: 'none'
  },
  actions: {
    textAlign: 'center'
  },
  continueButton: {
    background: 'rgba(255,255,255,0.2)',
    color: 'rgba(255,255,255,0.7)',
    border: '2px solid rgba(255,255,255,0.3)',
    padding: '1.5rem 4rem',
    borderRadius: '15px',
    cursor: 'not-allowed',
    fontSize: '1.3rem',
    fontWeight: '700',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '1rem',
    backdropFilter: 'blur(10px)',
    minWidth: '300px'
  },
  continueButtonActive: {
    background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
    color: 'white',
    borderColor: 'transparent',
    cursor: 'pointer',
    boxShadow: '0 15px 40px rgba(255,107,107,0.4)',
    transform: 'translateY(0)',
    ':hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 25px 60px rgba(255,107,107,0.6)'
    }
  },
  buttonText: {
    fontSize: '1.2rem'
  },
  buttonArrow: {
    fontSize: '1.5rem',
    transition: 'transform 0.3s ease'
  }
};

export default RoleSelection;




/*import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const navigate = useNavigate();

  const roles = [
    {
      id: 'mentor',
      title: 'Mentor',
      icon: '👨‍🏫',
      description: 'Share your expertise and guide learners',
      details: [
        'Help others grow in their careers',
        'Share your knowledge and experience',
        'Build your mentoring portfolio',
        'Make a positive impact'
      ]
    },
    {
      id: 'learner',
      title: 'Learner',
      icon: '🎓',
      description: 'Learn new skills from experienced mentors',
      details: [
        'Accelerate your learning journey',
        'Get personalized guidance',
        'Build practical skills',
        'Advance your career'
      ]
    },
    {
      id: 'both',
      title: 'Both',
      icon: '🔄',
      description: 'Mentor in some areas while learning in others',
      details: [
        'Share your existing expertise',
        'Learn new skills simultaneously',
        'Flexible role switching',
        'Complete skill exchange experience'
      ]
    }
  ];

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  const handleContinue = () => {
    if (!selectedRole) {
      alert('Please select a role to continue');
      return;
    }

    console.log('Selected role:', selectedRole);
    localStorage.setItem('userRole', selectedRole);
    navigate('/skills-selection');
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ color: '#333', marginBottom: '0.5rem', fontSize: '2.5rem' }}>Choose Your Role</h1>
        <p style={{ color: '#666', fontSize: '1.2rem' }}>How would you like to use SkillBridge?</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        {roles.map((role) => (
          <div
            key={role.id}
            style={{ 
              padding: '2rem',
              border: selectedRole === role.id ? '3px solid #007bff' : '3px solid #e0e0e0',
              borderRadius: '16px',
              cursor: 'pointer',
              textAlign: 'center',
              backgroundColor: selectedRole === role.id ? '#f8fbff' : 'white',
              transition: 'all 0.3s ease'
            }}
            onClick={() => handleRoleSelect(role.id)}
          >
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{role.icon}</div>
            <h3 style={{ color: '#333', marginBottom: '1rem', fontSize: '1.5rem' }}>{role.title}</h3>
            <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '1.1rem', lineHeight: '1.5' }}>{role.description}</p>
            <ul style={{ textAlign: 'left', margin: '1.5rem 0', paddingLeft: '1rem' }}>
              {role.details.map((detail, index) => (
                <li key={index} style={{ color: '#555', marginBottom: '0.5rem', lineHeight: '1.4' }}>{detail}</li>
              ))}
            </ul>
            <div style={{ 
              marginTop: '1rem', 
              padding: '0.5rem', 
              background: selectedRole === role.id ? '#007bff' : '#6c757d', 
              color: 'white', 
              borderRadius: '20px',
              fontWeight: 'bold'
            }}>
              {selectedRole === role.id ? '✓ Selected' : 'Select'}
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button 
          onClick={handleContinue}
          style={{ 
            background: '#007bff', 
            color: 'white', 
            border: 'none', 
            padding: '1rem 3rem', 
            borderRadius: '8px', 
            cursor: 'pointer',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            minWidth: '200px'
          }}
          disabled={!selectedRole}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default RoleSelection;*/