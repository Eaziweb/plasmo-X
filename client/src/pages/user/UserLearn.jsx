import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import '../../styles/userLearn.css';

// SVG Icon System
const Icons = {
  Shield: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Pill: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>,
  Bug: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2"/><path d="m5 7 3 2"/><path d="m19 19-3-2"/><path d="m5 19 3-2"/><path d="M20 13h-4"/><path d="M4 13h4"/><path d="m9 4 1 2"/><path d="m15 4-1 2"/></svg>,
  Chart: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>,
  Microscope: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>,
  Heart: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
  Thermometer: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/><path d="M12 12v-1"/><circle cx="12" cy="16" r="1"/></svg>,
  Home: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Lightbulb: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>,
  ArrowLeft: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 18-6-6 6-6"/></svg>
};

const BUILT_IN_FACTS = [
  { _id: 'b1', content: 'Malaria kills a child every 2 minutes in Africa. Early diagnosis and completing the full treatment course saves lives.', category: 'Prevention', iconKey: 'Shield' },
  { _id: 'b2', content: 'Completing your full 3-day ACT course is essential. Stopping early allows surviving parasites to develop drug resistance.', category: 'Treatment', iconKey: 'Pill' },
  { _id: 'b3', content: 'Mosquitoes that spread malaria (Anopheles) bite between dusk and dawn. Sleep under a long-lasting insecticidal net (LLIN).', category: 'Prevention', iconKey: 'Bug' },
  { _id: 'b4', content: 'Nigeria accounts for 27% of global malaria cases and 31% of global malaria deaths — more than any other country.', category: 'Statistics', iconKey: 'Chart' },
  { _id: 'b5', content: 'Artemisinin-based combination therapies (ACTs) are the most effective treatment for uncomplicated malaria today.', category: 'Treatment', iconKey: 'Microscope' },
  { _id: 'b6', content: 'Malaria during pregnancy can cause low birth weight and maternal anemia. Intermittent preventive treatment (IPT) is recommended.', category: 'Prevention', iconKey: 'Heart' },
  { _id: 'b7', content: 'Symptoms appear 10–15 days after an infectious bite: fever, headache, chills. Seek testing within 24 hours.', category: 'Symptoms', iconKey: 'Thermometer' },
  { _id: 'b8', content: 'Malaria can be prevented with insecticide-treated nets, indoor residual spraying, and antimalarial drugs for travellers.', category: 'Prevention', iconKey: 'Home' },
];

const CATEGORIES = ['All', 'Prevention', 'Treatment', 'Symptoms', 'Statistics'];

export default function UserLearn() {
  const navigate = useNavigate();
  const [facts, setFacts] = useState(BUILT_IN_FACTS);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    api.get('/admin/facts').then(res => {
      if (res.data?.length > 0) {
        const merged = [...BUILT_IN_FACTS, ...res.data.map(f => ({ ...f, iconKey: 'Lightbulb' }))];
        setFacts(merged);
      }
    }).catch(() => {});
  }, []);

  const filtered = filter === 'All' ? facts : facts.filter(f => f.category === filter);

  // Helper to safely render icons
  const renderIcon = (iconKey) => {
    const IconComponent = Icons[iconKey] || Icons.Lightbulb;
    return <IconComponent />;
  };

  return (
    <div className="learn-page">
      <div className="learn-content-wrapper">
        <div className="learn-header">
          <button className="back-btn" onClick={() => navigate(-1)} aria-label="Go back">
            <Icons.ArrowLeft />
          </button>
          <div>
            <h1 className="learn-title">Malaria Facts</h1>
            <p className="learn-sub">Knowledge saves lives. Tap to learn more.</p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="learn-filter">
          {CATEGORIES.map(c => (
            <button
              key={c}
              className={`learn-chip ${filter === c ? 'active' : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Facts Grid */}
        <div className="facts-grid">
          {filtered.map((fact, i) => (
            <div 
              key={fact._id} 
              className={`fact-item cat-${fact.category?.toLowerCase()}`} 
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="fact-item-icon-wrapper">
                <div className="fact-item-icon">
                  {renderIcon(fact.iconKey)}
                </div>
              </div>
              <div className="fact-item-content">
                <div className="fact-item-cat">{fact.category}</div>
                <p className="fact-item-text">{fact.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}