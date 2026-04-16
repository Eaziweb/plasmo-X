import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import '../../styles/userHome.css';

// SVGs
const Icons = {
  Search: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  ArrowRight: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
  Check: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>,
  Clock: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
  Pill: () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>,
  MapPin: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/></svg>
};

const DEFAULT_FACTS = [
  { _id: '1', content: 'Malaria kills a child every 2 minutes in Africa. Early treatment saves lives.', category: 'Prevention' },
  { _id: '2', content: 'Completing your full 3-day ACT course is essential — stopping early causes drug resistance.', category: 'Treatment' },
  { _id: '3', content: 'Mosquitoes that spread malaria bite between dusk and dawn. Sleep under a treated net.', category: 'Prevention' },
  { _id: '4', content: 'Nigeria accounts for 27% of global malaria cases. You can help change this statistic.', category: 'Statistics' },
];

export default function UserHome() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [facts, setFacts] = useState(DEFAULT_FACTS);
  const [currentFact, setCurrentFact] = useState(0);
  const [medications, setMedications] = useState([]);
  const [stats, setStats] = useState({ streak: 0, activeCount: 0 });

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(() => {
      setCurrentFact(prev => (prev + 1) % facts.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [facts.length]);

  const fetchDashboardData = async () => {
    try {
      const res = await api.get('/medications/my');
      const meds = res.data || [];
      setMedications(meds);
      const active = meds.filter(m => m.status === 'active');
      const doneDoses = active.reduce((a, m) => a + (m.doses?.filter(d => d.taken)?.length || 0), 0);
      setStats({ streak: doneDoses, activeCount: active.length });
    } catch (err) { console.error(err); }
  };

  const activeMed = medications.find(m => m.status === 'active');
  const completionPct = activeMed 
    ? Math.round(((activeMed.doses?.filter(d => d.taken)?.length || 0) / (activeMed.doses?.length || 1)) * 100) 
    : 0;

  return (
    <div className="home-container">
      {/* Header Area */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1 className="main-greeting">
            Good day, <span className="highlight">{user?.name?.split(' ')[0] || 'User'}</span>
          </h1>
          <p className="sub-greeting">Your health profile is looking great today.</p>
        </div>

        <div className="header-right">
          <div className="search-box" onClick={() => navigate('/user/map')}>
            <Icons.Search />
            <input type="text" placeholder="Search by outlet name..." readOnly />
          </div>
          <div className="user-avatar-circle" onClick={() => navigate('/user/settings')}>
            {user?.name?.charAt(0) || 'U'}
          </div>
        </div>
      </header>

      <div className="bento-grid">
        {/* Main Column */}
        <main className="bento-main">
          <section className="card-elevated map-card-large" onClick={() => navigate('/user/map')}>
            <div className="map-content-left">
              <div className="badge">
                <Icons.MapPin />
                Medical Map
              </div>
              <h2 className="card-title-lg">Find Registered Outlets</h2>
              <p className="card-desc">Locate the nearest verified pharmacies and clinics in your area with real-time availability.</p>
              <button className="btn-explore">
                Explore Map <Icons.ArrowRight />
              </button>
            </div>
            
            <div className="map-visual-container">
              {/* Enhanced Map SVG */}
              <svg viewBox="0 0 400 400" className="map-svg" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="400" height="400" fill="#f8fafc" />
                <rect width="400" height="400" fill="url(#grid)" />
                
                {/* Rivers/Parks */}
                <path d="M 0 250 Q 100 200 200 250 T 400 200" stroke="#bfdbfe" strokeWidth="20" fill="none" opacity="0.5"/>
                <rect x="250" y="50" width="100" height="100" rx="10" fill="#dcfce7" opacity="0.5" />

                {/* Main Roads */}
                <line x1="0" y1="200" x2="400" y2="200" stroke="#fff" strokeWidth="12"/>
                <line x1="200" y1="0" x2="200" y2="400" stroke="#fff" strokeWidth="12"/>
                
                {/* Pins */}
                <g transform="translate(100,150)">
                  <circle r="16" fill="rgba(192, 57, 43, 0.2)"/>
                  <circle r="8" fill="#c0392b" stroke="white" strokeWidth="2"/>
                </g>
                <g transform="translate(300,100)">
                  <circle r="16" fill="rgba(39, 174, 96, 0.2)"/>
                  <circle r="8" fill="#27ae60" stroke="white" strokeWidth="2"/>
                </g>
                <g transform="translate(320,300)">
                  <circle r="16" fill="rgba(192, 57, 43, 0.2)"/>
                  <circle r="8" fill="#c0392b" stroke="white" strokeWidth="2"/>
                </g>

                {/* User Location Pulse */}
                <g transform="translate(200,200)">
                  <circle r="25" fill="#3498db" opacity="0.2">
                    <animate attributeName="r" from="15" to="35" dur="2s" repeatCount="indefinite"/>
                    <animate attributeName="opacity" from="0.4" to="0" dur="2s" repeatCount="indefinite"/>
                  </circle>
                  <circle r="10" fill="#3498db" stroke="white" strokeWidth="3"/>
                  <circle r="4" fill="white"/>
                </g>
              </svg>
            </div>
          </section>

          <div className="stats-strip">
            <div className="stat-pill">
              <div className="pill-icon green">
                <Icons.Check />
              </div>
              <div className="pill-data">
                <span className="pill-val">{stats.streak}</span>
                <span className="pill-lab">Doses Logged</span>
              </div>
            </div>
            <div className="stat-pill" onClick={() => navigate('/user/medications')}>
              <div className="pill-icon red">
                <Icons.Clock />
              </div>
              <div className="pill-data">
                <span className="pill-val">{completionPct}%</span>
                <span className="pill-lab">Completion</span>
              </div>
            </div>
          </div>
        </main>

        {/* Sidebar */}
        <aside className="bento-sidebar">
          {activeMed ? (
            <div className="card-primary active-treatment" onClick={() => navigate('/user/medications')}>
              <span className="treatment-tag">Active Plan</span>
              <h3 className="med-name-display">{activeMed.name}</h3>
              <div className="progress-section">
                <div className="progress-labels">
                   <span>Treatment Progress</span>
                   <span>{completionPct}%</span>
                </div>
                <div className="progress-bar-container">
                  <div className="progress-bar-fill" style={{ width: `${completionPct}%` }} />
                </div>
              </div>
              <button className="btn-white-full">
                View Schedule <Icons.ArrowRight />
              </button>
            </div>
          ) : (
            <div className="card-elevated empty-meds" onClick={() => navigate('/user/medications')}>
              <div className="empty-icon-wrapper">
                <Icons.Pill />
              </div>
              <h3>No Active Meds</h3>
              <p>Keep track of your malaria treatment here.</p>
              <button className="btn-outline">Add New Plan</button>
            </div>
          )}

          <div className="card-elevated fact-card">
            <div className="fact-header">
              <span className="fact-label">Daily Tip</span>
              <div className="fact-pagination">
                {facts.map((_, i) => (
                  <div key={i} className={`p-dot ${i === currentFact ? 'active' : ''}`} />
                ))}
              </div>
            </div>
            <p className="fact-text">"{facts[currentFact]?.content}"</p>
            <span className="read-more-link" onClick={() => navigate('/user/learn')}>
              Read Guide <Icons.ArrowRight />
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}