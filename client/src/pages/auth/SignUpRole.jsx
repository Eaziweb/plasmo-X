import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/signUpRole.css';

function SignUpRole() {
  const navigate = useNavigate();

  const roles = [
    {
      id: 'user',
      label: 'User',
      icon: '👤',
      description: 'Track your malaria medication',
    },
    {
      id: 'pharmacist',
      label: 'Pharmacist',
      icon: '💊',
      description: 'Manage pharmacy inventory',
    },
    {
      id: 'chemist',
      label: 'Chemist',
      icon: '🧪',
      description: 'Manage chemist store',
    },
    {
      id: 'agent',
      label: 'Agent',
      icon: '👨‍💼',
      description: 'Community health agent',
    },
  ];

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-header">
          <h1 className="auth-title">PLASMOX</h1>
          <p className="auth-subtitle">Malaria Medication Tracker</p>
        </div>

        <div className="auth-content">
          <h2 className="form-heading">Sign Up As</h2>

          <div className="role-grid">
            {roles.map((role) => (
              <button
                key={role.id}
                className="role-card"
                onClick={() => navigate(`/signup/${role.id}`)}
              >
                <div className="role-icon">{role.icon}</div>
                <div className="role-label">{role.label}</div>
                <div className="role-description">{role.description}</div>
              </button>
            ))}
          </div>

          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <Link to="/login/user" className="auth-link">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUpRole;
