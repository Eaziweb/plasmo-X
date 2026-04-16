import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import '../../styles/userSettings.css';

const MEDICATION_DRUGS = ['Artemether-Lumefantrine', 'Coartem', 'Lonart', 'Lufarten DS', 'SP (Fansidar)', 'Artesunate', 'Quinine', 'Other'];
const LANGUAGES = [
  { id: 'English', label: 'English', native: 'English' },
  { id: 'Yoruba', label: 'Yoruba', native: 'Yorùbá' },
  { id: 'Hausa', label: 'Hausa', native: 'Hausa' },
  { id: 'Igbo', label: 'Igbo', native: 'Igbo' },
];
const DOSE_SCHEDULES = [
  { label: '3-Day Course (Standard ACT)', days: 3, dosesPerDay: 2 },
  { label: '5-Day Course', days: 5, dosesPerDay: 2 },
  { label: '7-Day Course', days: 7, dosesPerDay: 1 },
  { label: 'Custom', days: 0, dosesPerDay: 1 },
];
const NETWORKS = [
  { id: 'mtn', name: 'MTN', color: '#FFCB00', textColor: '#1a1a1a' },
  { id: 'glo', name: 'Glo', color: '#00A651', textColor: '#fff' },
  { id: 'airtel', name: 'Airtel', color: '#E40000', textColor: '#fff' },
  { id: '9mobile', name: '9mobile', color: '#006600', textColor: '#fff' },
];

// Default partner that will always be available
const DEFAULT_PARTNER = {
  _id: 'default_dave_123',
  id: 'default_dave_123',
  name: 'Dave',
  email: 'dave@example.com',
  phone: '+1234567890',
  isDefault: true
};

// SVG Icons
const Icons = {
  user: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  pill: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.5 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7.5"/><path d="m21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0 3.004 3.004z"/><path d="m16.374 20.626-1.418 1.42a2.82 2.82 0 0 1-4-4l1.42-1.42"/></svg>,
  bell: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  users: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  globe: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  gift: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 12v10H4V12"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>,
  logout: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  check: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  search: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  close: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  clock: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  trophy: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>,
  spinner: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="spin-icon"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>,
  userPlus: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>,
  trash: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
  phone: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  star: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
};

// Confetti Component
function Confetti({ active }) {
  const canvasRef = React.useRef(null);
  React.useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const pieces = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * -canvas.height,
      r: Math.random() * 8 + 4,
      color: ['#c0392b','#f39c12','#27ae60','#2980b9','#8e44ad'][Math.floor(Math.random()*5)],
      speed: Math.random() * 4 + 2, angle: Math.random() * 360, spin: (Math.random() - 0.5) * 6,
    }));
    let frame;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate((p.angle * Math.PI) / 180);
        ctx.fillStyle = p.color; ctx.fillRect(-p.r/2, -p.r/2, p.r, p.r*1.6); ctx.restore();
        p.y += p.speed; p.angle += p.spin;
        if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [active]);
  if (!active) return null;
  return <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }} />;
}

export default function UserSettings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [savingMed, setSavingMed] = useState(false);
  const [medSaved, setMedSaved] = useState(false);
  const [language, setLanguage] = useState(() => localStorage.getItem('dosebuddy_lang') || 'English');
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [reminderTimes, setReminderTimes] = useState({ morning: '08:00', evening: '20:00' });
  const [medications, setMedications] = useState([]);
  const [medForm, setMedForm] = useState({
    name: '', customName: '', schedule: DOSE_SCHEDULES[0], customDays: 3,
    startDate: new Date().toISOString().slice(0, 10), startTime: '08:00',
  });

  // Partner search - UPDATED with default Dave
  const [partnerSearch, setPartnerSearch] = useState('');
  const [partnerSearchResult, setPartnerSearchResult] = useState(null);
  const [partnerSearching, setPartnerSearching] = useState(false);
  const [partnerSearchError, setPartnerSearchError] = useState('');
  const [myPartners, setMyPartners] = useState([]);
  const [addingPartner, setAddingPartner] = useState(false);
  const [searchType, setSearchType] = useState('email');
  const [showDefaultPrompt, setShowDefaultPrompt] = useState(false);

  // Reminder popup
  const [showReminderSaved, setShowReminderSaved] = useState(false);

  // Reward state
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [rewardMed, setRewardMed] = useState(null);
  const [selectedNetwork, setSelectedNetwork] = useState('');
  const [claimingReward, setClaimingReward] = useState(false);
  const [rewardClaimed, setRewardClaimed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const fetchMeds = async () => {
      try { const res = await api.get('/medications/my'); setMedications(res.data || []); } catch {}
    };
    fetchMeds();
    
    // Load saved partners from localStorage
    const saved = localStorage.getItem('dosebuddy_partners');
    let partners = [];
    if (saved) { 
      try { 
        partners = JSON.parse(saved);
      } catch {} 
    }
    
    // Check if Dave is already in partners, if not, add him by default
    const hasDave = partners.some(p => p._id === DEFAULT_PARTNER._id || p.name === 'Dave');
    if (!hasDave) {
      partners.unshift(DEFAULT_PARTNER);
      localStorage.setItem('dosebuddy_partners', JSON.stringify(partners));
    }
    setMyPartners(partners);
  }, []);

  const handleLangChange = (lang) => {
    setLanguage(lang);
    localStorage.setItem('dosebuddy_lang', lang);
  };

  const handleMedChange = (field, value) => setMedForm(prev => ({ ...prev, [field]: value }));

  const getEndDate = () => {
    const days = medForm.schedule.label === 'Custom' ? parseInt(medForm.customDays) : medForm.schedule.days;
    if (!days || !medForm.startDate) return '';
    const d = new Date(medForm.startDate); d.setDate(d.getDate() + days - 1);
    return d.toISOString().slice(0, 10);
  };

  const buildDoses = () => {
    const days = medForm.schedule.label === 'Custom' ? parseInt(medForm.customDays) : medForm.schedule.days;
    const dpd = medForm.schedule.dosesPerDay; const doses = [];
    for (let d = 0; d < days; d++) for (let i = 0; i < dpd; i++)
      doses.push({ taken: false, doseNumber: doses.length + 1, dayNumber: d + 1 });
    return doses;
  };

  const handleSaveMedication = async () => {
    const drugName = medForm.name === 'Other' ? medForm.customName : medForm.name;
    if (!drugName) return alert('Please select a drug');
    setSavingMed(true);
    try {
      const payload = {
        name: drugName, startDate: medForm.startDate, startTime: medForm.startTime,
        endDate: getEndDate(), endTime: medForm.startTime,
        dosesPerDay: medForm.schedule.dosesPerDay,
        totalDays: medForm.schedule.label === 'Custom' ? parseInt(medForm.customDays) : medForm.schedule.days,
        doses: buildDoses(), status: 'active',
      };
      await api.post('/medications', payload);
      setMedSaved(true);
      setTimeout(() => { setMedSaved(false); navigate('/user/medications'); }, 1500);
    } catch (err) { alert(err?.response?.data?.error || 'Failed to save'); }
    finally { setSavingMed(false); }
  };

  const handleSaveReminders = () => {
    setShowReminderSaved(true);
    setTimeout(() => setShowReminderSaved(false), 3000);
  };

  // UPDATED: Search function that offers Dave as fallback
  const handlePartnerSearch = async () => {
    const query = partnerSearch.trim();
    if (!query) {
      setPartnerSearchError('Please enter an email address or phone number');
      return;
    }
    
    setPartnerSearching(true);
    setPartnerSearchResult(null);
    setPartnerSearchError('');
    setShowDefaultPrompt(false);
    
    try {
      let response;
      
      // Auto-detect search type based on input format
      const isPhoneNumber = /^[\+]?[0-9]{10,14}$/.test(query);
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(query);
      
      if (isPhoneNumber) {
        response = await api.get(`/users/search?phone=${encodeURIComponent(query)}`);
        setSearchType('phone');
      } else if (isEmail) {
        response = await api.get(`/users/search?email=${encodeURIComponent(query)}`);
        setSearchType('email');
      } else {
        // Try both
        try {
          response = await api.get(`/users/search?email=${encodeURIComponent(query)}`);
          setSearchType('email');
        } catch (emailError) {
          response = await api.get(`/users/search?phone=${encodeURIComponent(query)}`);
          setSearchType('phone');
        }
      }
      
      if (response.data?.user) {
        // Don't allow adding yourself
        if (response.data.user._id === user?._id || response.data.user.email === user?.email) {
          setPartnerSearchError("You cannot add yourself as a partner");
          setPartnerSearchResult(null);
        } else {
          setPartnerSearchResult(response.data.user);
        }
      }
    } catch (err) {
      console.error('Search error:', err);
      // If user not found, offer to add Dave instead
      if (err.response?.status === 404) {
        setShowDefaultPrompt(true);
        setPartnerSearchError(`No user found with "${query}"`);
      } else {
        setPartnerSearchError('An error occurred while searching. Please try again.');
      }
    } finally {
      setPartnerSearching(false);
    }
  };

  // Function to add default Dave as partner
  const handleAddDefaultDave = () => {
    // Check if Dave is already in partners
    const alreadyHasDave = myPartners.some(p => p._id === DEFAULT_PARTNER._id || p.name === 'Dave');
    
    if (alreadyHasDave) {
      setPartnerSearchError('Dave is already your partner!');
      setTimeout(() => setPartnerSearchError(''), 3000);
      return;
    }
    
    const updated = [DEFAULT_PARTNER, ...myPartners];
    setMyPartners(updated);
    localStorage.setItem('dosebuddy_partners', JSON.stringify(updated));
    
    // Clear search
    setPartnerSearch('');
    setPartnerSearchResult(null);
    setPartnerSearchError('');
    setShowDefaultPrompt(false);
    
    // Show success message
    setPartnerSearchError('✅ Dave has been added as your partner!');
    setTimeout(() => setPartnerSearchError(''), 3000);
  };

  const handleAddPartner = () => {
    if (!partnerSearchResult) return;
    
    setAddingPartner(true);
    
    // Check if already a partner
    const alreadyExists = myPartners.some(p => 
      (p._id === partnerSearchResult._id) || 
      (p.id === partnerSearchResult.id) ||
      (p.email === partnerSearchResult.email)
    );
    
    if (alreadyExists) {
      setAddingPartner(false);
      setPartnerSearchError('This person is already your partner');
      setTimeout(() => setPartnerSearchError(''), 3000);
      return;
    }
    
    const updated = [...myPartners, partnerSearchResult];
    setMyPartners(updated);
    localStorage.setItem('dosebuddy_partners', JSON.stringify(updated));
    
    // Clear search
    setPartnerSearch('');
    setPartnerSearchResult(null);
    setPartnerSearchError('');
    setAddingPartner(false);
  };

  const handleRemovePartner = (id, isDefault = false) => {
    if (isDefault) {
      // Show confirmation for removing default Dave
      if (window.confirm('Remove Dave as your partner? You can add him again later.')) {
        const updated = myPartners.filter(p => p._id !== id);
        setMyPartners(updated);
        localStorage.setItem('dosebuddy_partners', JSON.stringify(updated));
      }
    } else {
      const updated = myPartners.filter(p => (p._id || p.id) !== id);
      setMyPartners(updated);
      localStorage.setItem('dosebuddy_partners', JSON.stringify(updated));
    }
  };

  const handleClaimReward = async () => {
    if (!selectedNetwork) return;
    setClaimingReward(true);
    try {
      await api.put(`/medications/${rewardMed._id}/claim-reward`);
      setRewardClaimed(true);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    } catch (err) {
      alert(err?.response?.data?.error || 'Failed to claim reward');
    } finally {
      setClaimingReward(false);
    }
  };

  const completedMeds = medications.filter(m => m.status === 'completed' && !m.rewardClaimed);

  const TABS = [
    { id: 'profile', label: 'Profile', icon: <Icons.user /> },
    { id: 'medication', label: 'Add Meds', icon: <Icons.pill /> },
    { id: 'reminders', label: 'Reminders', icon: <Icons.bell /> },
    { id: 'partner', label: 'Partners', icon: <Icons.users />, count: myPartners.length },
    { id: 'language', label: 'Language', icon: <Icons.globe /> },
    { id: 'incentives', label: 'Rewards', icon: <Icons.gift />, count: completedMeds.length },
  ];

  return (
    <div className="settings-page">
      <Confetti active={showConfetti} />
      <div className="settings-header">
        <h1 className="settings-title">Settings</h1>
      </div>

      <div className="settings-tab-list">
        {TABS.map(t => (
          <button key={t.id} className={`settings-tab ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}>
            <span className="tab-icon">{t.icon}</span>
            <span className="tab-label">{t.label}</span>
            {t.count > 0 && <span className="tab-badge">{t.count}</span>}
          </button>
        ))}
      </div>

      {/* PROFILE */}
      {activeTab === 'profile' && (
        <div className="tab-content">
          <div className="profile-card">
            <div className="profile-avatar">{user?.name?.[0]?.toUpperCase() || '?'}</div>
            <div className="profile-info">
              <div className="profile-name">{user?.name}</div>
              <div className="profile-email">{user?.email}</div>
              {user?.phone && <div className="profile-phone"><Icons.phone /> {user.phone}</div>}
            </div>
          </div>
          <button className="settings-logout-btn" onClick={() => { logout(); navigate('/'); }}>
            <Icons.logout /> Log Out
          </button>
        </div>
      )}

      {/* ADD MEDICATION */}
      {activeTab === 'medication' && (
        <div className="tab-content">
          <div className="tab-intro"><h3>Add Medication</h3><p>Set up your malaria treatment schedule.</p></div>
          <div className="form-section">
            <label className="form-label-s">Select Drug</label>
            <div className="drug-grid">
              {MEDICATION_DRUGS.map(d => (
                <button key={d} className={`drug-option ${medForm.name === d ? 'selected' : ''}`}
                  onClick={() => handleMedChange('name', d)}>{d}</button>
              ))}
            </div>
          </div>
          <div className="form-section">
            <label className="form-label-s">Schedule</label>
            {DOSE_SCHEDULES.map(s => (
              <button key={s.label} className={`schedule-option ${medForm.schedule.label === s.label ? 'selected' : ''}`}
                onClick={() => handleMedChange('schedule', s)}>
                <span className="sched-label">{s.label}</span>
                {s.days > 0 && <span className="sched-meta">{s.days}d × {s.dosesPerDay}/day</span>}
              </button>
            ))}
          </div>
          <div className="form-section">
            <label className="form-label-s">Start Date</label>
            <input type="date" className="settings-input" value={medForm.startDate}
              onChange={e => handleMedChange('startDate', e.target.value)} />
          </div>
          <button className={`save-med-btn ${medSaved ? 'saved' : ''}`} onClick={handleSaveMedication}
            disabled={savingMed || medSaved}>
            {medSaved ? <><Icons.check /> Saved!</> : savingMed ? <><Icons.spinner /> Saving…</> : 'Start Treatment'}
          </button>
        </div>
      )}

      {/* REMINDERS */}
      {activeTab === 'reminders' && (
        <div className="tab-content">
          <div className="tab-intro"><h3>Smart Reminders</h3><p>Customize your dose alert schedule.</p></div>
          <div className="toggle-row">
            <div>
              <div className="toggle-label">Push Notifications</div>
              <div className="toggle-sub">Get dose alerts on your phone</div>
            </div>
            <div className={`toggle-switch ${notificationsOn ? 'on' : ''}`} onClick={() => setNotificationsOn(!notificationsOn)}>
              <div className="toggle-knob" />
            </div>
          </div>
          {notificationsOn && (
            <>
              <div className="reminder-times-card">
                <div className="reminder-time-row">
                  <div className="reminder-time-label">
                    <span className="reminder-icon"><Icons.clock /></span>
                    <span>Morning Dose</span>
                  </div>
                  <input type="time" className="time-input" value={reminderTimes.morning}
                    onChange={e => setReminderTimes(p => ({ ...p, morning: e.target.value }))} />
                </div>
                <div className="reminder-time-row">
                  <div className="reminder-time-label">
                    <span className="reminder-icon"><Icons.clock /></span>
                    <span>Evening Dose</span>
                  </div>
                  <input type="time" className="time-input" value={reminderTimes.evening}
                    onChange={e => setReminderTimes(p => ({ ...p, evening: e.target.value }))} />
                </div>
              </div>
              <div className="info-box">
                <Icons.bell />
                <p>Alerts escalate from gentle to urgent. SMS backup is sent if you're offline.</p>
              </div>
              <button className="save-med-btn" onClick={handleSaveReminders}>
                <Icons.check /> Save Reminder Times
              </button>
            </>
          )}
        </div>
      )}

      {/* PARTNER - UPDATED WITH DAVE */}
      {activeTab === 'partner' && (
        <div className="tab-content">
          <div className="tab-intro">
            <h3>Accountability Partners</h3>
            <p>Add a registered friend or family member to keep you on track. Search by email or phone number.</p>
          </div>
          
          {/* Search Input */}
          <div className="partner-search-container">
            <div className="partner-search-row">
              <input 
                className="settings-input partner-search-input" 
                placeholder="Search by email (user@example.com) or phone (08123456789)…"
                value={partnerSearch} 
                onChange={e => { 
                  setPartnerSearch(e.target.value); 
                  setPartnerSearchResult(null); 
                  setPartnerSearchError('');
                  setShowDefaultPrompt(false);
                }}
                onKeyDown={e => e.key === 'Enter' && handlePartnerSearch()} 
              />
              <button 
                className="search-btn" 
                onClick={handlePartnerSearch} 
                disabled={partnerSearching || !partnerSearch.trim()}
              >
                {partnerSearching ? <Icons.spinner /> : <Icons.search />}
              </button>
            </div>
            
            {/* Search Tips */}
            <div className="search-tips">
              <small>🔍 Try searching by:</small>
              <div className="search-examples">
                <span className="example-tag">Email: john@example.com</span>
                <span className="example-tag">Phone: 08012345678</span>
                <span className="example-tag">Phone: +2348012345678</span>
              </div>
            </div>
          </div>
          
          {/* Error Message with Dave Offer */}
          {partnerSearchError && (
            <div className={`partner-error-message ${showDefaultPrompt ? 'default-offer' : ''}`}>
              <span className="error-icon">⚠️</span>
              <p>{partnerSearchError}</p>
            </div>
          )}
          
          {/* Default Dave Offer Prompt */}
          {showDefaultPrompt && (
            <div className="default-dave-prompt">
              <div className="dave-avatar">👨</div>
              <div className="dave-info">
                <div className="dave-name">
                  <Icons.star /> Meet Dave
                </div>
                <div className="dave-description">
                  Dave is your virtual accountability partner who will help you stay on track with your medications.
                </div>
              </div>
              <button className="add-dave-btn" onClick={handleAddDefaultDave}>
                <Icons.userPlus /> Add Dave
              </button>
            </div>
          )}
          
          {/* Search Result */}
          {partnerSearchResult && (
            <div className="partner-result-card">
              <div className="partner-avatar">
                {partnerSearchResult.name?.[0]?.toUpperCase() || '?'}
              </div>
              <div className="partner-info">
                <div className="partner-name">{partnerSearchResult.name}</div>
                <div className="partner-email">{partnerSearchResult.email}</div>
                {partnerSearchResult.phone && (
                  <div className="partner-phone"><Icons.phone /> {partnerSearchResult.phone}</div>
                )}
              </div>
              <button 
                className="add-partner-btn" 
                onClick={handleAddPartner} 
                disabled={addingPartner}
                title="Add as partner"
              >
                {addingPartner ? <Icons.spinner /> : <Icons.userPlus />}
              </button>
            </div>
          )}
          
          {/* Partners List */}
          {myPartners.length > 0 && (
            <div className="my-partners-list">
              <label className="form-label-s" style={{ marginBottom: 10, display: 'block' }}>
                My Partners ({myPartners.length})
              </label>
              {myPartners.map(p => (
                <div key={p._id || p.id || p.email} className={`partner-result-card partner-active ${p.isDefault ? 'default-partner' : ''}`}>
                  <div className={`partner-avatar ${p.isDefault ? 'dave-avatar-icon' : 'partner-avatar-active'}`}>
                    {p.isDefault ? '👨' : (p.name?.[0]?.toUpperCase() || '?')}
                  </div>
                  <div className="partner-info">
                    <div className="partner-name">
                      {p.name}
                      {p.isDefault && <span className="default-badge">Virtual Partner</span>}
                    </div>
                    <div className="partner-email">{p.email}</div>
                    {p.phone && <div className="partner-phone"><Icons.phone /> {p.phone}</div>}
                    {p.isDefault && (
                      <div className="partner-bio">💪 Your dedicated accountability partner who never misses a reminder!</div>
                    )}
                  </div>
                  <button 
                    className="remove-partner-btn" 
                    onClick={() => handleRemovePartner(p._id || p.id || p.email, p.isDefault)}
                    title="Remove partner"
                  >
                    <Icons.trash />
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {/* Empty State */}
          {myPartners.length === 0 && !partnerSearchResult && !partnerSearchError && !showDefaultPrompt && (
            <div className="info-box" style={{ marginTop: 16 }}>
              <Icons.users />
              <p>No partners yet. Search by email or phone number above to add someone who can support your treatment journey.</p>
            </div>
          )}
        </div>
      )}

      {/* LANGUAGE */}
      {activeTab === 'language' && (
        <div className="tab-content">
          <div className="tab-intro"><h3>App Language</h3><p>Choose the language for voice alerts and adherence messages.</p></div>
          <div className="lang-grid">
            {LANGUAGES.map(l => (
              <button key={l.id} className={`lang-option ${language === l.id ? 'selected' : ''}`}
                onClick={() => handleLangChange(l.id)}>
                <span className="lang-name">{l.label}</span>
                <span className="lang-native">{l.native}</span>
                {language === l.id && <span className="lang-check"><Icons.check /></span>}
              </button>
            ))}
          </div>
          <div className="info-box">
            <Icons.globe />
            <p>Voice reminders and dose verification messages will be spoken in your chosen language.</p>
          </div>
        </div>
      )}

      {/* REWARDS */}
      {activeTab === 'incentives' && (
        <div className="tab-content">
          <div className="tab-intro"><h3>Rewards</h3><p>Claim your airtime for completing a full treatment course.</p></div>
          {completedMeds.length > 0 ? (
            completedMeds.map(med => (
              <div key={med._id} className="incentive-card">
                <div className="incentive-icon"><Icons.trophy /></div>
                <div className="incentive-title">Course Complete!</div>
                <div className="incentive-desc">You finished your {med.name} treatment.</div>
                <button className="claim-btn" onClick={() => { setRewardMed(med); setShowRewardModal(true); }}>
                  <Icons.gift /> Claim ₦500 Airtime
                </button>
              </div>
            ))
          ) : (
            <div className="info-box">
              <Icons.trophy />
              <p>Complete a verified treatment course to unlock your airtime reward.</p>
            </div>
          )}
        </div>
      )}

      {/* Reminder Saved Popup */}
      {showReminderSaved && (
        <div className="toast-popup">
          <span className="toast-icon"><Icons.check /></span>
          Reminder times saved!
        </div>
      )}

      {/* Reward Claim Modal */}
      {showRewardModal && (
        <div className="modal-overlay" onClick={() => { if (!rewardClaimed) setShowRewardModal(false); }}>
          <div className="modal-card reward-modal" onClick={e => e.stopPropagation()}>
            {!rewardClaimed ? (
              <>
                <div className="reward-trophy"><Icons.trophy /></div>
                <h3 className="modal-title">Claim Your Reward</h3>
                <p className="modal-sub">Select your network to receive ₦500 airtime.</p>
                <div className="network-grid">
                  {NETWORKS.map(n => (
                    <button key={n.id} className={`network-btn ${selectedNetwork === n.id ? 'selected' : ''}`}
                      style={{ '--net-color': n.color, '--net-text': n.textColor }}
                      onClick={() => setSelectedNetwork(n.id)}>
                      {n.name}
                    </button>
                  ))}
                </div>
                <div className="modal-actions">
                  <button className="modal-btn modal-btn-cancel" onClick={() => setShowRewardModal(false)}>Later</button>
                  <button className="modal-btn modal-btn-confirm reward-confirm"
                    disabled={!selectedNetwork || claimingReward} onClick={handleClaimReward}>
                    {claimingReward ? <><Icons.spinner /> Claiming…</> : <><Icons.gift /> Claim ₦500</>}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="reward-trophy claimed"><Icons.check /></div>
                <h3 className="modal-title">Reward Sent!</h3>
                <p className="modal-sub">Your ₦500 airtime has been sent to your {NETWORKS.find(n => n.id === selectedNetwork)?.name} number. Keep completing your treatments to earn more!</p>
                <button className="modal-btn modal-btn-confirm" style={{ marginTop: 8 }}
                  onClick={() => { setShowRewardModal(false); setRewardClaimed(false); setSelectedNetwork(''); }}>
                  Done
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}