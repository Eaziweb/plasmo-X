import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import '../../styles/auth.css';

const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT',
  'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi',
  'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo',
  'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
];

export default function SignUp() {
  const { role } = useParams();
  const navigate = useNavigate();
  const { login } = useAuth(); 
  
  // Validate role from URL
  const allowedRoles = ['user', 'pharmacist', 'chemist', 'agent'];
  const isValidRole = allowedRoles.includes(role);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    location: '',
    licenseNumber: '',
    pharmacyName: '',
  });

  // Early return if URL has an invalid role
  if (!isValidRole) {
    return (
      <div className="auth-container">
        <div className="auth-wrapper">
          <div className="auth-header">
            <h1 className="auth-title">Invalid Link</h1>
            <p className="auth-subtitle">The role "{role}" is not recognized.</p>
          </div>
          <Link to="/signup" className="form-button" style={{ textAlign: 'center', display: 'block', textDecoration: 'none' }}>
            Go Back
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Form Validation
    if (!formData.name || !formData.email || !formData.password || !formData.phone) {
      setError('Please fill in all required fields');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    // Require location for commercial/field roles
    if ((role === 'pharmacist' || role === 'chemist' || role === 'agent') && !formData.location) {
      setError('Location is required for this role');
      return;
    }
    // Require pharmacy specific fields
    if (role === 'pharmacist' && !formData.pharmacyName) {
      setError('Pharmacy name is required');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/auth/signup', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        location: formData.location || '',
        role,
        licenseNumber: formData.licenseNumber || undefined,
        pharmacyName: formData.pharmacyName || undefined,
      });

      const { token, user } = response.data;
      
      login(token, user); 
      navigate(`/${user.role}/home`);
      
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || 'Signup failed';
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
      agent: 'Agent' 
    };
    return labels[role] || 'User';
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-header">
          <h1 className="auth-title">PlasmoX</h1>
          <p className="auth-subtitle">Create Account as {getRoleLabel()}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              name="name"
              className="form-input"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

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
            <label className="form-label">Phone Number *</label>
            <input
              type="tel"
              name="phone"
              className="form-input"
              placeholder="+234 (0) 123 456 7890"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          {/* Conditional Pharmacy Fields */}
          {role === 'pharmacist' && (
            <>
              <div className="form-group">
                <label className="form-label">Pharmacy Name *</label>
                <input
                  type="text"
                  name="pharmacyName"
                  className="form-input"
                  placeholder="Enter pharmacy name"
                  value={formData.pharmacyName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">License Number</label>
                <input
                  type="text"
                  name="licenseNumber"
                  className="form-input"
                  placeholder="Enter pharmacy license number"
                  value={formData.licenseNumber}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          {/* Location field for specific roles */}
          {(role === 'pharmacist' || role === 'chemist' || role === 'agent') && (
            <div className="form-group">
              <label className="form-label">Location / State *</label>
              <select
                name="location"
                className="form-select"
                value={formData.location}
                onChange={handleChange}
                required
              >
                <option value="">Select a state</option>
                {NIGERIAN_STATES.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Password *</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="Enter password (min 6 characters)"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password *</label>
            <input
              type="password"
              name="confirmPassword"
              className="form-input"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {error && <div className="form-error">{error}</div>}

          <button type="submit" className="form-button" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

          <div className="auth-footer">
            <p>Already have an account? <Link to={`/login/${role}`} className="auth-link">Log in</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
}