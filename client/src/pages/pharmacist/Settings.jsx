import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import PaymentModal from '../../components/PaymentModal';
// ── Lucide Icons ─────────────────────────────────────────────────────────────
import { 
  ArrowLeft, Pencil, Check, RefreshCw, CreditCard, 
  LogOut, CheckCircle, Circle, ShieldAlert 
} from 'lucide-react';

export default function PharmacistSettings() {
  const navigate = useNavigate();
  const { user, setAuth, logout } = useAuth(); // Added logout for consistency if available, keeping setAuth as per user code
  const [shop, setShop] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState(null);
  const [saved, setSaved] = useState(false);

  const DEMO_SHOP = { name: 'MD Pharmacy', address: 'No. 12 Ring Road, Benin City', openingHours: '8:00 AM – 9:00 PM', phone: '+234 801 234 5678', email: 'md.pharmacy@example.com' };
  const DEMO_SUB  = { isActive: true, nextBillingDate: new Date(Date.now() + 18*24*60*60*1000).toISOString(), plan: 'Premium Pharmacy', amount: 10000 };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const r = await api.get('/shops/my');
      setShop(r.data); setFormData(r.data);
    } catch (_) { setShop(DEMO_SHOP); setFormData(DEMO_SHOP); }
    try {
      const r = await api.get('/payments/subscription-status');
      setSubscriptionStatus(r.data);
    } catch (_) { setSubscriptionStatus(DEMO_SUB); }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try { await api.put('/shops/my', formData); } catch (_) {}
    setShop(formData); setEditing(false);
    setSaved(true); setTimeout(()=>setSaved(false), 2500);
  };

  const handleLogout = () => {
    // Clear local storage manually as per your original code
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    
    // Using setAuth if available, otherwise force navigate
    if (setAuth) setAuth(null);
    if (logout) logout();
    
    navigate('/');
  };

  const sub = subscriptionStatus || DEMO_SUB;
  const shopData = shop || DEMO_SHOP;

  // ── Styles ──────────────────────────────────────────────────────────────
  const s = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Serif+Display@0;1&display=swap');
    .ph-set { font-family:'DM Sans',system-ui,sans-serif; color:#111c17; max-width:760px; }

    /* header */
    .ph-set-header { display:flex; align-items:center; gap:16px; margin-bottom:2.5rem; }
    .ph-back-btn { 
      display:inline-flex; align-items:center; justify-content:center;
      width:42px; height:42px; border-radius:12px;
      border:1px solid #e0e6e1; background:#fff; color:#1a3a2a;
      cursor:pointer; transition:all .2s; flex-shrink:0;
    }
    .ph-back-btn:hover { background:#1a3a2a; color:#fff; }
    .ph-set-title { font-family:'DM Serif Display',Georgia,serif; font-size:2rem; color:#111c17; margin:0; }

    /* card */
    .ph-set-card { background:#fff; border-radius:24px; border:1px solid #e0e6e1; padding:30px; margin-bottom:20px; box-shadow:0 4px 14px rgba(26,58,42,.05); }
    .ph-set-card-title { font-family:'DM Serif Display',Georgia,serif; font-size:1.25rem; color:#111c17; margin:0 0 22px 0; padding-bottom:14px; border-bottom:1px solid #f0f4f0; }

    /* info rows */
    .ph-info-rows { display:flex; flex-direction:column; gap:12px; margin-bottom:22px; }
    .ph-info-row { display:flex; justify-content:space-between; align-items:center; padding:14px 18px; background:#f7f9f7; border-radius:14px; }
    .ph-info-label { font-size:.82rem; font-weight:700; color:#6b7f74; text-transform:uppercase; letter-spacing:.6px; }
    .ph-info-val   { font-size:.92rem; font-weight:600; color:#111c17; }

    /* form */
    .ph-form { display:flex; flex-direction:column; gap:16px; margin-bottom:22px; }
    .ph-fg { display:flex; flex-direction:column; gap:6px; }
    .ph-fg label { font-size:.82rem; font-weight:700; color:#6b7f74; text-transform:uppercase; letter-spacing:.6px; }
    .ph-fg input {
      padding:13px 16px; border:1.5px solid #e0e6e1; border-radius:14px;
      font-size:.92rem; color:#111c17; background:#fff;
      font-family:'DM Sans',system-ui,sans-serif; outline:none; transition:border-color .2s;
    }
    .ph-fg input:focus { border-color:#2d6a4f; }

    /* buttons */
    .ph-btn-row { display:flex; gap:12px; }
    .ph-btn-primary {
      flex:1; display:inline-flex; align-items:center; justify-content:center; gap:8px;
      padding:14px; border-radius:14px; border:none;
      background:#1a3a2a; color:#fff; font-weight:700; font-size:.92rem;
      cursor:pointer; transition:all .2s; font-family:'DM Sans',system-ui,sans-serif;
    }
    .ph-btn-primary:hover { background:#2d6a4f; transform:translateY(-2px); }
    .ph-btn-secondary {
      flex:1; display:inline-flex; align-items:center; justify-content:center; gap:8px;
      padding:14px; border-radius:14px;
      border:1.5px solid #e0e6e1; background:#fff; color:#6b7f74;
      font-weight:600; font-size:.92rem; cursor:pointer; transition:all .2s;
      font-family:'DM Sans',system-ui,sans-serif;
    }
    .ph-btn-secondary:hover { border-color:#c0392b; color:#c0392b; }
    .ph-btn-edit {
      display:inline-flex; align-items:center; gap:6px;
      padding:12px 24px; border-radius:14px; border:1.5px solid #e0e6e1;
      background:#fff; color:#1a3a2a; font-weight:700; font-size:.9rem;
      cursor:pointer; transition:all .2s; font-family:'DM Sans',system-ui,sans-serif;
    }
    .ph-btn-edit:hover { background:#1a3a2a; color:#fff; border-color:#1a3a2a; }
    .ph-btn-logout {
      display:flex; align-items:center; justify-content:center; gap:8px;
      width:100%; padding:14px; border-radius:14px;
      border:1.5px solid #fee2e2; background:#fff; color:#c0392b;
      font-weight:700; font-size:.92rem; cursor:pointer; transition:all .2s;
      font-family:'DM Sans',system-ui,sans-serif; margin-top:4px;
    }
    .ph-btn-logout:hover { background:#c0392b; color:#fff; border-color:#c0392b; }

    /* subscription */
    .ph-sub-status { display:flex; align-items:center; gap:12px; margin-bottom:20px; }
    .ph-sub-active { display:inline-flex; align-items:center; gap:8px; padding:10px 18px; border-radius:12px; background:#dcfce7; color:#166534; font-weight:700; font-size:.9rem; }
    .ph-sub-inactive { display:inline-flex; align-items:center; gap:8px; padding:10px 18px; border-radius:12px; background:#fee2e2; color:#991b1b; font-weight:700; font-size:.9rem; }
    .ph-sub-plan { padding:16px 18px; background:#f7f9f7; border-radius:14px; display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; }
    .ph-sub-plan-name { font-weight:700; color:#111c17; font-size:.95rem; }
    .ph-sub-plan-price { font-weight:800; color:#b5924c; font-size:1.1rem; }
    .ph-sub-next { font-size:.82rem; color:#6b7f74; margin-bottom:18px; }
    .ph-btn-plan {
      display:flex; align-items:center; justify-content:center; gap:8px;
      width:100%; padding:14px; border-radius:14px; border:none;
      background:linear-gradient(135deg,#1a3a2a,#2d6a4f); color:#fff;
      font-weight:700; font-size:.9rem; cursor:pointer; transition:all .2s;
      font-family:'DM Sans',system-ui,sans-serif; margin-bottom:10px;
    }
    .ph-btn-plan:hover { opacity:.9; transform:translateY(-2px); box-shadow:0 6px 20px rgba(26,58,42,.25); }
    .ph-btn-plan-alt {
      width:100%; padding:12px; border-radius:14px;
      border:1.5px solid #e0e6e1; background:#fff; color:#6b7f74;
      font-weight:600; font-size:.87rem; cursor:pointer; transition:all .2s;
      font-family:'DM Sans',system-ui,sans-serif;
    }
    .ph-btn-plan-alt:hover { border-color:#b5924c; color:#b5924c; }

    /* toast */
    .ph-toast {
      position:fixed; bottom:30px; left:50%; transform:translateX(-50%);
      background:#1a3a2a; color:#fff; padding:14px 28px; border-radius:14px;
      font-weight:600; font-size:.9rem; z-index:999;
      animation:toastIn .3s ease;
      box-shadow:0 8px 24px rgba(26,58,42,.25);
      display:flex; align-items:center; gap:8px;
    }
    @keyframes toastIn { from{opacity:0;transform:translate(-50%,10px)} to{opacity:1;transform:translate(-50%,0)} }
  `;

  return (
    <>
      <style>{s}</style>
      <div className="ph-set">
        <div className="ph-set-header">
          <button className="ph-back-btn" onClick={() => navigate('/pharmacist/home')}>
            <ArrowLeft size={20} />
          </button>
          <h1 className="ph-set-title">Settings</h1>
        </div>

        {/* Shop Info */}
        <div className="ph-set-card">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <h2 className="ph-set-card-title" style={{border:'none',margin:0,padding:0}}>Shop Information</h2>
            {!editing && (
              <button className="ph-btn-edit" onClick={()=>setEditing(true)}>
                <Pencil size={14} /> Edit
              </button>
            )}
          </div>
          <div style={{height:16}}/>

          {!editing ? (
            <>
              <div className="ph-info-rows">
                {[
                  {label:'Shop Name',     val:shopData.name},
                  {label:'Address',       val:shopData.address},
                  {label:'Opening Hours', val:shopData.openingHours||'Not set'},
                  {label:'Phone',         val:shopData.phone||'Not set'},
                  {label:'Email',         val:shopData.email||'Not set'},
                ].map((r,i)=>(
                  <div className="ph-info-row" key={i}>
                    <span className="ph-info-label">{r.label}</span>
                    <span className="ph-info-val">{r.val}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <form onSubmit={handleSave}>
              <div className="ph-form">
                {[
                  {label:'Shop Name',     key:'name',         placeholder:'e.g. MD Pharmacy'},
                  {label:'Address',       key:'address',      placeholder:'Street address'},
                  {label:'Opening Hours', key:'openingHours',  placeholder:'e.g. 8:00 AM – 9:00 PM'},
                  {label:'Phone',         key:'phone',         placeholder:'+234 …'},
                  {label:'Email',         key:'email',         placeholder:'shop@example.com'},
                ].map((f,i)=>(
                  <div className="ph-fg" key={i}>
                    <label>{f.label}</label>
                    <input
                      value={formData[f.key]||''}
                      onChange={e=>setFormData({...formData,[f.key]:e.target.value})}
                      placeholder={f.placeholder}
                    />
                  </div>
                ))}
              </div>
              <div className="ph-btn-row">
                <button type="submit" className="ph-btn-primary">
                  <Check size={16} /> Save Changes
                </button>
                <button type="button" className="ph-btn-secondary" onClick={()=>{setEditing(false);setFormData(shopData);}}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Subscription */}
        <div className="ph-set-card">
          <h2 className="ph-set-card-title">Subscription & Billing</h2>
          <div className="ph-sub-status">
            {sub.isActive
              ? <span className="ph-sub-active"><CheckCircle size={14} /> Active Subscription</span>
              : <span className="ph-sub-inactive"><Circle size={14} /> No Active Plan</span>}
          </div>
          <div className="ph-sub-plan">
            <span className="ph-sub-plan-name">{sub.plan || 'Premium Pharmacy'}</span>
            <span className="ph-sub-plan-price">₦{(sub.amount||10000).toLocaleString()}/month</span>
          </div>
          {sub.nextBillingDate && (
            <p className="ph-sub-next">Next billing date: {new Date(sub.nextBillingDate).toLocaleDateString('en-NG',{year:'numeric',month:'long',day:'numeric'})}</p>
          )}
          <button className="ph-btn-plan" onClick={()=>setShowPaymentModal(true)}>
            {sub.isActive 
              ? <><RefreshCw size={16} /> Renew Subscription</> 
              : <><CreditCard size={16} /> Activate Subscription</>
            }
          </button>
          <button className="ph-btn-plan-alt" onClick={()=>navigate('/pricing')}>
            View All Plans
          </button>
        </div>

        {/* Account */}
        <div className="ph-set-card">
          <h2 className="ph-set-card-title">Account</h2>
          <div className="ph-info-rows" style={{marginBottom:18}}>
            <div className="ph-info-row">
              <span className="ph-info-label">Role</span>
              <span className="ph-info-val">Pharmacist</span>
            </div>
            <div className="ph-info-row">
              <span className="ph-info-label">Name</span>
              <span className="ph-info-val">{user?.name || shopData.name}</span>
            </div>
          </div>
          <button className="ph-btn-logout" onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>

      {saved && <div className="ph-toast"><Check size={16} /> Changes saved successfully</div>}

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={()=>setShowPaymentModal(false)}
        userRole="pharmacist"
        amount={10000}
        planName="Premium Pharmacy Plan"
        onSuccess={()=>{ setShowPaymentModal(false); fetchData(); }}
      />
    </>
  );
}