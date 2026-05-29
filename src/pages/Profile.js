// src/pages/Profile.js
import React, { useState } from "react";
import { Paper, Typography, TextField, Button, Box, Chip, Stack, Alert, Snackbar } from "@mui/material";

function Profile() {
  const [profile, setProfile] = useState({
    name: "Henna Siri",
    bio: "",
    location: "Hyderabad", 
    skills: ["Analysed coding"],
    role: "both",
    linkedin: ""
  });
  const [newSkill, setNewSkill] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const handleAddSkill = () => {
    if (newSkill.trim() && !profile.skills.includes(newSkill.trim())) {
      setProfile(prev => ({ ...prev, skills: [...prev.skills, newSkill.trim()] }));
      setNewSkill("");
    }
  };

  const handleRoleSelect = (role) => {
    setProfile(prev => ({ ...prev, role }));
  };

  const handleSaveProfile = () => {
    setShowAlert(true);
  };

  // Show LinkedIn field for both 'mentor' and 'both' roles
  const showLinkedInField = profile.role === 'mentor' || profile.role === 'both';

  return (
    <Box sx={{ 
      maxWidth: 600, 
      mx: 'auto', 
      p: 3, 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
      minHeight: '100vh' 
    }}>
      
      {/* Navigation Bar */}
      <Paper sx={{ 
        p: 2, 
        mb: 3, 
        background: 'white', 
        borderRadius: 3,
        display: 'flex',
        justifyContent: 'center',
        gap: 3
      }}>
        <Button sx={{ color: '#667eea' }}>LOGIN</Button>
        <Button sx={{ color: '#667eea', fontWeight: 'bold', borderBottom: '2px solid #667eea' }}>PROFILE</Button>
        <Button sx={{ color: '#667eea' }}>MATCHING</Button>
      </Paper>

      {/* Header */}
      <Paper sx={{ 
        p: 3, 
        mb: 3, 
        background: 'white', 
        borderRadius: 3, 
        textAlign: 'center' 
      }}>
        <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 'bold' }}>
          🎯 Your Profile
        </Typography>
      </Paper>

      <Paper sx={{ 
        p: 3, 
        background: 'white', 
        borderRadius: 3 
      }}>
        <Stack spacing={3}>
          {/* Personal Info */}
          <TextField 
            fullWidth 
            label="👤 Full Name" 
            variant="outlined" 
            value={profile.name}
            onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
          />
          <TextField 
            fullWidth 
            label="📍 Location" 
            variant="outlined" 
            value={profile.location}
            onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
          />
          <TextField 
            fullWidth 
            label="📖 Bio" 
            multiline 
            rows={3} 
            variant="outlined"
            value={profile.bio}
            onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
            placeholder="Tell us about yourself..."
          />

          {/* Role Selection */}
          <Box>
            <Typography variant="h6" sx={{ color: '#667eea', mb: 1, fontWeight: 'bold' }}>
              I am a:
            </Typography>
            <Stack direction="row" spacing={1}>
              {[
                { label: '🎓 LEARNER', value: 'learner' },
                { label: '👨‍🏫 MENTOR', value: 'mentor' },
                { label: '🔄 BOTH', value: 'both' }
              ].map((role) => (
                <Button 
                  key={role.value}
                  variant={profile.role === role.value ? "contained" : "outlined"}
                  onClick={() => handleRoleSelect(role.value)}
                  sx={{ 
                    borderColor: '#667eea', 
                    color: profile.role === role.value ? 'white' : '#667eea',
                    bgcolor: profile.role === role.value ? '#667eea' : 'transparent',
                    '&:hover': { bgcolor: '#667eea', color: 'white' }
                  }}
                >
                  {role.label}
                </Button>
              ))}
            </Stack>
          </Box>

          {/* LinkedIn Profile (for mentor and both) */}
          {showLinkedInField && (
            <TextField 
              fullWidth 
              label="🔗 LinkedIn Profile URL" 
              variant="outlined"
              placeholder="https://linkedin.com/in/yourprofile"
              value={profile.linkedin}
              onChange={(e) => setProfile(prev => ({ ...prev, linkedin: e.target.value }))}
            />
          )}

          {/* Skills */}
          <Box>
            <Typography variant="h6" sx={{ color: '#667eea', mb: 1, fontWeight: 'bold' }}>
              💡 Skills
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
              <TextField 
                size="small" 
                placeholder="Add skill..." 
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                sx={{ flex: 1 }}
              />
              <Button 
                variant="contained" 
                onClick={handleAddSkill}
                sx={{ bgcolor: '#ff6b6b', '&:hover': { bgcolor: '#ff5252' } }}
              >
                Add
              </Button>
            </Stack>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {profile.skills.map((skill, index) => (
                <Chip
                  key={index}
                  label={skill}
                  onDelete={() => setProfile(prev => ({ 
                    ...prev, 
                    skills: prev.skills.filter(s => s !== skill) 
                  }))}
                  sx={{ bgcolor: '#4ecdc4', color: 'white' }}
                />
              ))}
            </Box>
          </Box>

          {/* Save Button */}
          <Button 
            variant="contained" 
            size="large"
            onClick={handleSaveProfile}
            sx={{ 
              bgcolor: '#667eea', 
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 'bold',
              '&:hover': { bgcolor: '#5a6fd8' }
            }}
          >
            💾 SAVE PROFILE
          </Button>
        </Stack>
      </Paper>

      {/* Success Alert */}
      <Snackbar 
        open={showAlert} 
        autoHideDuration={3000} 
        onClose={() => setShowAlert(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert 
          severity="success" 
          onClose={() => setShowAlert(false)}
          sx={{ width: '100%' }}
        >
          ✅ Profile saved successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Profile;