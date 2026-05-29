import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isLogin) {
      console.log('Logging in with:', formData);
      navigate('/role-selection');
    } else {
      if (formData.password !== formData.confirmPassword) {
        alert("Passwords don't match!");
        return;
      }
      console.log('Signing up with:', formData);
      navigate('/role-selection');
    }
  };

  const handleGoogleAuth = () => {
    console.log('Continue with Google');
    navigate('/role-selection');
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '1rem'
    }}>
      <div style={{ 
        background: 'white', 
        padding: '2.5rem', 
        borderRadius: '16px', 
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <h1 style={{ color: '#333', textAlign: 'center', marginBottom: '0.5rem' }}>
          {isLogin ? 'Welcome Back!' : 'Create Account'}
        </h1>
        <p style={{ color: '#666', textAlign: 'center', marginBottom: '2rem' }}>
          {isLogin ? 'Sign in to your account' : 'Sign up for a new account'}
        </p>
        
        <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500' }}>Email*</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              style={{ width: '100%', padding: '0.75rem', border: '2px solid #e0e0e0', borderRadius: '8px' }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500' }}>Password*</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              style={{ width: '100%', padding: '0.75rem', border: '2px solid #e0e0e0', borderRadius: '8px' }}
            />
          </div>

          {!isLogin && (
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500' }}>Confirm Password*</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
                style={{ width: '100%', padding: '0.75rem', border: '2px solid #e0e0e0', borderRadius: '8px' }}
              />
            </div>
          )}

          <button type="submit" style={{ 
            background: '#007bff', 
            color: 'white', 
            border: 'none', 
            padding: '0.75rem', 
            borderRadius: '8px', 
            cursor: 'pointer',
            width: '100%',
            fontSize: '1rem',
            fontWeight: '500'
          }}>
            {isLogin ? 'SIGN IN' : 'SIGN UP'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', margin: '1.5rem 0', color: '#666' }}>
          <div style={{ flex: 1, borderBottom: '1px solid #e0e0e0' }}></div>
          <span style={{ padding: '0 1rem', fontSize: '0.9rem' }}>OR</span>
          <div style={{ flex: 1, borderBottom: '1px solid #e0e0e0' }}></div>
        </div>

        <button onClick={handleGoogleAuth} style={{ 
          width: '100%',
          background: 'white',
          color: '#333',
          border: '2px solid #e0e0e0',
          padding: '0.75rem',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: '500'
        }}>
          CONTINUE WITH GOOGLE
        </button>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
          {isLogin ? "DON'T HAVE AN ACCOUNT? " : "ALREADY HAVE AN ACCOUNT? "}
          <span 
            onClick={() => setIsLogin(!isLogin)}
            style={{ color: '#007bff', cursor: 'pointer', fontWeight: '500', textDecoration: 'underline' }}
          >
            {isLogin ? 'SIGN UP' : 'SIGN IN'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Auth;