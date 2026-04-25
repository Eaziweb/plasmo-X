// pages/Login.js (Assuming path)
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import '../../styles/auth.css';

export default function Login() {
  const { role } = useParams();
  const navigate = useNavigate();
  
  // FIXED: Destructure 'login' instead of 'setAuth'
  const { login } = useAuth(); 
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/auth/login', {
        email: formData.email,
        password: formData.password,
        role,
      });

      const { token, user } = response.data;
      
      // FIXED: Delegate state and storage to Context
      login(token, user); 
      
      navigate(`/${user.role}/home`);
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || 'Login failed';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const getRoleLabel = () => {
    const labels = { user: 'User', pharmacist: 'Pharmacist', chemist: 'Chemist' };
    return labels[role] || 'User';
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-header">
          <h1 className="auth-title">PlasmoX</h1>
          <p className="auth-subtitle">Login as {getRoleLabel()}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Email *</label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password *</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && <div className="form-error">{error}</div>}

          <button type="submit" className="form-button" disabled={loading}>
            {loading ? 'Logging in...' : 'Log In'}
          </button>

          <div className="auth-footer">
            <p>Don't have an account? <Link to={`/signup/${role}`} className="auth-link">Sign up</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
}