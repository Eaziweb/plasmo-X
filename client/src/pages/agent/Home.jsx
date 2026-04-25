import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/agent.css';

// Demo data for 5 different agents
const DEMO_AGENTS = [
  {
    id: 1,
    name: 'Agent Mubaraq',
    region: 'Lagos State',
    assignedPatients: 42,
    patientsToday: 8,
    patientsNeedingFollowUp: 5,
    chemistsSupported: 7,
    tasksCompleted: 156,
    tasksThisWeek: 23,
    rewardPoints: 4250,
    registrationThisMonth: 18,
    verificationThisMonth: 34,
    activeChemists: 6,
    inactiveChemists: 1
  },
  {
    id: 2,
    name: 'Agent Amina',
    region: 'Oyo State',
    assignedPatients: 38,
    patientsToday: 6,
    patientsNeedingFollowUp: 3,
    chemistsSupported: 5,
    tasksCompleted: 132,
    tasksThisWeek: 19,
    rewardPoints: 3980,
    registrationThisMonth: 15,
    verificationThisMonth: 28,
    activeChemists: 5,
    inactiveChemists: 0
  },
  {
    id: 3,
    name: 'Agent Chisom',
    region: 'Enugu State',
    assignedPatients: 51,
    patientsToday: 10,
    patientsNeedingFollowUp: 7,
    chemistsSupported: 8,
    tasksCompleted: 178,
    tasksThisWeek: 28,
    rewardPoints: 5120,
    registrationThisMonth: 22,
    verificationThisMonth: 41,
    activeChemists: 7,
    inactiveChemists: 1
  },
  {
    id: 4,
    name: 'Agent Yusuf',
    region: 'Kaduna State',
    assignedPatients: 35,
    patientsToday: 5,
    patientsNeedingFollowUp: 2,
    chemistsSupported: 6,
    tasksCompleted: 118,
    tasksThisWeek: 16,
    rewardPoints: 3650,
    registrationThisMonth: 12,
    verificationThisMonth: 24,
    activeChemists: 6,
    inactiveChemists: 0
  },
  {
    id: 5,
    name: 'Agent Fatima',
    region: 'Kano State',
    assignedPatients: 47,
    patientsToday: 9,
    patientsNeedingFollowUp: 4,
    chemistsSupported: 7,
    tasksCompleted: 164,
    tasksThisWeek: 25,
    rewardPoints: 4680,
    registrationThisMonth: 20,
    verificationThisMonth: 36,
    activeChemists: 7,
    inactiveChemists: 0
  }
];

const Icons = {
  Users: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  CheckCircle: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  AlertCircle: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  Store: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 3L5 7v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7l-4-4z"/><line x1="6" y1="7" x2="18" y2="7"/><path d="M9 11v4M15 11v4"/></svg>,
  Trophy: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-2m-4-3V5a2 2 0 1 0-4 0v1m4 0a2 2 0 1 0 4 0"/></svg>,
  Target: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="9"/></svg>,
  ArrowRight: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
};

export default function AgentHome() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [agentData, setAgentData] = useState(null);
  const [showQuickActions, setShowQuickActions] = useState(true);

  useEffect(() => {
    // Simulate getting a random agent from demo data
    const randomAgent = DEMO_AGENTS[Math.floor(Math.random() * DEMO_AGENTS.length)];
    setAgentData(randomAgent);
  }, []);

  if (!agentData) {
    return <div className="agent-loading">Loading agent dashboard...</div>;
  }

  return (
    <div className="agent-home-container">
      {/* Header */}
      <header className="agent-dashboard-header">
        <div className="agent-header-left">
          <h1 className="agent-main-greeting">
            Good morning, <span className="agent-highlight">{agentData.name.split(' ')[1]}</span>
          </h1>
          <p className="agent-sub-greeting">How are you feeling today?</p>
        </div>
        <div className="agent-header-right">
          <div className="agent-user-avatar-circle">{agentData.name.charAt(0)}</div>
        </div>
      </header>

      {/* Quick Actions */}
      {showQuickActions && (
        <section className="agent-quick-actions">
          <h2>Quick actions</h2>
          <div className="agent-actions-grid">
            <div className="agent-action-card" onClick={() => navigate('/agent/patients')}>
              <div className="agent-action-icon users-icon">
                <Icons.Users />
              </div>
              <h3>User Registration</h3>
              <p>Register offline patients using your phone</p>
            </div>
            <div className="agent-action-card" onClick={() => navigate('/agent/patients')}>
              <div className="agent-action-icon store-icon">
                <Icons.Store />
              </div>
              <h3>Chemist Support</h3>
              <p>Update stock counts and assist chemists</p>
            </div>
            <div className="agent-action-card" onClick={() => navigate('/agent/analytics')}>
              <div className="agent-action-icon alert-icon">
                <Icons.AlertCircle />
              </div>
              <h3>Community Sensitization</h3>
              <p>Share malaria education in your area</p>
            </div>
            <div className="agent-action-card" onClick={() => navigate('/agent/notifications')}>
              <div className="agent-action-icon target-icon">
                <Icons.Target />
              </div>
              <h3>User Support</h3>
              <p>View and resolve user issues</p>
            </div>
          </div>
        </section>
      )}

      {/* Main Dashboard Grid */}
      <div className="agent-bento-grid">
        {/* Main Column */}
        <main className="agent-bento-main">
          {/* Stats Strip */}
          <div className="agent-stats-strip">
            <div className="agent-stat-card">
              <div className="agent-stat-icon users">
                <Icons.Users />
              </div>
              <div className="agent-stat-content">
                <p className="agent-stat-value">{agentData.patientsToday}</p>
                <p className="agent-stat-label">Patients Today</p>
              </div>
            </div>
            <div className="agent-stat-card">
              <div className="agent-stat-icon check">
                <Icons.CheckCircle />
              </div>
              <div className="agent-stat-content">
                <p className="agent-stat-value">{agentData.tasksThisWeek}</p>
                <p className="agent-stat-label">Tasks This Week</p>
              </div>
            </div>
            <div className="agent-stat-card">
              <div className="agent-stat-icon alert">
                <Icons.AlertCircle />
              </div>
              <div className="agent-stat-content">
                <p className="agent-stat-value">{agentData.patientsNeedingFollowUp}</p>
                <p className="agent-stat-label">Follow-ups Needed</p>
              </div>
            </div>
            <div className="agent-stat-card">
              <div className="agent-stat-icon trophy">
                <Icons.Trophy />
              </div>
              <div className="agent-stat-content">
                <p className="agent-stat-value">{agentData.rewardPoints}</p>
                <p className="agent-stat-label">Reward Points</p>
              </div>
            </div>
          </div>

          {/* Tasks and Overview */}
          <div className="agent-overview-grid">
            <div className="agent-card-elevated">
              <h2>Weekly Tasks</h2>
              <div className="agent-task-list">
                <div className="agent-task-item completed">
                  <span className="agent-task-checkbox">✓</span>
                  <div className="agent-task-info">
                    <p className="agent-task-title">Register 3 offline patients</p>
                    <p className="agent-task-meta">2 registered • 1 remaining</p>
                  </div>
                </div>
                <div className="agent-task-item pending">
                  <span className="agent-task-checkbox">○</span>
                  <div className="agent-task-info">
                    <p className="agent-task-title">Verify 5 patient doses</p>
                    <p className="agent-task-meta">3 verified • 2 pending</p>
                  </div>
                </div>
                <div className="agent-task-item pending">
                  <span className="agent-task-checkbox">○</span>
                  <div className="agent-task-info">
                    <p className="agent-task-title">Visit 2 chemists for stock update</p>
                    <p className="agent-task-meta">0 completed • 2 pending</p>
                  </div>
                </div>
              </div>
              <button className="agent-btn-secondary">View All Tasks <Icons.ArrowRight /></button>
            </div>

            <div className="agent-card-elevated">
              <h2>Performance This Month</h2>
              <div className="agent-performance-stats">
                <div className="agent-perf-item">
                  <span className="agent-perf-label">Registrations</span>
                  <span className="agent-perf-value">{agentData.registrationThisMonth}</span>
                </div>
                <div className="agent-perf-item">
                  <span className="agent-perf-label">Verifications</span>
                  <span className="agent-perf-value">{agentData.verificationThisMonth}</span>
                </div>
                <div className="agent-perf-item">
                  <span className="agent-perf-label">Tasks Completed</span>
                  <span className="agent-perf-value">{agentData.tasksCompleted}</span>
                </div>
              </div>
              <div className="agent-performance-bar">
                <div className="agent-perf-fill" style={{width: '78%'}}></div>
              </div>
              <p className="agent-perf-text">78% of monthly goals achieved</p>
            </div>
          </div>
        </main>

        {/* Sidebar */}
        <aside className="agent-bento-sidebar">
          <div className="agent-card-primary">
            <h3>Current Assignment</h3>
            <div className="agent-assignment-info">
              <p className="agent-info-label">Region</p>
              <p className="agent-info-value">{agentData.region}</p>
              <p className="agent-info-label" style={{marginTop: '16px'}}>Assigned Patients</p>
              <p className="agent-info-value">{agentData.assignedPatients}</p>
              <p className="agent-info-label" style={{marginTop: '16px'}}>Chemists Supported</p>
              <p className="agent-info-value">{agentData.chemistsSupported}</p>
            </div>
            <button className="agent-btn-white">View Assignment Details <Icons.ArrowRight /></button>
          </div>

          <div className="agent-card-elevated">
            <h2>Chemist Status</h2>
            <div className="agent-status-item active">
              <span className="agent-status-badge">Active</span>
              <span className="agent-status-count">{agentData.activeChemists}</span>
            </div>
            <div className="agent-status-item inactive">
              <span className="agent-status-badge">Inactive</span>
              <span className="agent-status-count">{agentData.inactiveChemists}</span>
            </div>
            <button className="agent-btn-outline" onClick={() => navigate('/agent/patients')}>
              Manage Chemists
            </button>
          </div>

          <div className="agent-card-elevated">
            <h2>Daily Tip</h2>
            <p className="agent-tip-text">"Completing 3 patient registrations this week brings you closer to your monthly bonus. Keep up the great work!"</p>
            <button className="agent-btn-link">Read More Guides <Icons.ArrowRight /></button>
          </div>
        </aside>
      </div>
    </div>
  );
}
    