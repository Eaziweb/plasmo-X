  import React, { useState, useEffect, useRef, useCallback } from 'react';
  import { useNavigate } from 'react-router-dom';
  import api from '../../utils/api';
  import '../../styles/userMedications.css';

  const MEDICATION_DRUGS = ['Artemether-Lumefantrine', 'Coartem', 'Lonart', 'Lufarten DS', 'SP (Fansidar)', 'Artesunate', 'Quinine', 'Other'];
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

  const MALARIA_MESSAGES = {
    English: [
      "Remember, completing your full course prevents drug resistance!",
      "Great job! Stopping early can cause malaria to return stronger.",
      "You're doing great. Finish all doses to fully clear the parasite.",
      "Consistent dosing is key. Malaria parasites fight back if you stop early.",
      "Stay strong! Full adherence ensures complete recovery.",
      "Well done! Incomplete treatment causes resistance in your community.",
    ],
    Yoruba: [
      "Rántí pé mímu oogun rẹ tán patapata ṣe ìdènà ìdínkù agbára oogun!",
      "Dára! Dádúró kíákíá lè jẹ kí ibà padà pẹ̀lú agbára.",
      "O ń ṣe dára. Parí gbogbo oogun lati pa germs run patapata.",
      "Mímu oogun lójoojúmọ̀ ṣe pàtàkì. Awọn germs ibà ja padà tí o bá dádúró.",
      "Ṣe àgídí! Bíbẹ̀rẹ̀ èyí tán ń ríi dájú pé o yọ̀ pátápátá.",
      "Tó dára! Ìtọ́jú aipe ń fa ìdínkù agbára oogun ní àwùjọ.",
    ],
    Hausa: [
      "Ka tuna, kammala duk kwayoyin hana tsayin daka ga magani!",
      "Kyau! Tsayawa da wuri na iya mayar da zazzabi mai ƙarfi.",
      "Kana aikata kyau. Kammala duk kashi don kashe ƙwayoyin cuta gaba ɗaya.",
      "Shan magani kowace rana yana da muhimmanci. Ƙwayoyin zazzabi suna komawa.",
      "Ci gaba! Cikakken bin umurni yana tabbatar da cikakken murmurewa.",
      "Sannu! Rashin kammala magani yana haifar da tsayin daka a al'umma.",
    ],
    Igbo: [
      "Cheta, ịnye ọgwụ ọ bụla na-egbochi ọgwụ ịnakọta ike!",
      "Ọ dị mma! Ịkwụsị oge na-adịghị mma nwere ike me ka ọrịa ọjị lọghachi.",
      "Ị na-eme nke ọma. Mechee ọgwụ niile iji gbuo nje kpamkpam.",
      "Ịṅụ ọgwụ kwa ụbọchị dị mkpa. Nje ọjị na-alọghachi ma ị kwụsị oge.",
      "Nọ ike! Izuzu ịrụ ọrụ n'ụzọ zuru ezu na-ejide na ọ ga-emecha.",
      "Ọ dị mma! Ọgwụ na-ezughị ezu na-eme ka ọgwụ adịghị arụ ọrụ n'obodo.",
    ],
  };

  // Confetti component
  function Confetti({ active }) {
    const canvasRef = useRef(null);
    useEffect(() => {
      if (!active) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const pieces = Array.from({ length: 120 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        r: Math.random() * 8 + 4,
        color: ['#c0392b','#f39c12','#27ae60','#2980b9','#8e44ad','#e74c3c'][Math.floor(Math.random()*6)],
        speed: Math.random() * 4 + 2,
        angle: Math.random() * 360,
        spin: (Math.random() - 0.5) * 6,
      }));
      let frame;
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.angle * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
          ctx.restore();
          p.y += p.speed;
          p.angle += p.spin;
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

  // SVG Icons
  const Icons = {
    pill: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.5 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7.5"/><path d="m21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0 3.004 3.004z"/><path d="m16.374 20.626-1.418 1.42a2.82 2.82 0 0 1-4-4l1.42-1.42"/></svg>,
    check: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
    camera: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>,
    gift: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 12v10H4V12"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>,
    close: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    calendar: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    plus: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    trophy: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>,
    spinner: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="spin-icon"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>,
  };

  export default function UserMedications() {
    const navigate = useNavigate();
    const [medications, setMedications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [verifyDose, setVerifyDose] = useState(null);
    const [photo, setPhoto] = useState(null);
    const [uploading, setUploading] = useState(false);
    const fileRef = useRef();
    const [language, setLanguage] = useState(() => localStorage.getItem('dosebuddy_lang') || 'English');

    // Add medication state
    const [isAddingMedication, setIsAddingMedication] = useState(false);
    const [savingMed, setSavingMed] = useState(false);
    const [medForm, setMedForm] = useState({
      name: '', customName: '', schedule: DOSE_SCHEDULES[0], customDays: 3,
      startDate: new Date().toISOString().slice(0, 10),
    });

    // Reward state
    const [showRewardModal, setShowRewardModal] = useState(false);
    const [rewardMed, setRewardMed] = useState(null);
    const [selectedNetwork, setSelectedNetwork] = useState('');
    const [claimingReward, setClaimingReward] = useState(false);
    const [rewardClaimed, setRewardClaimed] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => { fetchMeds(); }, []);

    const fetchMeds = async () => {
      try {
        const res = await api.get('/medications/my');
        setMedications(res.data || []);
      } catch { setMedications([]); }
      finally { setLoading(false); }
    };

    const getRandomMessage = (lang) => {
      const msgs = MALARIA_MESSAGES[lang] || MALARIA_MESSAGES['English'];
      return msgs[Math.floor(Math.random() * msgs.length)];
    };

    const handleTakeDose = (medId, doseIndex) => {
      const msg = getRandomMessage(language);
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(msg);
        utter.lang = language === 'Yoruba' ? 'yo' : language === 'Hausa' ? 'ha' : language === 'Igbo' ? 'ig' : 'en-NG';
        window.speechSynthesis.speak(utter);
      }
      setVerifyDose({ medId, doseIndex, msg });
    };

    const handlePhotoChange = (e) => {
      const file = e.target.files[0];
      if (file) setPhoto(file);
    };

    const handleVerifySubmit = async () => {
      if (!photo) { alert('Please take a photo of your pill'); return; }
      setUploading(true);

      setMedications(prev => prev.map(m => {
        if (m._id !== verifyDose.medId) return m;
        const doses = [...(m.doses || [])];
        doses[verifyDose.doseIndex] = { ...doses[verifyDose.doseIndex], taken: true, takenAt: new Date() };
        const takenCount = doses.filter(d => d.taken).length;
        const completionPct = Math.round((takenCount / doses.length) * 100);
        const newStatus = completionPct === 100 ? 'completed' : m.status;
        return { ...m, doses, completionPercentage: completionPct, status: newStatus };
      }));

      const prevVerifyDose = { ...verifyDose };
      setVerifyDose(null);
      setPhoto(null);

      try {
        const formData = new FormData();
        formData.append('photo', photo);
        formData.append('doseIndex', prevVerifyDose.doseIndex);
        await api.post(`/medications/${prevVerifyDose.medId}/verify-dose`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        const res = await api.get('/medications/my');
        const updatedMeds = res.data || [];
        setMedications(updatedMeds);

        // Check if course just completed
        const completedMed = updatedMeds.find(m => m._id === prevVerifyDose.medId && m.status === 'completed' && !m.rewardClaimed);
        if (completedMed) {
          setTimeout(() => {
            setRewardMed(completedMed);
            setShowRewardModal(true);
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 6000);
          }, 500);
        }
      } catch (err) {
        console.error("Verification failed", err);
      } finally {
        setUploading(false);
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
        fetchMeds();
      } catch (err) {
        alert(err?.response?.data?.error || 'Failed to claim reward');
      } finally {
        setClaimingReward(false);
      }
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
          name: drugName, startDate: medForm.startDate, startTime: '08:00',
          endDate: getEndDate(), endTime: '20:00',
          dosesPerDay: medForm.schedule.dosesPerDay,
          totalDays: medForm.schedule.label === 'Custom' ? parseInt(medForm.customDays) : medForm.schedule.days,
          doses: buildDoses(), status: 'active',
        };
        await api.post('/medications', payload);
        setIsAddingMedication(false);
        fetchMeds();
      } catch (err) {
        alert(err?.response?.data?.error || 'Failed to save medication');
      } finally { setSavingMed(false); }
    };

    const getDoseStatus = (dose) => dose?.taken ? 'completed' : 'available';

    const activeMed = medications.find(m => m.status === 'active');
    const pastMeds = medications.filter(m => m.status !== 'active');

    if (loading) return (
      <div className="med-loading">
        <div className="loading-spinner-wrap">
          <span className="loading-icon"><Icons.pill /></span>
        </div>
      </div>
    );

    return (
      <div className="med-page">
        <Confetti active={showConfetti} />

        <div className="med-header">
          <div className="med-header-row">
            <h1 className="med-title">Dose<span>Buddy</span></h1>
            {!activeMed && !isAddingMedication && (
              <button className="add-med-fab" onClick={() => setIsAddingMedication(true)}>
                <Icons.plus />
              </button>
            )}
          </div>
        </div>

        {!activeMed && !isAddingMedication ? (
          <div className="no-med-state">
            <div className="no-med-icon"><Icons.pill /></div>
            <p className="no-med-text">No active treatment plan.</p>
            <button className="start-treatment-btn" onClick={() => setIsAddingMedication(true)}>
              <Icons.plus /> Start a Treatment Plan
            </button>
          </div>
        ) : (
          <>
            {isAddingMedication && (
              <div className="add-med-form">
                <div className="add-med-form-header">
                  <h3>New Treatment</h3>
                  <button className="icon-btn" onClick={() => setIsAddingMedication(false)}><Icons.close /></button>
                </div>
                <div className="form-section">
                  <label className="form-label-s">Select Drug</label>
                  <div className="drug-grid">
                    {MEDICATION_DRUGS.map(d => (
                      <button key={d} className={`drug-option ${medForm.name === d ? 'selected' : ''}`}
                        onClick={() => handleMedChange('name', d)}>{d}</button>
                    ))}
                  </div>
                </div>
                {medForm.name === 'Other' && (
                  <div className="form-section">
                    <label className="form-label-s">Custom Name</label>
                    <input className="settings-input" placeholder="Enter drug name" value={medForm.customName}
                      onChange={e => handleMedChange('customName', e.target.value)} />
                  </div>
                )}
                <div className="form-section">
                  <label className="form-label-s">Schedule</label>
                  {DOSE_SCHEDULES.map(s => (
                    <button key={s.label} className={`schedule-option ${medForm.schedule.label === s.label ? 'selected' : ''}`}
                      onClick={() => handleMedChange('schedule', s)}>
                      <span className="sched-label">{s.label}</span>
                      {s.days > 0 && <span className="sched-meta">{s.days}d × {s.dosesPerDay}/day</span>}
                    </button>
                  ))}
                  {medForm.schedule.label === 'Custom' && (
                    <input type="number" className="settings-input" style={{ marginTop: 8 }}
                      placeholder="Number of days" value={medForm.customDays}
                      onChange={e => handleMedChange('customDays', e.target.value)} min={1} max={14} />
                  )}
                </div>
                <div className="form-section">
                  <label className="form-label-s">Start Date</label>
                  <div className="date-input-wrap">
                    <span className="date-icon"><Icons.calendar /></span>
                    <input type="date" className="settings-input date-input" value={medForm.startDate}
                      onChange={e => handleMedChange('startDate', e.target.value)} />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn-secondary" onClick={() => setIsAddingMedication(false)}>Cancel</button>
                  <button className="btn-primary" onClick={handleSaveMedication} disabled={savingMed}>
                    {savingMed ? <><Icons.spinner /> Saving…</> : 'Start Treatment'}
                  </button>
                </div>
              </div>
            )}

            {activeMed && (
              <div className="active-med-section">
                <div className="med-info-card">
                  <div className="med-name-row">
                    <span className="med-icon-wrap"><Icons.pill /></span>
                    <div>
                      <div className="med-name">{activeMed.name}</div>
                      <div className="med-start">Started {new Date(activeMed.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</div>
                    </div>
                    {activeMed.status === 'completed' && !activeMed.rewardClaimed && (
                      <button className="claim-quick-btn" onClick={() => { setRewardMed(activeMed); setShowRewardModal(true); }}>
                        <Icons.gift /> Claim
                      </button>
                    )}
                  </div>
                  <div className="med-progress-section">
                    <div className="progress-label-row">
                      <span>Progress</span>
                      <span className="med-pct">{activeMed.completionPercentage || 0}%</span>
                    </div>
                    <div className="med-progress-wrap">
                      <div className="med-progress-fill" style={{ width: `${activeMed.completionPercentage || 0}%` }} />
                    </div>
                  </div>
                </div>

                <div className="doses-timeline">
                  {(activeMed.doses || []).map((dose, i) => {
                    const status = getDoseStatus(dose);
                    return (
                      <div key={i} className={`dose-row ${status}`}>
                        <div className="dose-dot" />
                        <span className="dose-label">Day {Math.floor(i / (activeMed.dosesPerDay || 2)) + 1} · Dose {i + 1}</span>
                        {status === 'completed' && (
                          <span className="dose-badge done"><Icons.check /> Verified</span>
                        )}
                        {status === 'available' && (
                          <button className="dose-badge verify" onClick={() => handleTakeDose(activeMed._id, i)}>
                            Take & Verify
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}

        {pastMeds.length > 0 && (
          <div className="past-meds-section">
            <h3 className="section-title">History</h3>
            {pastMeds.map(m => (
              <div key={m._id} className="past-med-card">
                <span className="past-med-icon"><Icons.pill /></span>
                <div className="past-med-info">
                  <div className="past-med-name">{m.name}</div>
                  <div className="past-med-date">{new Date(m.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                </div>
                <div className="past-med-right">
                  <span className={`past-med-status ${m.status}`}>{m.status}</span>
                  {m.status === 'completed' && !m.rewardClaimed && (
                    <button className="small-claim-btn" onClick={() => { setRewardMed(m); setShowRewardModal(true); }}>
                      <Icons.gift />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Verify Dose Modal */}
        {verifyDose && (
          <div className="modal-overlay" onClick={() => { setVerifyDose(null); setPhoto(null); }}>
            <div className="modal-card" onClick={e => e.stopPropagation()}>
              <div className="modal-icon-header verify-header">
                <div className="modal-icon-circle"><Icons.camera /></div>
              </div>
              <h3 className="modal-title">Verify Dose</h3>
              {verifyDose.msg && (
                <p className="modal-adherence-msg">{verifyDose.msg}</p>
              )}
              <p className="modal-sub">Take a photo of your pill to verify you took it.</p>
              <div className="photo-area" onClick={() => fileRef.current?.click()}>
                {photo
                  ? <img src={URL.createObjectURL(photo)} alt="Pill" className="pill-preview" />
                  : <><div className="camera-icon"><Icons.camera /></div><span>Tap to open camera</span></>}
              </div>
              <input ref={fileRef} type="file" accept="image/*" capture="environment"
                onChange={handlePhotoChange} style={{ display: 'none' }} />
              <div className="modal-actions">
                <button className="modal-btn modal-btn-cancel" onClick={() => { setVerifyDose(null); setPhoto(null); }}>Cancel</button>
                <button className="modal-btn modal-btn-confirm" onClick={handleVerifySubmit} disabled={uploading}>
                  {uploading ? <><Icons.spinner /> Verifying…</> : <><Icons.check /> Confirm</>}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reward Modal */}
        {showRewardModal && (
          <div className="modal-overlay" onClick={() => { if (!rewardClaimed) setShowRewardModal(false); }}>
            <div className="modal-card reward-modal" onClick={e => e.stopPropagation()}>
              {!rewardClaimed ? (
                <>
                  <div className="reward-trophy"><Icons.trophy /></div>
                  <h3 className="modal-title">Course Complete!</h3>
                  <p className="modal-sub">Amazing! You completed your full treatment. Claim your ₦500 airtime reward.</p>
                  <div className="network-grid">
                    {NETWORKS.map(n => (
                      <button key={n.id}
                        className={`network-btn ${selectedNetwork === n.id ? 'selected' : ''}`}
                        style={{ '--net-color': n.color, '--net-text': n.textColor }}
                        onClick={() => setSelectedNetwork(n.id)}>
                        {n.name}
                      </button>
                    ))}
                  </div>
                  <div className="modal-actions">
                    <button className="modal-btn modal-btn-cancel" onClick={() => setShowRewardModal(false)}>Later</button>
                    <button className="modal-btn modal-btn-confirm reward-confirm"
                      disabled={!selectedNetwork || claimingReward}
                      onClick={handleClaimReward}>
                      {claimingReward ? <><Icons.spinner /> Claiming…</> : <><Icons.gift /> Claim ₦500</>}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="reward-trophy claimed"><Icons.check /></div>
                  <h3 className="modal-title">Reward Sent!</h3>
                  <p className="modal-sub">Your ₦500 airtime has been sent to your {NETWORKS.find(n => n.id === selectedNetwork)?.name} number. Well done on completing your treatment!</p>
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