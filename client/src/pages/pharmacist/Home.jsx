  import React, { useState, useEffect } from 'react';
  import { useNavigate } from 'react-router-dom';
  import { useAuth } from '../../context/AuthContext';
  import api from '../../utils/api';
  // ── Lucide Icons ─────────────────────────────────────────────────────────────
  import { 
    CheckCircle, Clock, CreditCard, Sparkles, 
    Box, BarChart2, Settings, Plug, 
    Monitor, Smartphone, FileSpreadsheet, X 
  } from 'lucide-react';

  // ── Demo Data ───────────────────────────────────────────────────────────────
  const DEMO_SHOP = { name: 'MD Pharmacy', address: 'No. 12 Ring Road, Benin City, Edo State', verified: true, openingHours: '8:00 AM – 9:00 PM' };
  const DEMO_STATS = { totalDrugs: 34, lowStock: 5, outOfStock: 2, todaySales: 42500, weekViews: 312 };
  const DEMO_ACTIVITY = [
    { drug: 'Artemether-Lumefantrine', action: 'Restocked', time: '2h ago', qty: '+40 packs' },
    { drug: 'Artesunate-Amodiaquine', action: 'Low stock alert', time: '5h ago', qty: '16 left' },
    { drug: 'Quinine Sulphate', action: 'Out of stock', time: '1d ago', qty: '0 left' },
    { drug: 'Chloroquine 150mg', action: 'Restocked', time: '1d ago', qty: '+60 packs' },
  ];

  // ── Component ────────────────────────────────────────────────────────────────
  export default function PharmacistHome() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [shop, setShop] = useState(DEMO_SHOP);
    const [stats, setStats] = useState(DEMO_STATS);
    const [activity, setActivity] = useState(DEMO_ACTIVITY);
    const [greeting, setGreeting] = useState('');
    const [showPosModal, setShowPosModal] = useState(false);

    useEffect(() => {
      const h = new Date().getHours();
      setGreeting(h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening');
      fetchData();
    }, []);

    const fetchData = async () => {
      try {
        const r = await api.get('/shops/my');
        setShop(r.data);
      } catch (_) {}
      try {
        const r = await api.get('/shops/my/stats');
        if (r.data) setStats(r.data);
      } catch (_) {}
    };

    // ── Styles ──────────────────────────────────────────────────────────────
    const s = `
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Serif+Display:ital@0;1&display=swap');
      .ph-home { font-family:'DM Sans',system-ui,sans-serif; color:#111c17; }

      /* header */
      .ph-home-header {
        display:flex; justify-content:space-between; align-items:flex-start;
        margin-bottom:2.5rem; gap:20px; flex-wrap:wrap;
      }
      .ph-home-greet { font-size:.95rem; color:#6b7f74; font-weight:500; margin-bottom:6px; }
      .ph-home-name  { font-family:'DM Serif Display',Georgia,serif; font-size:2.6rem; color:#111c17; line-height:1.1; display:flex; align-items:center; gap:8px;}
      .ph-home-name span { color:#b5924c; }
      .ph-home-sub   { font-size:1rem; color:#6b7f74; margin-top:6px; }

      .ph-header-badges { display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
      .ph-badge-verified {
        display:inline-flex; align-items:center; gap:6px;
        padding:8px 16px; border-radius:100px;
        background:#dcfce7; color:#166534;
        font-size:.8rem; font-weight:700;
      }
      .ph-badge-hours {
        display:inline-flex; align-items:center; gap:6px;
        padding:8px 16px; border-radius:100px;
        background:#f5ead8; color:#92651a;
        font-size:.8rem; font-weight:600;
      }
      .ph-badge-pay {
        display:inline-flex; align-items:center; gap:6px;
        padding:8px 18px; border-radius:100px;
        background:#1a3a2a; color:#f5ead8;
        font-size:.8rem; font-weight:700;
        cursor:pointer; transition:all .2s; border:none;
        text-decoration:none;
      }
      .ph-badge-pay:hover { background:#b5924c; color:#fff; transform:translateY(-1px); }

      /* kpi strip */
      .ph-kpi-strip {
        display:grid; grid-template-columns:repeat(4,1fr);
        gap:20px; margin-bottom:2.5rem;
      }
      .ph-kpi {
        background:#fff; border-radius:20px;
        padding:24px 20px;
        border:1px solid #e0e6e1;
        box-shadow:0 4px 16px rgba(26,58,42,.06);
        transition:all .25s;
        position:relative; overflow:hidden;
      }
      .ph-kpi::before {
        content:''; position:absolute; top:0; left:0;
        width:4px; height:100%;
        border-radius:4px 0 0 4px;
      }
      .ph-kpi.green::before { background:#27ae60; }
      .ph-kpi.gold::before  { background:#b5924c; }
      .ph-kpi.red::before   { background:#c0392b; }
      .ph-kpi.blue::before  { background:#2980b9; }
      .ph-kpi:hover { transform:translateY(-3px); box-shadow:0 12px 32px rgba(26,58,42,.1); }
      .ph-kpi-label { font-size:.8rem; font-weight:600; color:#6b7f74; text-transform:uppercase; letter-spacing:.8px; margin-bottom:10px; }
      .ph-kpi-val   { font-size:2.2rem; font-weight:800; color:#111c17; line-height:1; margin-bottom:6px; }
      .ph-kpi-sub   { font-size:.78rem; color:#6b7f74; }

      /* grid */
      .ph-main-grid {
        display:grid; grid-template-columns:1fr 380px;
        gap:24px; align-items:start;
      }

      /* stock table card */
      .ph-card {
        background:#fff; border-radius:24px;
        border:1px solid #e0e6e1;
        box-shadow:0 4px 16px rgba(26,58,42,.05);
        overflow:hidden;
      }
      .ph-card-head {
        display:flex; justify-content:space-between; align-items:center;
        padding:24px 28px 0;
      }
      .ph-card-title { font-family:'DM Serif Display',Georgia,serif; font-size:1.4rem; color:#111c17; }
      .ph-card-link  {
        font-size:.85rem; font-weight:700; color:#2d6a4f;
        text-decoration:none; cursor:pointer;
        display:inline-flex; align-items:center; gap:4px;
      }
      .ph-card-link:hover { color:#b5924c; }

      .ph-stock-table { width:100%; border-collapse:collapse; }
      .ph-stock-table th {
        padding:14px 28px; text-align:left;
        font-size:.75rem; font-weight:700; color:#6b7f74;
        text-transform:uppercase; letter-spacing:.8px;
        background:#f7f9f7; border-bottom:1px solid #e0e6e1;
      }
      .ph-stock-table td { padding:16px 28px; border-bottom:1px solid #f0f4f0; font-size:.9rem; }
      .ph-stock-table tr:last-child td { border-bottom:none; }
      .ph-stock-table tr:hover td { background:#fafcfa; }
      .ph-drug-name { font-weight:600; color:#111c17; }
      .ph-qty { font-weight:700; color:#111c17; }

      .st-badge {
        display:inline-block; padding:4px 12px; border-radius:100px;
        font-size:.75rem; font-weight:700;
      }
      .st-normal   { background:#dcfce7; color:#166534; }
      .st-low      { background:#fef9c3; color:#854d0e; }
      .st-verylow  { background:#fee2e2; color:#991b1b; }
      .st-out      { background:#f1f5f9; color:#475569; }

      /* right col */
      .ph-right-col { display:flex; flex-direction:column; gap:24px; }

      /* pos card */
      .ph-pos-card {
        background:linear-gradient(135deg,#1a3a2a 0%,#2d6a4f 100%);
        border-radius:24px; padding:28px; color:#fff;
        position:relative; overflow:hidden;
      }
      .ph-pos-card::after {
        content:''; position:absolute; right:-30px; top:-30px;
        width:140px; height:140px;
        border-radius:50%;
        background:radial-gradient(circle,rgba(181,146,76,.25),transparent 70%);
      }
      .ph-pos-tag  { font-size:.72rem; font-weight:700; text-transform:uppercase; letter-spacing:1.5px; color:rgba(255,255,255,.5); margin-bottom:10px; }
      .ph-pos-title { font-family:'DM Serif Display',Georgia,serif; font-size:1.5rem; margin-bottom:8px; }
      .ph-pos-desc  { font-size:.88rem; color:rgba(255,255,255,.65); line-height:1.5; margin-bottom:22px; }
      .ph-pos-btn {
        display:inline-flex; align-items:center; gap:8px;
        padding:12px 22px; border-radius:12px;
        background:var(--ph-gold,#b5924c); color:#fff;
        font-weight:700; font-size:.9rem; cursor:pointer;
        border:none; transition:all .2s; width:100%; justify-content:center;
      }
      .ph-pos-btn:hover { background:#c9a55e; transform:translateY(-2px); }

      /* activity card */
      .ph-act-item {
        display:flex; align-items:center; gap:14px;
        padding:14px 24px; border-bottom:1px solid #f0f4f0;
      }
      .ph-act-item:last-child { border-bottom:none; }
      .ph-act-dot  { width:10px; height:10px; border-radius:50%; flex-shrink:0; }
      .ph-act-restock { background:#27ae60; }
      .ph-act-low     { background:#f59e0b; }
      .ph-act-out     { background:#c0392b; }
      .ph-act-drug { font-size:.88rem; font-weight:600; color:#111c17; margin-bottom:2px; }
      .ph-act-meta { font-size:.78rem; color:#6b7f74; }
      .ph-act-qty  { margin-left:auto; font-size:.8rem; font-weight:700; color:#2d6a4f; white-space:nowrap; }

      /* quick actions */
      .ph-quick { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
      .ph-q-btn {
        padding:18px 14px; border-radius:18px; border:none; cursor:pointer;
        display:flex; flex-direction:column; align-items:center; gap:8px;
        font-family:'DM Sans',system-ui,sans-serif;
        font-size:.82rem; font-weight:700; transition:all .22s;
      }
      .ph-q-btn.inv { background:#f7f9f7; color:#1a3a2a; border:1px solid #e0e6e1; }
      .ph-q-btn.ana { background:#f5ead8; color:#92651a; border:1px solid #e8d5b0; }
      .ph-q-btn.set { background:#f0f7f4; color:#2d6a4f; border:1px solid #c8dfd3; }
      .ph-q-btn.pay { background:#1a3a2a; color:#f5ead8; }
      .ph-q-btn:hover { transform:translateY(-3px); box-shadow:0 8px 20px rgba(26,58,42,.12); }
      
      /* Icon styling in buttons */
      .ph-q-icon svg { stroke-width: 2; }

      /* pos modal */
      .ph-modal-bg {
        position:fixed; inset:0; background:rgba(0,0,0,.45);
        backdrop-filter:blur(6px); z-index:200;
        display:flex; align-items:center; justify-content:center; padding:20px;
      }
      .ph-modal {
        background:#fff; border-radius:28px; padding:36px;
        max-width:480px; width:100%;
        box-shadow:0 24px 60px rgba(0,0,0,.2);
        animation:phModalIn .25s ease;
      }
      @keyframes phModalIn { from{opacity:0;transform:scale(.95)} to{opacity:1;transform:scale(1)} }
      .ph-modal h2 { font-family:'DM Serif Display',Georgia,serif; font-size:1.7rem; color:#111c17; margin-bottom:8px; }
      .ph-modal p  { color:#6b7f74; font-size:.9rem; line-height:1.6; margin-bottom:24px; }
      .ph-modal-options { display:flex; flex-direction:column; gap:12px; margin-bottom:20px; }
      .ph-modal-opt {
        display:flex; align-items:center; gap:14px;
        padding:16px 20px; border-radius:16px;
        background:#f7f9f7; border:2px solid transparent;
        cursor:pointer; transition:all .2s;
      }
      .ph-modal-opt:hover { border-color:#2d6a4f; background:#f0f7f4; }
      .ph-modal-opt-icon { display:flex; align-items:center; justify-content:center; width:40px; height:40px; background:#fff; border-radius:10px; color:#1a3a2a; box-shadow:0 2px 6px rgba(0,0,0,.05); }
      .ph-modal-opt-label { font-weight:700; color:#111c17; font-size:.95rem; }
      .ph-modal-opt-sub   { font-size:.78rem; color:#6b7f74; margin-top:2px; }
      .ph-modal-close {
        width:100%; padding:14px; border-radius:14px;
        background:#f1f5f9; border:none; color:#475569;
        font-weight:600; font-size:.9rem; cursor:pointer;
        font-family:'DM Sans',system-ui,sans-serif;
      }
      .ph-modal-close:hover { background:#e2e8f0; }

      @media(max-width:1200px){ .ph-kpi-strip{grid-template-columns:repeat(2,1fr);} }
      @media(max-width:900px){
        .ph-main-grid{grid-template-columns:1fr;}
        .ph-home-name{font-size:2rem;}
      }
      @media(max-width:600px){
        .ph-kpi-strip{grid-template-columns:1fr 1fr;}
        .ph-kpi-val{font-size:1.8rem;}
      }
    `;

    // ── Stock demo ──────────────────────────────────────────────────────────
    const stockRows = [
      { name: 'Artemether-Lumefantrine', qty: 39, status: 'Normal', stClass: 'st-normal' },
      { name: 'Artesunate-Amodiaquine',  qty: 16, status: 'Low',    stClass: 'st-low' },
      { name: 'Quinine Sulphate 300mg',  qty: 7,  status: 'Very low',stClass: 'st-verylow' },
      { name: 'Sulfadoxine-Pyrimethamine',qty:17, status: 'Low',    stClass: 'st-low' },
      { name: 'Chloroquine 150mg',       qty: 24, status: 'Normal', stClass: 'st-normal' },
      { name: 'Paracetamol 500mg',       qty: 0,  status: 'Out',    stClass: 'st-out' },
    ];

    const actDotClass = (act) =>
      act === 'Restocked' ? 'ph-act-dot ph-act-restock'
      : act.includes('Low') ? 'ph-act-dot ph-act-low'
      : 'ph-act-dot ph-act-out';

    return (
      <>
        <style>{s}</style>
        <div className="ph-home">

          {/* Header */}
          <div className="ph-home-header">
            <div>
              <p className="ph-home-greet">{greeting},</p>
              <h1 className="ph-home-name">
                {user?.name || <span>MD Pharmacy</span>} 
                <Sparkles size={20} color="#b5924c" />
              </h1>
              <p className="ph-home-sub">{shop?.address || DEMO_SHOP.address}</p>
            </div>
            <div className="ph-header-badges">
              {shop?.verified !== false && (
                <span className="ph-badge-verified">
                  <CheckCircle size={14} /> Verified
                </span>
              )}
              <span className="ph-badge-hours">
                <Clock size={14} /> {shop?.openingHours || DEMO_SHOP.openingHours}
              </span>
              <button className="ph-badge-pay" onClick={() => navigate('/pricing')}>
                <CreditCard size={14} /> Manage Plan
              </button>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="ph-kpi-strip">
            <div className="ph-kpi green">
              <div className="ph-kpi-label">Total Drugs</div>
              <div className="ph-kpi-val">{stats.totalDrugs ?? DEMO_STATS.totalDrugs}</div>
              <div className="ph-kpi-sub">items in inventory</div>
            </div>
            <div className="ph-kpi gold">
              <div className="ph-kpi-label">Today's Sales</div>
              <div className="ph-kpi-val">₦{(stats.todaySales ?? DEMO_STATS.todaySales).toLocaleString()}</div>
              <div className="ph-kpi-sub">+12% vs yesterday</div>
            </div>
            <div className="ph-kpi red">
              <div className="ph-kpi-label">Low / Out of Stock</div>
              <div className="ph-kpi-val">{(stats.lowStock ?? DEMO_STATS.lowStock) + (stats.outOfStock ?? DEMO_STATS.outOfStock)}</div>
              <div className="ph-kpi-sub">need attention</div>
            </div>
            <div className="ph-kpi blue">
              <div className="ph-kpi-label">Profile Views</div>
              <div className="ph-kpi-val">{stats.weekViews ?? DEMO_STATS.weekViews}</div>
              <div className="ph-kpi-sub">this week</div>
            </div>
          </div>

          {/* Main Grid */}
          <div className="ph-main-grid">
            {/* Left: Stock Table */}
            <div>
              <div className="ph-card" style={{marginBottom:24}}>
                <div className="ph-card-head" style={{marginBottom:0,paddingBottom:16}}>
                  <div className="ph-card-title">Stock Overview</div>
                  <span className="ph-card-link" onClick={() => navigate('/pharmacist/inventory')}>
                    View all →
                  </span>
                </div>
                <table className="ph-stock-table">
                  <thead>
                    <tr>
                      <th>Drug Name</th>
                      <th>Qty (Packs)</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stockRows.map((r,i)=>(
                      <tr key={i}>
                        <td><span className="ph-drug-name">{r.name}</span></td>
                        <td><span className="ph-qty">{r.qty}</span></td>
                        <td><span className={`st-badge ${r.stClass}`}>{r.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Quick Actions */}
              <div className="ph-card" style={{padding:'24px 24px'}}>
                <div className="ph-card-title" style={{marginBottom:16,paddingLeft:4}}>Quick Actions</div>
                <div className="ph-quick">
                  <button className="ph-q-btn inv" onClick={() => navigate('/pharmacist/inventory')}>
                    <span className="ph-q-icon"><Box size={24} /></span> Inventory
                  </button>
                  <button className="ph-q-btn ana" onClick={() => navigate('/pharmacist/analytics')}>
                    <span className="ph-q-icon"><BarChart2 size={24} /></span> Analytics
                  </button>
                  <button className="ph-q-btn set" onClick={() => navigate('/pharmacist/settings')}>
                    <span className="ph-q-icon"><Settings size={24} /></span> Settings
                  </button>
                  <button className="ph-q-btn pay" onClick={() => navigate('/pricing')}>
                    <span className="ph-q-icon"><CreditCard size={24} /></span> Upgrade Plan
                  </button>
                </div>
              </div>
            </div>

            {/* Right Col */}
            <div className="ph-right-col">
              {/* Connect to POS */}
              <div className="ph-pos-card">
                <p className="ph-pos-tag">Point of Sale</p>
                <h3 className="ph-pos-title">Connect Your POS System</h3>
                <p className="ph-pos-desc">Sync inventory automatically with your existing point-of-sale device. Real-time stock updates without manual entry.</p>
                <button className="ph-pos-btn" onClick={() => setShowPosModal(true)}>
                  <Plug size={16} /> Connect to your POS
                </button>
              </div>

              {/* Recent Activity */}
              <div className="ph-card">
                <div className="ph-card-head" style={{paddingBottom:16}}>
                  <div className="ph-card-title">Recent Activity</div>
                </div>
                {activity.map((a,i)=>(
                  <div className="ph-act-item" key={i}>
                    <div className={actDotClass(a.action)} />
                    <div style={{flex:1}}>
                      <div className="ph-act-drug">{a.drug}</div>
                      <div className="ph-act-meta">{a.action} · {a.time}</div>
                    </div>
                    <div className="ph-act-qty">{a.qty}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* POS Modal */}
        {showPosModal && (
          <div className="ph-modal-bg" onClick={()=>setShowPosModal(false)}>
            <div className="ph-modal" onClick={e=>e.stopPropagation()}>
              <h2>Connect to POS</h2>
              <p>Choose your point-of-sale provider to sync inventory automatically with PlasmoX.</p>
              <div className="ph-modal-options">
                {[
                  { icon:<Monitor size={24}/>, label:'POS Terminal (Demo)', sub:'Sync demo stock data instantly' },
                  { icon:<Smartphone size={24}/>, label:'Mobile POS', sub:'Bluetooth or Wi-Fi connection' },
                  { icon:<FileSpreadsheet size={24}/>, label:'Manual CSV Import', sub:'Upload a spreadsheet of stock' },
                ].map((opt,i)=>(
                  <div className="ph-modal-opt" key={i} onClick={()=>{ setShowPosModal(false); navigate('/pharmacist/inventory?demo=true'); }}>
                    <span className="ph-modal-opt-icon">{opt.icon}</span>
                    <div>
                      <div className="ph-modal-opt-label">{opt.label}</div>
                      <div className="ph-modal-opt-sub">{opt.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="ph-modal-close" onClick={()=>setShowPosModal(false)}>Cancel</button>
            </div>
          </div>
        )}
      </>
    );
  }