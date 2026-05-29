import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const userRole = localStorage.getItem('userRole') || 'both';
  const [activeRole, setActiveRole] = useState('both');
  const [showSkillsSelector, setShowSkillsSelector] = useState(false);
  const [showSessionModal, setShowSessionModal] = useState(false);
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [goalType, setGoalType] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectorType, setSelectorType] = useState('');
  const [learningSkills, setLearningSkills] = useState([]);
  const [mentoringSkills, setMentoringSkills] = useState([]);
  const [learningGoals, setLearningGoals] = useState([]);
  const [mentoringGoals, setMentoringGoals] = useState([]);
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Session confirmed for tomorrow", type: "success", read: false },
    { id: 2, message: "New connection request from Sarah", type: "info", read: false },
    { id: 3, message: "Your mentoring session starts in 2 hours", type: "warning", read: false }
  ]);

  // All available skills
  const allSkills = {
    technology: [
      { id: 'java', name: 'Java', emoji: '☕' },
      { id: 'python', name: 'Python', emoji: '🐍' },
      { id: 'cpp', name: 'C++', emoji: '⚡' },
      { id: 'c', name: 'C', emoji: '🔧' },
      { id: 'javascript', name: 'JavaScript', emoji: '📜' },
      { id: 'html-css', name: 'HTML/CSS', emoji: '🎨' },
      { id: 'nodejs', name: 'Node.js', emoji: '🟢' }
    ],
    creative: [
      { id: 'dance', name: 'Dance', emoji: '💃' },
      { id: 'handwriting', name: 'Handwriting', emoji: '✍️' },
      { id: 'drawing', name: 'Drawing', emoji: '✏️' },
      { id: 'music', name: 'Music', emoji: '🎵' },
      { id: 'painting', name: 'Painting', emoji: '🖌️' },
      { id: 'writing', name: 'Writing', emoji: '📝' },
      { id: 'ui-ux', name: 'UI/UX Designing', emoji: '🎯' }
    ],
    sports: [
      { id: 'chess', name: 'Chess', emoji: '♟️' },
      { id: 'rubix-cube', name: 'Rubix Cube', emoji: '🎯' },
      { id: 'yoga', name: 'Yoga', emoji: '🧘' },
      { id: 'sudoku', name: 'Sudoku', emoji: '🔢' },
      { id: 'memory-match', name: 'Memory Match', emoji: '🧠' },
      { id: 'scrabble', name: 'Scrabble', emoji: '📝' },
      { id: 'mastermind', name: 'Mastermind', emoji: '🎯' }
    ],
    life: [
      { id: 'cooking', name: 'Cooking', emoji: '👨‍🍳' },
      { id: 'public-speaking', name: 'Public Speaking', emoji: '🎤' },
      { id: 'leadership', name: 'Leadership', emoji: '👑' },
      { id: 'time-management', name: 'Time Management', emoji: '⏰' },
      { id: 'communication', name: 'Communication', emoji: '💬' },
      { id: 'problem-solving', name: 'Problem Solving', emoji: '🧩' },
      { id: 'meditation', name: 'Meditation', emoji: '😌' },
      { id: 'financial-planning', name: 'Financial Planning', emoji: '💰' }
    ]
  };

  // Initialize from localStorage
  useEffect(() => {
    const savedLearningSkills = JSON.parse(localStorage.getItem('learningSkills') || '[]');
    const savedMentoringSkills = JSON.parse(localStorage.getItem('mentoringSkills') || '[]');
    const savedLearningGoals = JSON.parse(localStorage.getItem('learningGoals') || '[]');
    const savedMentoringGoals = JSON.parse(localStorage.getItem('mentoringGoals') || '[]');
    
    setLearningSkills(savedLearningSkills);
    setMentoringSkills(savedMentoringSkills);
    setLearningGoals(savedLearningGoals);
    setMentoringGoals(savedMentoringGoals);
  }, []);

  // Mock data
  const progressData = {
    learning: { 
      completed: 12, 
      inProgress: learningSkills.length,
      hours: 24,
      streak: 7
    },
    mentoring: { 
      sessions: 8, 
      rating: 4.8,
      learners: 5,
      hours: 16
    }
  };

  const upcomingSessions = [
    { id: 1, title: 'Java Programming', date: 'Today, 10:00 AM', type: 'mentoring', color: '#2ecc71' },
    { id: 2, title: 'React Fundamentals', date: 'Today, 2:00 PM', type: 'learning', color: '#3498db' },
    { id: 3, title: 'Python Workshop', date: 'Tomorrow, 11:00 AM', type: 'mentoring', color: '#2ecc71' }
  ];

  const matches = {
    learning: [
      { id: 1, name: 'Sarah Chen', skills: ['Java', 'Python'], rating: 4.9 },
      { id: 2, name: 'Mike Rodriguez', skills: ['JavaScript', 'Node.js'], rating: 4.7 }
    ],
    mentoring: [
      { id: 1, name: 'Alex Thompson', skills: ['Java Basics'], goals: 'Learn programming fundamentals' },
      { id: 2, name: 'Jessica Wang', skills: ['Web Development'], goals: 'Build portfolio projects' }
    ]
  };

  // Filter matches based on search
  const filteredLearningMatches = matches.learning.filter(match =>
    match.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    match.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredMentoringMatches = matches.mentoring.filter(match =>
    match.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    match.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase())) ||
    match.goals.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handler functions
  const openSkillsSelector = (type) => {
    setSelectorType(type);
    setShowSkillsSelector(true);
  };

  const saveSkills = (selectedSkills) => {
    if (selectorType === 'learning') {
      setLearningSkills(selectedSkills);
      localStorage.setItem('learningSkills', JSON.stringify(selectedSkills));
    } else {
      setMentoringSkills(selectedSkills);
      localStorage.setItem('mentoringSkills', JSON.stringify(selectedSkills));
    }
    setShowSkillsSelector(false);
  };

  const openGoalModal = (type) => {
    setGoalType(type);
    setShowGoalModal(true);
  };

  const addGoal = (goalText) => {
    const newGoal = {
      id: Date.now(),
      text: goalText,
      completed: false,
      createdAt: new Date().toISOString()
    };

    if (goalType === 'learning') {
      const updatedGoals = [...learningGoals, newGoal];
      setLearningGoals(updatedGoals);
      localStorage.setItem('learningGoals', JSON.stringify(updatedGoals));
    } else {
      const updatedGoals = [...mentoringGoals, newGoal];
      setMentoringGoals(updatedGoals);
      localStorage.setItem('mentoringGoals', JSON.stringify(updatedGoals));
    }
    setShowGoalModal(false);
  };

  const toggleGoalCompletion = (goalId, type) => {
    if (type === 'learning') {
      const updatedGoals = learningGoals.map(goal =>
        goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
      );
      setLearningGoals(updatedGoals);
      localStorage.setItem('learningGoals', JSON.stringify(updatedGoals));
    } else {
      const updatedGoals = mentoringGoals.map(goal =>
        goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
      );
      setMentoringGoals(updatedGoals);
      localStorage.setItem('mentoringGoals', JSON.stringify(updatedGoals));
    }
  };

  const deleteGoal = (goalId, type) => {
    if (type === 'learning') {
      const updatedGoals = learningGoals.filter(goal => goal.id !== goalId);
      setLearningGoals(updatedGoals);
      localStorage.setItem('learningGoals', JSON.stringify(updatedGoals));
    } else {
      const updatedGoals = mentoringGoals.filter(goal => goal.id !== goalId);
      setMentoringGoals(updatedGoals);
      localStorage.setItem('mentoringGoals', JSON.stringify(updatedGoals));
    }
  };

  const markNotificationAsRead = (notificationId) => {
    setNotifications(notifications.map(notif =>
      notif.id === notificationId ? { ...notif, read: true } : notif
    ));
  };

  const unreadNotificationsCount = notifications.filter(notif => !notif.read).length;

  // Quick Actions Handlers
  const handleFindMentors = () => {
    alert('Finding the best mentors for your learning goals...');
  };

  const handleFindLearners = () => {
    alert('Finding learners who need your expertise...');
  };

  const handleExploreCommunity = () => {
    alert('Taking you to the community hub...');
  };

  const handleJoinSession = () => {
    alert('Looking for available sessions to join...');
  };

  const handleConnect = (name, type) => {
    alert(`Sending connection request to ${name} for ${type}...`);
  };

  // Modal Components
  const SkillsSelectorModal = () => {
    const [selectedSkills, setSelectedSkills] = useState(
      selectorType === 'learning' ? learningSkills : mentoringSkills
    );
    const [activeCategory, setActiveCategory] = useState('technology');

    const toggleSkill = (skillId) => {
      setSelectedSkills(prev => 
        prev.includes(skillId) 
          ? prev.filter(id => id !== skillId)
          : [...prev, skillId]
      );
    };

    const getTitle = () => {
      return selectorType === 'learning' 
        ? '🎓 Skills I Want to Learn' 
        : '👨‍🏫 Skills I Can Teach';
    };

    return (
      <div className="modal-overlay">
        <div className="modal skills-modal">
          <div className="skills-header">
            <h2>{getTitle()}</h2>
            <p>Select skills from the categories below</p>
            <div className="skills-counter">
              {selectedSkills.length} skill{selectedSkills.length !== 1 ? 's' : ''} selected
            </div>
          </div>

          {selectedSkills.length > 0 && (
            <div className="selected-skills-preview">
              <h3>Selected Skills:</h3>
              <div className="selected-skills-list">
                {selectedSkills.map(skillId => {
                  let skillName = skillId;
                  let skillEmoji = '';
                  
                  Object.values(allSkills).forEach(category => {
                    const skill = category.find(s => s.id === skillId);
                    if (skill) {
                      skillName = skill.name;
                      skillEmoji = skill.emoji;
                    }
                  });
                  
                  return (
                    <span key={skillId} className="selected-skill-tag">
                      {skillEmoji} {skillName}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          <div className="category-tabs">
            {Object.entries(allSkills).map(([key, category]) => (
              <button
                key={key}
                className={`category-tab ${activeCategory === key ? 'active' : ''}`}
                onClick={() => setActiveCategory(key)}
              >
                {key === 'technology' && '💻 Technology'}
                {key === 'creative' && '🎨 Creative Arts'}
                {key === 'sports' && '⚽ Sports & Games'}
                {key === 'life' && '🌟 Life Skills'}
              </button>
            ))}
          </div>

          <div className="skills-grid">
            {allSkills[activeCategory].map(skill => (
              <div
                key={skill.id}
                className={`skill-card ${selectedSkills.includes(skill.id) ? 'selected' : ''}`}
                onClick={() => toggleSkill(skill.id)}
              >
                <div className="skill-emoji">{skill.emoji}</div>
                <div className="skill-name">{skill.name}</div>
                <div className="skill-checkbox">
                  {selectedSkills.includes(skill.id) ? '✓' : '+'}
                </div>
              </div>
            ))}
          </div>

          <div className="modal-actions">
            <button 
              className="btn-secondary"
              onClick={() => setShowSkillsSelector(false)}
            >
              Cancel
            </button>
            <button 
              className="btn-primary"
              onClick={() => saveSkills(selectedSkills)}
            >
              Save Skills
            </button>
          </div>
        </div>
      </div>
    );
  };

  const SessionModal = () => {
    const [sessionTitle, setSessionTitle] = useState('');
    const [selectedSkill, setSelectedSkill] = useState('');
    const [sessionDate, setSessionDate] = useState('');
    const [sessionType, setSessionType] = useState('learning');

    const handleCreateSession = () => {
      if (!sessionTitle || !selectedSkill || !sessionDate) {
        alert('Please fill in all fields');
        return;
      }
      alert(`Session "${sessionTitle}" created for ${sessionDate}`);
      setShowSessionModal(false);
      setSessionTitle('');
      setSelectedSkill('');
      setSessionDate('');
    };

    const availableSkills = [...new Set([...learningSkills, ...mentoringSkills])];

    return (
      <div className="modal-overlay">
        <div className="modal">
          <h2>Create New Session</h2>
          <div className="form-group">
            <label>Session Title</label>
            <input
              type="text"
              value={sessionTitle}
              onChange={(e) => setSessionTitle(e.target.value)}
              placeholder="e.g., Java Basics Tutorial"
            />
          </div>
          <div className="form-group">
            <label>Session Type</label>
            <select value={sessionType} onChange={(e) => setSessionType(e.target.value)}>
              <option value="learning">🎓 Learning Session</option>
              <option value="mentoring">👨‍🏫 Mentoring Session</option>
            </select>
          </div>
          <div className="form-group">
            <label>Skill Focus</label>
            <select value={selectedSkill} onChange={(e) => setSelectedSkill(e.target.value)}>
              <option value="">Select a skill</option>
              {availableSkills.map(skillId => {
                const skill = Object.values(allSkills).flat().find(s => s.id === skillId);
                return skill ? (
                  <option key={skill.id} value={skill.id}>
                    {skill.emoji} {skill.name}
                  </option>
                ) : null;
              })}
            </select>
          </div>
          <div className="form-group">
            <label>Date & Time</label>
            <input
              type="datetime-local"
              value={sessionDate}
              onChange={(e) => setSessionDate(e.target.value)}
            />
          </div>
          <div className="modal-actions">
            <button className="btn-secondary" onClick={() => setShowSessionModal(false)}>
              Cancel
            </button>
            <button className="btn-primary" onClick={handleCreateSession}>
              Create Session
            </button>
          </div>
        </div>
      </div>
    );
  };

  const GoalModal = () => {
    const [goalText, setGoalText] = useState('');

    const handleAddGoal = () => {
      if (!goalText.trim()) {
        alert('Please enter a goal');
        return;
      }
      addGoal(goalText);
      setGoalText('');
    };

    const getPlaceholder = () => {
      return goalType === 'learning' 
        ? 'e.g., Learn React in 30 days'
        : 'e.g., Mentor 5 learners this month';
    };

    return (
      <div className="modal-overlay">
        <div className="modal">
          <h2>Set New {goalType === 'learning' ? 'Learning' : 'Mentoring'} Goal</h2>
          <div className="form-group">
            <label>Goal Description</label>
            <textarea
              value={goalText}
              onChange={(e) => setGoalText(e.target.value)}
              placeholder={getPlaceholder()}
              rows="3"
            />
          </div>
          <div className="modal-actions">
            <button className="btn-secondary" onClick={() => setShowGoalModal(false)}>
              Cancel
            </button>
            <button className="btn-primary" onClick={handleAddGoal}>
              Add Goal
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard-container">
      {showSkillsSelector && <SkillsSelectorModal />}
      {showSessionModal && <SessionModal />}
      {showGoalModal && <GoalModal />}

      {/* Header with Notifications */}
      <div className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>Welcome to Your Dashboard!</h1>
            <p>You're all set up and ready to start your SkillBridge journey.</p>
          </div>
          <div className="notification-bell">
            <button className="notification-btn">
              🔔 {unreadNotificationsCount > 0 && (
                <span className="notification-badge">{unreadNotificationsCount}</span>
              )}
            </button>
            {unreadNotificationsCount > 0 && (
              <div className="notification-dropdown">
                <h4>Notifications</h4>
                {notifications.filter(notif => !notif.read).map(notif => (
                  <div key={notif.id} className="notification-item">
                    <span>{notif.message}</span>
                    <button onClick={() => markNotificationAsRead(notif.id)}>×</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Role Toggle */}
      <div className="role-toggle-section">
        <h3>I'm here to:</h3>
        <div className="role-toggle">
          <button 
            className={`toggle-btn ${activeRole === 'learning' ? 'active' : ''}`}
            onClick={() => setActiveRole('learning')}
          >
            🎓 Learn
          </button>
          <button 
            className={`toggle-btn ${activeRole === 'mentoring' ? 'active' : ''}`}
            onClick={() => setActiveRole('mentoring')}
          >
            👨‍🏫 Teach
          </button>
          <button 
            className={`toggle-btn ${activeRole === 'both' ? 'active' : ''}`}
            onClick={() => setActiveRole('both')}
          >
            🔄 Both
          </button>
        </div>
      </div>

      {/* Dual Profile Section */}
      <div className="dual-profile-section">
        <div className="profile-column learning-profile">
          <div className="profile-header">
            <h3>🎓 Learning Profile</h3>
            <button 
              className="edit-skills-btn"
              onClick={() => openSkillsSelector('learning')}
            >
              Edit Skills
            </button>
          </div>
          <div className="skills-list">
            {learningSkills.length > 0 ? (
              learningSkills.map(skillId => {
                const skill = Object.values(allSkills).flat().find(s => s.id === skillId);
                return skill ? (
                  <span key={skill.id} className="skill-badge learning-badge">
                    {skill.emoji} {skill.name}
                  </span>
                ) : null;
              })
            ) : (
              <p className="no-skills">No learning skills selected</p>
            )}
          </div>
          
          {/* Learning Goals */}
          <div className="goals-section">
            <div className="goals-header">
              <h4>Learning Goals</h4>
              <button className="btn-small" onClick={() => openGoalModal('learning')}>
                + Add Goal
              </button>
            </div>
            {learningGoals.length > 0 ? (
              <div className="goals-list">
                {learningGoals.map(goal => (
                  <div key={goal.id} className={`goal-item ${goal.completed ? 'completed' : ''}`}>
                    <input
                      type="checkbox"
                      checked={goal.completed}
                      onChange={() => toggleGoalCompletion(goal.id, 'learning')}
                    />
                    <span className="goal-text">{goal.text}</span>
                    <button 
                      className="delete-goal"
                      onClick={() => deleteGoal(goal.id, 'learning')}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-goals">No goals set yet</p>
            )}
          </div>

          <div className="profile-stats">
            <div className="stat">
              <span className="stat-number">{progressData.learning.inProgress}</span>
              <span className="stat-label">Skills Learning</span>
            </div>
            <div className="stat">
              <span className="stat-number">{progressData.learning.completed}</span>
              <span className="stat-label">Sessions Completed</span>
            </div>
          </div>
        </div>

        <div className="profile-column mentoring-profile">
          <div className="profile-header">
            <h3>👨‍🏫 Mentoring Profile</h3>
            <button 
              className="edit-skills-btn"
              onClick={() => openSkillsSelector('mentoring')}
            >
              Edit Skills
            </button>
          </div>
          <div className="skills-list">
            {mentoringSkills.length > 0 ? (
              mentoringSkills.map(skillId => {
                const skill = Object.values(allSkills).flat().find(s => s.id === skillId);
                return skill ? (
                  <span key={skill.id} className="skill-badge mentoring-badge">
                    {skill.emoji} {skill.name}
                  </span>
                ) : null;
              })
            ) : (
              <p className="no-skills">No mentoring skills selected</p>
            )}
          </div>
          
          {/* Mentoring Goals */}
          <div className="goals-section">
            <div className="goals-header">
              <h4>Mentoring Goals</h4>
              <button className="btn-small" onClick={() => openGoalModal('mentoring')}>
                + Add Goal
              </button>
            </div>
            {mentoringGoals.length > 0 ? (
              <div className="goals-list">
                {mentoringGoals.map(goal => (
                  <div key={goal.id} className={`goal-item ${goal.completed ? 'completed' : ''}`}>
                    <input
                      type="checkbox"
                      checked={goal.completed}
                      onChange={() => toggleGoalCompletion(goal.id, 'mentoring')}
                    />
                    <span className="goal-text">{goal.text}</span>
                    <button 
                      className="delete-goal"
                      onClick={() => deleteGoal(goal.id, 'mentoring')}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-goals">No goals set yet</p>
            )}
          </div>

          <div className="profile-stats">
            <div className="stat">
              <span className="stat-number">{progressData.mentoring.learners}</span>
              <span className="stat-label">Learners Helped</span>
            </div>
            <div className="stat">
              <span className="stat-number">{progressData.mentoring.rating}</span>
              <span className="stat-label">Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="actions-section">
        <h3>Quick Actions</h3>
        <div className="action-buttons-grid">
          {(activeRole === 'learning' || activeRole === 'both') && (
            <button className="btn-primary" onClick={handleFindMentors}>
              Find Mentors
            </button>
          )}
          
          {(activeRole === 'mentoring' || activeRole === 'both') && (
            <button className="btn-primary" onClick={handleFindLearners}>
              Find Learners
            </button>
          )}
          
          <button className="btn-secondary" onClick={handleExploreCommunity}>
            Explore Community
          </button>
          
          <button className="btn-secondary" onClick={() => setShowSessionModal(true)}>
            Create Session
          </button>

          <button className="btn-secondary" onClick={handleJoinSession}>
            Join Session
          </button>
        </div>
      </div>

      {/* Upcoming Sessions */}
      <div className="sessions-section">
        <h3>📅 Upcoming Sessions</h3>
        <div className="sessions-list">
          {upcomingSessions.map(session => (
            <div key={session.id} className={`session-card ${session.type}`}>
              <div className="session-color" style={{backgroundColor: session.color}}></div>
              <div className="session-info">
                <h4>{session.title}</h4>
                <p>{session.date}</p>
                <span className="session-type">{session.type === 'learning' ? '🎓 Learning' : '👨‍🏫 Mentoring'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Search Filter */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search mentors or learners by name, skills..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Matches Section */}
      {(activeRole === 'learning' || activeRole === 'both') && (
        <div className="matches-section">
          <h3>💡 Recommended Mentors</h3>
          <div className="matches-grid">
            {filteredLearningMatches.length > 0 ? (
              filteredLearningMatches.map(match => (
                <div key={match.id} className="match-card">
                  <h4>{match.name}</h4>
                  <div className="match-skills">
                    {match.skills.map(skill => (
                      <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                  <div className="match-rating">⭐ {match.rating}</div>
                  <button className="btn-small" onClick={() => handleConnect(match.name, 'learning')}>
                    Connect
                  </button>
                </div>
              ))
            ) : (
              <p className="no-matches">No mentors found matching your search</p>
            )}
          </div>
        </div>
      )}

      {(activeRole === 'mentoring' || activeRole === 'both') && (
        <div className="matches-section">
          <h3>👥 Potential Learners</h3>
          <div className="matches-grid">
            {filteredMentoringMatches.length > 0 ? (
              filteredMentoringMatches.map(match => (
                <div key={match.id} className="match-card">
                  <h4>{match.name}</h4>
                  <div className="match-skills">
                    {match.skills.map(skill => (
                      <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                  <p className="match-goal">{match.goals}</p>
                  <button className="btn-small" onClick={() => handleConnect(match.name, 'mentoring')}>
                    Connect
                  </button>
                </div>
              ))
            ) : (
              <p className="no-matches">No learners found matching your search</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;