import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Auth from './pages/Auth';
import RoleSelection from './pages/RoleSelection';
import SkillsSelection from './pages/SkillsSelection';
import Onboarding from './pages/Onboarding';
import LearnerDashboard from './pages/LearnerDashboard';
import MentorSetup from './pages/MentorSetup';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Auth />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/login" element={<Auth />} /> {/* ← ADD THIS LINE */}
          <Route path="/role-selection" element={<RoleSelection />} />
          <Route path="/skills-selection" element={<SkillsSelection />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/learner" element={<LearnerDashboard />} />
          <Route path="/mentor-setup" element={<MentorSetup />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;