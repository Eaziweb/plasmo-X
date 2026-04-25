import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import '../../styles/agent.css';


export default function AgentSettings() {
  const { user, logout } = useAuth();
  const [agentProfile, setAgentProfile] = useState({
    name: user?.name || 'Agent Name',
    region: 'Lagos State',
    phoneNumber: '+234 80 1234 5678',
    email: 'agent@plasmo.com',
    yearsExperience: '3',
    trainingCertificates: 'Certified Health Extension Worker',
    monthlyTarget: 50
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(agentProfile);

  const handleSave = () => {
    setAgentProfile(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(agentProfile);
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <div className="agent-settings-container">
      {/* Header */}
      <header className="agent-settings-header">
        <h1>Settings</h1>
        <p>Manage your agent profile and preferences</p>
      </header>

      {/* Profile Section */}
      <section className="agent-settings-section">
        <div className="agent-settings-card">
          <div className="agent-section-header">
            <h2>Agent Profile</h2>
            {!isEditing && (
              <button className="agent-btn-edit" onClick={() => setIsEditing(true)}>
                Edit Profile
              </button>
            )}
          </div>

          {isEditing ? (
            <form className="agent-settings-form">
              <div className="agent-form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  value={editData.name}
                  onChange={(e) => setEditData({...editData, name: e.target.value})}
                />
              </div>

              <div className="agent-form-group">
                <label>Assigned Region</label>
                <input 
                  type="text" 
                  value={editData.region}
                  onChange={(e) => setEditData({...editData, region: e.target.value})}
                />
              </div>

              <div className="agent-form-group">
                <label>Phone Number</label>
                <input 
                  type="tel" 
                  value={editData.phoneNumber}
                  onChange={(e) => setEditData({...editData, phoneNumber: e.target.value})}
                />
              </div>

              <div className="agent-form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  value={editData.email}
                  onChange={(e) => setEditData({...editData, email: e.target.value})}
                />
              </div>

              <div className="agent-form-group">
                <label>Years of Experience</label>
                <input 
                  type="number" 
                  value={editData.yearsExperience}
                  onChange={(e) => setEditData({...editData, yearsExperience: e.target.value})}
                />
              </div>

              <div className="agent-form-group">
                <label>Training Certificates</label>
                <input 
                  type="text" 
                  value={editData.trainingCertificates}
                  onChange={(e) => setEditData({...editData, trainingCertificates: e.target.value})}
                />
              </div>

              <div className="agent-form-group">
                <label>Monthly Task Target</label>
                <input 
                  type="number" 
                  value={editData.monthlyTarget}
                  onChange={(e) => setEditData({...editData, monthlyTarget: e.target.value})}
                />
              </div>

              <div className="agent-form-actions">
                <button type="button" className="agent-btn-save" onClick={handleSave}>
                  Save Changes
                </button>
                <button type="button" className="agent-btn-cancel" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="agent-profile-view">
              <div className="agent-profile-item">
                <span className="agent-profile-label">Full Name</span>
                <span className="agent-profile-value">{agentProfile.name}</span>
              </div>
              <div className="agent-profile-item">
                <span className="agent-profile-label">Assigned Region</span>
                <span className="agent-profile-value">{agentProfile.region}</span>
              </div>
              <div className="agent-profile-item">
                <span className="agent-profile-label">Phone Number</span>
                <span className="agent-profile-value">{agentProfile.phoneNumber}</span>
              </div>
              <div className="agent-profile-item">
                <span className="agent-profile-label">Email Address</span>
                <span className="agent-profile-value">{agentProfile.email}</span>
              </div>
              <div className="agent-profile-item">
                <span className="agent-profile-label">Years of Experience</span>
                <span className="agent-profile-value">{agentProfile.yearsExperience} years</span>
              </div>
              <div className="agent-profile-item">
                <span className="agent-profile-label">Training Certificates</span>
                <span className="agent-profile-value">{agentProfile.trainingCertificates}</span>
              </div>
              <div className="agent-profile-item">
                <span className="agent-profile-label">Monthly Task Target</span>
                <span className="agent-profile-value">{agentProfile.monthlyTarget} tasks</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Preferences */}
      <section className="agent-settings-section">
        <div className="agent-settings-card">
          <h2>Preferences</h2>
          <div className="agent-preference-group">
            <div className="agent-preference-item">
              <div className="agent-pref-content">
                <p className="agent-pref-title">Notifications</p>
                <p className="agent-pref-desc">Receive task reminders and updates</p>
              </div>
              <input type="checkbox" defaultChecked className="agent-pref-toggle" />
            </div>
            <div className="agent-preference-item">
              <div className="agent-pref-content">
                <p className="agent-pref-title">SMS Alerts</p>
                <p className="agent-pref-desc">Get alerts via SMS for urgent tasks</p>
              </div>
              <input type="checkbox" defaultChecked className="agent-pref-toggle" />
            </div>
            <div className="agent-preference-item">
              <div className="agent-pref-content">
                <p className="agent-pref-title">Weekly Reports</p>
                <p className="agent-pref-desc">Receive weekly performance summary</p>
              </div>
              <input type="checkbox" defaultChecked className="agent-pref-toggle" />
            </div>
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="agent-settings-section">
        <div className="agent-settings-card">
          <h2>Support & Help</h2>
          <div className="agent-support-links">
            <a href="#" className="agent-support-link">
              <span>📚 User Guide & Documentation</span>
              <span>→</span>
            </a>
            <a href="#" className="agent-support-link">
              <span>💬 Contact Support Team</span>
              <span>→</span>
            </a>
            <a href="#" className="agent-support-link">
              <span>❓ FAQ & Troubleshooting</span>
              <span>→</span>
            </a>
            <a href="#" className="agent-support-link">
              <span>📝 Report an Issue</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Account */}
      <section className="agent-settings-section">
        <div className="agent-settings-card">
          <h2>Account & Security</h2>
          <div className="agent-account-actions">
            <button className="agent-btn-secondary">Change Password</button>
            <button className="agent-btn-secondary">Two-Factor Authentication</button>
            <button className="agent-btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
