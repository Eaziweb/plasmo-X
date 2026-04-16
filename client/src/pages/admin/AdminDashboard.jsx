import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import '../../styles/adminDashboard.css';

const TABS = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'users', label: 'Users', icon: '👥' },
  { id: 'facts', label: 'Facts', icon: '💡' },
  { id: 'medications', label: 'Medications', icon: '💊' },
];

export default function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [facts, setFacts] = useState([]);
  const [medications, setMedications] = useState([]);
  const [newFact, setNewFact] = useState('');
  const [factCategory, setFactCategory] = useState('General');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [addingFact, setAddingFact] = useState(false);
  const [factAdded, setFactAdded] = useState(false);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [u, f] = await Promise.all([
        api.get('/admin/users').catch(() => ({ data: [] })),
        api.get('/admin/facts').catch(() => ({ data: [] })),
      ]);
      setUsers(u.data || []);
      setFacts(f.data || []);
    } finally { setLoading(false); }
  };

  const fetchMedications = async () => {
    try {
      const res = await api.get('/admin/medications').catch(() => ({ data: [] }));
      setMedications(res.data || []);
    } catch {}
  };

  useEffect(() => {
    if (activeTab === 'medications') fetchMedications();
  }, [activeTab]);

  const addFact = async () => {
    if (!newFact.trim()) return;
    setAddingFact(true);
    try {
      await api.post('/admin/facts', { content: newFact, category: factCategory });
      setNewFact('');
      setFactAdded(true);
      fetchAll();
      setTimeout(() => setFactAdded(false), 2000);
    } catch { alert('Failed to add fact'); }
    finally { setAddingFact(false); }
  };

  const deleteFact = async (id) => {
    if (!window.confirm('Delete this fact?')) return;
    try {
      await api.delete(`/admin/facts/${id}`);
      fetchAll();
    } catch { setFacts(prev => prev.filter(f => f._id !== id)); }
  };

  const filteredUsers = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.role === 'user').length,
    pharmacists: users.filter(u => u.role === 'pharmacist' || u.role === 'chemist').length,
    agents: users.filter(u => u.role === 'agent').length,
    totalFacts: facts.length,
    activeMeds: medications.filter(m => m.status === 'active').length,
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-spinner"/>
        <span>Loading dashboard...</span>
      </div>
    );
  }

  return (
    <div className="admin-page">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-logo">PLASMO</div>
        <div className="admin-header-right">
          <span className="admin-badge">Admin</span>
          <button className="admin-logout" onClick={() => { logout(); navigate('/'); }}>Logout</button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="admin-tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`admin-tab ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            <span className="atab-icon">{t.icon}</span>
            <span className="atab-label">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="admin-content">

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="overview-tab">
            <h2 className="admin-section-title">Dashboard Overview</h2>

            <div className="stats-grid">
              <div className="admin-stat-card">
                <div className="astat-val">{stats.totalUsers}</div>
                <div className="astat-lbl">Total Users</div>
                <div className="astat-icon">👥</div>
              </div>
              <div className="admin-stat-card green">
                <div className="astat-val">{stats.activeUsers}</div>
                <div className="astat-lbl">Patients</div>
                <div className="astat-icon">👤</div>
              </div>
              <div className="admin-stat-card blue">
                <div className="astat-val">{stats.pharmacists}</div>
                <div className="astat-lbl">Pharmacists</div>
                <div className="astat-icon">💊</div>
              </div>
              <div className="admin-stat-card orange">
                <div className="astat-val">{stats.agents}</div>
                <div className="astat-lbl">Agents</div>
                <div className="astat-icon">🤝</div>
              </div>
              <div className="admin-stat-card purple">
                <div className="astat-val">{stats.totalFacts}</div>
                <div className="astat-lbl">Facts Published</div>
                <div className="astat-icon">💡</div>
              </div>
              <div className="admin-stat-card teal">
                <div className="astat-val">{stats.activeMeds}</div>
                <div className="astat-lbl">Active Treatments</div>
                <div className="astat-icon">🏥</div>
              </div>
            </div>

            {/* Quick Actions */}
            <h3 className="admin-sub-title">Quick Actions</h3>
            <div className="quick-actions">
              <button className="quick-action" onClick={() => setActiveTab('facts')}>
                <span>✍️</span> Add Fact
              </button>
              <button className="quick-action" onClick={() => setActiveTab('users')}>
                <span>👥</span> View Users
              </button>
              <button className="quick-action" onClick={() => setActiveTab('medications')}>
                <span>💊</span> View Meds
              </button>
            </div>

            {/* Recent Users */}
            <h3 className="admin-sub-title">Recently Joined</h3>
            <div className="admin-card">
              {users.slice(0, 5).map(u => (
                <div key={u._id} className="recent-user-row">
                  <div className="recent-user-avatar">{u.name?.[0]?.toUpperCase()}</div>
                  <div className="recent-user-info">
                    <div className="recent-user-name">{u.name}</div>
                    <div className="recent-user-role">{u.role}</div>
                  </div>
                  <span className={`role-chip ${u.role}`}>{u.role}</span>
                </div>
              ))}
              {users.length === 0 && <p className="empty-state">No users yet</p>}
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {activeTab === 'users' && (
          <div className="users-tab">
            <h2 className="admin-section-title">Manage Users</h2>

            {/* Search */}
            <div className="admin-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="admin-search-input"
              />
            </div>

            {/* Role Filter Summary */}
            <div className="role-filter-row">
              {['All', 'user', 'pharmacist', 'chemist', 'agent'].map(r => {
                const count = r === 'All' ? users.length : users.filter(u => u.role === r).length;
                return (
                  <div key={r} className="role-pill">
                    <span className="role-pill-label">{r}</span>
                    <span className="role-pill-count">{count}</span>
                  </div>
                );
              })}
            </div>

            {/* Users Table */}
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name / Email</th>
                    <th>Role</th>
                    <th>Location</th>
                    <th>Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u._id}>
                      <td>
                        <div className="td-name">{u.name}</div>
                        <div className="td-email">{u.email}</div>
                      </td>
                      <td>
                        <span className={`role-chip ${u.role}`}>{u.role}</span>
                      </td>
                      <td className="td-loc">{u.location || '—'}</td>
                      <td className="td-date">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}</td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr><td colSpan="4" className="empty-row">No users found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* FACTS TAB */}
        {activeTab === 'facts' && (
          <div className="facts-tab">
            <h2 className="admin-section-title">Malaria Facts</h2>
            <p className="admin-desc">Facts you publish here appear on the patient home screen to educate users.</p>

            {/* Add Fact Form */}
            <div className="admin-card add-fact-card">
              <h3 className="card-title">Publish New Fact</h3>
              <div className="fact-form-row">
                <label className="fact-form-label">Category</label>
                <div className="cat-options">
                  {['General', 'Prevention', 'Treatment', 'Symptoms', 'Statistics'].map(c => (
                    <button
                      key={c}
                      className={`cat-btn ${factCategory === c ? 'active' : ''}`}
                      onClick={() => setFactCategory(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                className="fact-textarea"
                rows="4"
                placeholder="Enter a malaria fact to educate patients..."
                value={newFact}
                onChange={e => setNewFact(e.target.value)}
              />
              <button
                className={`publish-btn ${factAdded ? 'success' : ''}`}
                onClick={addFact}
                disabled={addingFact || !newFact.trim()}
              >
                {factAdded ? '✓ Published!' : addingFact ? 'Publishing...' : '📢 Publish Fact'}
              </button>
            </div>

            {/* Existing Facts */}
            <h3 className="admin-sub-title">Published Facts ({facts.length})</h3>
            {facts.map(f => (
              <div key={f._id} className="admin-fact-card">
                <div className="fact-card-header">
                  <span className={`fact-cat-badge ${f.category?.toLowerCase()}`}>{f.category || 'General'}</span>
                  <button className="delete-fact-btn" onClick={() => deleteFact(f._id)}>✕</button>
                </div>
                <p className="fact-card-text">{f.content}</p>
                <div className="fact-card-meta">Published {f.createdAt ? new Date(f.createdAt).toLocaleDateString() : 'recently'}</div>
              </div>
            ))}
            {facts.length === 0 && <p className="empty-state">No facts published yet. Add your first fact above.</p>}
          </div>
        )}

        {/* MEDICATIONS TAB */}
        {activeTab === 'medications' && (
          <div className="medications-tab">
            <h2 className="admin-section-title">All Medications</h2>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Drug</th>
                    <th>Status</th>
                    <th>Completion</th>
                  </tr>
                </thead>
                <tbody>
                  {medications.map(m => {
                    const pct = Math.round(((m.doses?.filter(d => d.taken)?.length || 0) / (m.doses?.length || 1)) * 100);
                    return (
                      <tr key={m._id}>
                        <td className="td-name">{m.userId?.name || m.userId || '—'}</td>
                        <td>{m.name}</td>
                        <td><span className={`role-chip ${m.status}`}>{m.status}</span></td>
                        <td>
                          <div className="admin-progress-wrap">
                            <div className="admin-progress-fill" style={{ width: `${pct}%` }}/>
                          </div>
                          <span className="progress-pct">{pct}%</span>
                        </td>
                      </tr>
                    );
                  })}
                  {medications.length === 0 && (
                    <tr><td colSpan="4" className="empty-row">No medication records found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}