import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Pill, FlaskConical, CircleUserRound } from 'lucide-react'; // Real Icons
import styles from '../../styles/SignUpRole.module.css'; 

function SignUpRole() {
  const navigate = useNavigate();

  const roles = [
    {
      id: 'user',
      label: 'User',
      icon: <User size={24} />,
      description: 'Track your malaria medication',
    },
    {
      id: 'pharmacist',
      label: 'Pharmacist',
      icon: <Pill size={24} />,
      description: 'Manage pharmacy inventory',
    },
    {
      id: 'chemist',
      label: 'Chemist',
      icon: <FlaskConical size={24} />,
      description: 'Manage chemist store',
    },
    {
      id: 'agent',
      label: 'Agent',
      icon: <CircleUserRound size={24} />,
      description: 'Community health agent',
    },
  ];

  return (
    <div className={styles.authContainer}>
      <div className={styles.authWrapper}>
        <div className={styles.authHeader}>
          <h1 className={styles.authTitle}>PlasmoX</h1>
          <p className={styles.authSubtitle}>Healthcare Management System</p>
        </div>

        <div className={styles.authContent}>
          <h2 className={styles.formHeading}>Choose your role</h2>
          <p className={styles.formSubtext}>Select how you will be using the platform</p>

          <div className={styles.roleGrid}>
            {roles.map((role) => (
              <button
                key={role.id}
                className={styles.roleCard}
                onClick={() => navigate(`/signup/${role.id}`)}
              >
                <div className={styles.roleIcon}>{role.icon}</div>
                <div className={styles.roleTextWrapper}>
                  <div className={styles.roleLabel}>{role.label}</div>
                  <div className={styles.roleDescription}>{role.description}</div>
                </div>
              </button>
            ))}
          </div>

          <div className={styles.authFooter}>
            <p>
              Already have an account?{' '}
              <Link to="/login/user" className={styles.authLink}>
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