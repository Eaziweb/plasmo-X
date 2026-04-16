// components/Login.jsx
import React, { useState, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'; // Import Context
import '../../styles/auth.css';
import api from "../../utils/api";

function Login() {
  const { role } = useParams();
  const navigate = useNavigate();
  const { login } = useAuth(); // Use context login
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
      // Use API utility
      const response = await api.post('/auth/login', {
        email: formData.email,
        password: formData.password,
        role,
      });

      const data = response.data;

      // Use context to handle login state
      await login(data.token, role);
      localStorage.setItem('userId', data.user.id);
      
      // Redirect
      navigate(`/${role}/home`);
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || 'Login failed';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const getRoleLabel = () => {
    const labels = {
      user: 'User',
      pharmacist: 'Pharmacist',
      chemist: 'Chemist',
      agent: 'Agent',
    };
    return labels[role] || 'User';
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-header">
          <h1 className="auth-title">PLASMO</h1>
          <p className="auth-subtitle">Login as {getRoleLabel()}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Email *</label>
            <input type="email" name="email" className="form-input" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Password *</label>
            <input type="password" name="password" className="form-input" placeholder="Enter your password" value={formData.password} onChange={handleChange} required />
          </div>

          {error && <div className="form-error">{error}</div>}

          <button type="submit" className="form-button" disabled={loading}>
            {loading ? 'Logging in...' : 'Log In'}
          </button>

          <div className="auth-footer">
            <p>Don&apos;t have an account? <Link to={`/signup/${role}`} className="auth-link">Sign up</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;