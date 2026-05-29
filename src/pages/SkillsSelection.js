import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SkillsSelection = () => {
  const navigate = useNavigate();
  const [selectedSkills, setSelectedSkills] = useState([]);

  const skillCategories = [
    {
      category: 'Technology & Programming',
      icon: '💻',
      skills: [
        { name: 'Java', emoji: '☕' },
        { name: 'Python', emoji: '🐍' },
        { name: 'C++', emoji: '⚡' },
        { name: 'C', emoji: '🔧' },
        { name: 'JavaScript', emoji: '📜' },

        { name: 'HTML/CSS', emoji: '🎨' },
        { name: 'Cryptography', emoji: '🟢' }
      ]
    },
    {
      category: 'Creative Arts',
      icon: '🎨',
      skills: [
        { name: 'Dance', emoji: '💃' },
        { name: 'Handwriting', emoji: '✍️' },
        { name: 'Drawing', emoji: '✏️' },
     
        { name: 'Music', emoji: '🎵' },
        { name: 'Painting', emoji: '🖌️' },
        { name: 'Writing', emoji: '📝' },
        { name: 'UI/UX Designing', emoji: '🎯' }
      ]
    },
    {
      category: 'Sports & Games',
      icon: '⚽',
      skills: [
        { name: 'Chess', emoji: '♟️' },
        { name: 'Rubix Cube', emoji: '🎯' },
        { name: 'Yoga', emoji: '🧘' },
        { name: 'Sudoku', emoji: '🔢' },
        { name: ' Memory Match', emoji: '🧠' },
        { name: 'Scrabble ', emoji: '📝' },
        { name: 'Mastermind ', emoji: '🎯' },
       
      ]
    },
    {
      category: 'Life Skills',
      icon: '🌟',
      skills: [
        { name: 'Cooking', emoji: '👨‍🍳' },
        { name: 'Public Speaking', emoji: '🎤' },
        { name: 'Leadership', emoji: '👑' },
        { name: 'Time Management', emoji: '⏰' },
        { name: 'Communication', emoji: '💬' },
        { name: 'Problem Solving', emoji: '🧩' },
        { name: 'Meditation', emoji: '😌' },
        { name: 'Financial Planning', emoji: '💰' }
      ]
    }
  ];

  const handleSkillToggle = (skillName) => {
    setSelectedSkills(prev => 
      prev.includes(skillName)
        ? prev.filter(s => s !== skillName)
        : [...prev, skillName]
    );
  };

  const handleRemoveSkill = (skill) => {
    setSelectedSkills(prev => prev.filter(s => s !== skill));
  };

  const handleContinue = () => {
    if (selectedSkills.length === 0) {
      alert('Please select at least one skill');
      return;
    }
    
    console.log('Selected skills:', selectedSkills);
    localStorage.setItem('userSkills', JSON.stringify(selectedSkills));
    navigate('/onboarding');
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>🎯 Select Your Skills</h1>
        <p style={styles.subtitle}>Choose the skills you want to learn or teach others</p>
        <div style={styles.counter}>
          <span style={styles.counterNumber}>{selectedSkills.length}</span>
          <span style={styles.counterText}>skill{selectedSkills.length !== 1 ? 's' : ''} selected</span>
        </div>
      </div>

      {/* Skills Categories */}
      <div style={styles.categories}>
        {skillCategories.map((category, index) => (
          <div key={index} style={styles.categorySection}>
            <div style={styles.categoryHeader}>
              <span style={styles.categoryIcon}>{category.icon}</span>
              <h3 style={styles.categoryTitle}>{category.category}</h3>
            </div>
            <div style={styles.skillsGrid}>
              {category.skills.map((skill, skillIndex) => {
                const isSelected = selectedSkills.includes(skill.name);
                return (
                  <div
                    key={skillIndex}
                    style={{
                      ...styles.skillItem,
                      ...(isSelected ? styles.skillItemSelected : {})
                    }}
                    onClick={() => handleSkillToggle(skill.name)}
                  >
                    <span style={styles.skillEmoji}>{skill.emoji}</span>
                    <span style={styles.skillName}>{skill.name}</span>
                    {isSelected && (
                      <div style={styles.checkmark}>✓</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Skills Panel */}
      {selectedSkills.length > 0 && (
        <div style={styles.selectedSkills}>
          <div style={styles.selectedHeader}>
            <h3 style={styles.selectedTitle}>✨ Your Selected Skills</h3>
            <div style={styles.selectedCount}>{selectedSkills.length} selected</div>
          </div>
          <div style={styles.selectedSkillsList}>
            {selectedSkills.map((skill, index) => (
              <div key={index} style={styles.selectedSkill}>
                <span style={styles.selectedSkillText}>{skill}</span>
                <button
                  style={styles.removeButton}
                  onClick={() => handleRemoveSkill(skill)}
                  title={`Remove ${skill}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Continue Button */}
      <div style={styles.actions}>
        <button 
          onClick={handleContinue}
          style={{
            ...styles.continueButton,
            ...(selectedSkills.length > 0 ? styles.continueButtonActive : {})
          }}
          disabled={selectedSkills.length === 0}
        >
          <span style={styles.buttonText}>
            Continue with {selectedSkills.length} Skill{selectedSkills.length !== 1 ? 's' : ''}
          </span>
          <span style={styles.buttonArrow}>→</span>
        </button>
      </div>
    </div>
  );
};

// Beautiful Styles
const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '2rem',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
    color: 'white'
  },
  title: {
    fontSize: '3rem',
    fontWeight: '700',
    marginBottom: '1rem',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
  },
  subtitle: {
    fontSize: '1.3rem',
    marginBottom: '2rem',
    opacity: 0.9
  },
  counter: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'rgba(255,255,255,0.2)',
    padding: '0.5rem 1.5rem',
    borderRadius: '25px',
    backdropFilter: 'blur(10px)'
  },
  counterNumber: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#ffd700'
  },
  counterText: {
    fontSize: '1rem',
    opacity: 0.9
  },
  categories: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    marginBottom: '3rem'
  },
  categorySection: {
    background: 'rgba(255,255,255,0.95)',
    padding: '2rem',
    borderRadius: '20px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    backdropFilter: 'blur(10px)'
  },
  categoryHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1.5rem',
    paddingBottom: '1rem',
    borderBottom: '2px solid #e0e0e0'
  },
  categoryIcon: {
    fontSize: '2rem'
  },
  categoryTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#333',
    margin: 0
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '1rem'
  },
  skillItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '1rem 1.25rem',
    background: '#f8f9fa',
    border: '2px solid #e0e0e0',
    borderRadius: '15px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    position: 'relative',
    ':hover': {
      borderColor: '#007bff',
      transform: 'translateY(-2px)',
      boxShadow: '0 5px 15px rgba(0,123,255,0.2)'
    }
  },
  skillItemSelected: {
    background: 'linear-gradient(135deg, #007bff, #0056b3)',
    color: 'white',
    borderColor: '#007bff',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(0,123,255,0.3)'
  },
  skillEmoji: {
    fontSize: '1.5rem'
  },
  skillName: {
    fontSize: '1rem',
    fontWeight: '500',
    flex: 1
  },
  checkmark: {
    position: 'absolute',
    top: '8px',
    right: '8px',
    background: 'white',
    color: '#007bff',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.8rem',
    fontWeight: 'bold'
  },
  selectedSkills: {
    background: 'rgba(255,255,255,0.95)',
    padding: '2rem',
    borderRadius: '20px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    marginBottom: '2rem',
    backdropFilter: 'blur(10px)'
  },
  selectedHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem'
  },
  selectedTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#333',
    margin: 0
  },
  selectedCount: {
    background: '#007bff',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: '600'
  },
  selectedSkillsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem'
  },
  selectedSkill: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'linear-gradient(135deg, #007bff, #0056b3)',
    color: 'white',
    padding: '0.75rem 1.25rem',
    borderRadius: '25px',
    fontSize: '0.9rem',
    fontWeight: '500',
    boxShadow: '0 4px 15px rgba(0,123,255,0.3)'
  },
  selectedSkillText: {
    fontSize: '0.9rem'
  },
  removeButton: {
    background: 'rgba(255,255,255,0.2)',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    transition: 'background 0.3s ease'
  },
  actions: {
    textAlign: 'center'
  },
  continueButton: {
    background: 'rgba(255,255,255,0.2)',
    color: 'rgba(255,255,255,0.7)',
    border: '2px solid rgba(255,255,255,0.3)',
    padding: '1.25rem 3rem',
    borderRadius: '15px',
    cursor: 'not-allowed',
    fontSize: '1.1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '1rem',
    backdropFilter: 'blur(10px)'
  },
  continueButtonActive: {
    background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
    color: 'white',
    borderColor: 'transparent',
    cursor: 'pointer',
    boxShadow: '0 8px 30px rgba(255,107,107,0.4)',
    transform: 'translateY(0)',
    ':hover': {
      transform: 'translateY(-3px)',
      boxShadow: '0 12px 40px rgba(255,107,107,0.6)'
    }
  },
  buttonText: {
    fontSize: '1.1rem'
  },
  buttonArrow: {
    fontSize: '1.3rem',
    transition: 'transform 0.3s ease'
  }
};

export default SkillsSelection;