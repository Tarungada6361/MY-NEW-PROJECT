import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS } from '../config/apiConfig';
import './LoginPage.css';

/**
 * Login Page Component
 * Handles user authentication with login and signup functionality
 */
function LoginPage() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Redirect to age selection if already logged in
      navigate('/choose-path', { replace: true });
    }
  }, [navigate]);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userPath: 'teenager'
  });

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
    setSuccess('');
  };

  // Validate email format
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Validate inputs
      if (!formData.email || !formData.password) {
        setError('Please fill in all fields');
        setLoading(false);
        return;
      }

      if (!validateEmail(formData.email)) {
        setError('Please enter a valid email address');
        setLoading(false);
        return;
      }

      // Call backend login API
      const response = await fetch(API_ENDPOINTS.LOGIN, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        // If user not found, show signup option
        if (response.status === 401) {
          setError('Email not found. Would you like to sign up instead?');
          setIsSignup(true);
        } else {
          setError(data.message || 'Login failed. Please try again.');
        }
        setLoading(false);
        return;
      }

      // Store token
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      setSuccess('Login successful! Redirecting...');
      
      // Redirect to age selection after 1 second
      setTimeout(() => {
        navigate('/choose-path');
      }, 1000);
    } catch (err) {
      setError('Connection error. Please check if the backend server is running.');
      console.error('Login error:', err);
      setLoading(false);
    }
  };

  // Handle signup
  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Validate inputs
      if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
        setError('Please fill in all fields');
        setLoading(false);
        return;
      }

      if (!validateEmail(formData.email)) {
        setError('Please enter a valid email address');
        setLoading(false);
        return;
      }

      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters long');
        setLoading(false);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }

      // Call backend signup API
      const response = await fetch(API_ENDPOINTS.REGISTER, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          userPath: formData.userPath
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Signup failed. Please try again.');
        setLoading(false);
        return;
      }

      // Store token
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      setSuccess('Account created successfully! Redirecting...');
      
      // Redirect to path selection after 1 second
      setTimeout(() => {
        navigate('/choose-path');
      }, 1000);
    } catch (err) {
      setError('Connection error. Please check if the backend server is running.');
      console.error('Signup error:', err);
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Header */}
        <div className="login-header">
          <div className="login-icon">📚</div>
          <h1 className="login-title">Samvidhan Gyan</h1>
          <p className="login-subtitle">
            {isSignup ? 'Create your account' : 'Welcome back'}
          </p>
        </div>

        {/* Alert Messages */}
        {error && (
          <div className="alert alert-error">
            <span className="alert-icon">⚠️</span>
            <span className="alert-text">{error}</span>
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            <span className="alert-icon">✓</span>
            <span className="alert-text">{success}</span>
          </div>
        )}

        {/* Form */}
        <form className="login-form" onSubmit={isSignup ? handleSignup : handleLogin}>
          {/* Name field (Signup only) */}
          {isSignup && (
            <div className="form-group">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>
          )}

          {/* Email field */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange}
              disabled={loading}
            />
          </div>

          {/* Password field */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleInputChange}
              disabled={loading}
            />
          </div>

          {/* Confirm Password field (Signup only) */}
          {isSignup && (
            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className="form-input"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>
          )}

          {/* User Path Selection (Signup only) */}
          {isSignup && (
            <div className="form-group">
              <label htmlFor="userPath" className="form-label">Choose Your Path</label>
              <select
                id="userPath"
                name="userPath"
                className="form-input"
                value={formData.userPath}
                onChange={handleInputChange}
                disabled={loading}
              >
                <option value="teenager">Teenager (13-19 years)</option>
                <option value="youth">Youth (20-35 years)</option>
                <option value="senior_citizen">Senior Citizen (35+ years)</option>
              </select>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                {isSignup ? 'Creating Account...' : 'Logging in...'}
              </>
            ) : (
              isSignup ? 'Create Account' : 'Login'
            )}
          </button>
        </form>

        {/* Toggle between Login and Signup */}
        <div className="form-footer">
          <p className="toggle-text">
            {isSignup ? "Already have an account?" : "Don't have an account?"}
            <button
              type="button"
              className="toggle-button"
              onClick={() => {
                setIsSignup(!isSignup);
                setFormData({
                  name: '',
                  email: '',
                  password: '',
                  confirmPassword: '',
                  userPath: 'teenager'
                });
                setError('');
                setSuccess('');
              }}
              disabled={loading}
            >
              {isSignup ? 'Login here' : 'Sign up here'}
            </button>
          </p>
        </div>

        {/* Footer Info */}
        <div className="login-footer">
          <p className="footer-text">
            Learn about the Indian Constitution through interactive content tailored to your age group.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
