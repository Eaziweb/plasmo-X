import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../../utils/api';

// ── Demo datasets (3 POS demos) ──────────────────────────────────────────────
const POS_DEMOS = [
  [
    { name:'Artemether-Lumefantrine',   qty:39, unit:'packs', status:'normal' },
    { name:'Artesunate-Amodiaquine',    qty:16, unit:'packs', status:'low' },
    { name:'Quinine Sulphate 300mg',    qty:7,  unit:'packs', status:'very_low' },
    { name:'Sulfadoxine-Pyrimethamine', qty:17, unit:'packs', status:'low' },
    { name:'Chloroquine 150mg',         qty:24, unit:'packs', status:'normal' },
    { name:'Paracetamol 500mg',         qty:0,  unit:'packs', status:'out' },
    { name:'Amoxicillin 500mg',         qty:45, unit:'packs', status:'normal' },
    { name:'Metronidazole 400mg',       qty:12, unit:'packs', status:'low' },
  ],
  [
    { name:'Coartem 80/480mg',          qty:52, unit:'packs', status:'normal' },
    { name:'Lumefantrine 120mg',        qty:8,  unit:'packs', status:'very_low' },
    { name:'Doxycycline 100mg',         qty:30, unit:'packs', status:'normal' },
    { name:'Primaquine 15mg',           qty:0,  unit:'packs', status:'out' },
    { name:'Artesunate Injection',      qty:14, unit:'vials', status:'low' },
    { name:'Dihydroartemisinin',        qty:22, unit:'packs', status:'normal' },
    { name:'Atovaquone-Proguanil',      qty:3,  unit:'packs', status:'very_low' },
    { name:'Quinine IV 300mg',          qty:9,  unit:'vials', status:'low' },
  ],
  [
    { name:'Lonart DS',                 qty:60, unit:'packs', status:'normal' },
    { name:'Lufarten 40mg',            qty:19, unit:'packs', status:'low' },
    { name:'SP (Fansidar)',             qty:35, unit:'packs', status:'normal' },
    { name:'Chloroquine Syrup',         qty:0,  unit:'bottles',status:'out' },
    { name:'Artemether Injection',      qty:11, unit:'vials', status:'low' },
    { name:'Halofantrine 250mg',        qty:5,  unit:'packs', status:'very_low' },
    { name:'Pyrimethamine 25mg',        qty:28, unit:'packs', status:'normal' },
    { name:'Quinine Tabs 300mg',        qty:44, unit:'packs', status:'normal' },
  ],
];

const STATUS_META = {
  normal:   { label:'Normal',   cls:'st-normal',  dot:'#27ae60' },
  low:      { label:'Low',      cls:'st-low',     dot:'#f59e0b' },
  very_low: { label:'Very Low', cls:'st-verylow', dot:'#ef4444' },
  out:      { label:'Out',      cls:'st-out',     dot:'#94a3b8' },
};

export default function PharmacistInventory() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [inventory, setInventory] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [editRow, setEditRow] = useState(null);
  const [editVal, setEditVal] = useState('');
  const [posConnected, setPosConnected] = useState(false);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    fetchInventory();
    if (params.get('demo') === 'true') simulatePosSync();
  }, []);

  const fetchInventory = async () => {
    try {
      const r = await api.get('/shops/my/inventory');
      // Safety check: ensure r.data is an array
      const data = Array.isArray(r.data) ? r.data : [];
      setInventory(data.length ? data : POS_DEMOS[0]);
    } catch (_) {
      setInventory(POS_DEMOS[0]);
    } finally { setLoading(false); }
  };

  const simulatePosSync = () => {
    setSyncing(true);
    const demo = POS_DEMOS[Math.floor(Math.random() * POS_DEMOS.length)];
    setTimeout(() => {
      setInventory(demo);
      setPosConnected(true);
      setSyncing(false);
    }, 1800);
  };

  const handleToggleStatus = async (idx, inStock) => {
    const updated = [...inventory];
    // Safety check for item existence
    if (!updated[idx]) return;
    
    updated[idx] = { 
      ...updated[idx], 
      status: inStock ? 'normal' : 'out', 
      qty: inStock ? (updated[idx].qty || 10) : 0 
    };
    setInventory(updated);
    try { 
      await api.post('/shops/my/inventory/update', { 
        drugName: updated[idx].name, 
        inStock 
      }); 
    } catch (_) {}
  };

  const handleQtyEdit = (idx) => {
    if (!inventory[idx]) return;
    setEditRow(idx);
    setEditVal(String(inventory[idx].qty || 0));
  };

  const saveQty = async (idx) => {
    const val = parseInt(editVal, 10);
    if (isNaN(val)) { setEditRow(null); return; }
    const updated = [...inventory];
    if (!updated[idx]) return;

    const status = val === 0 ? 'out' : val <= 10 ? 'very_low' : val <= 20 ? 'low' : 'normal';
    updated[idx] = { ...updated[idx], qty: val, status };
    setInventory(updated);
    setEditRow(null);
    try { 
      await api.post('/shops/my/inventory/update', { 
        drugName: updated[idx].name, 
        qty: val, 
        inStock: val > 0 
      }); 
    } catch (_) {}
  };

  // FIXED: Safe filtering
  const filtered = inventory.filter(item => {
    if (!item) return false;
    const name = item.name || ''; // Fallback to empty string if undefined
    const matchSearch = name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || item.status === filter;
    return matchSearch && matchFilter;
  });

  const counts = {
    normal:   inventory.filter(i=>i && i.status==='normal').length,
    low:      inventory.filter(i=>i && (i.status==='low'||i.status==='very_low')).length,
    out:      inventory.filter(i=>i && i.status==='out').length,
  };

  // ── Styles ──────────────────────────────────────────────────────────────
  const s = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Serif+Display@0;1&display=swap');
    .ph-inv { font-family:'DM Sans',system-ui,sans-serif; color:#111c17; }

    .ph-inv-header { display:flex; align-items:center; gap:16px; margin-bottom:2rem; flex-wrap:wrap; }
    .ph-back-btn {
      display:inline-flex; align-items:center; justify-content:center;
      width:42px; height:42px; border-radius:12px;
      border:1px solid #e0e6e1; background:#fff; color:#1a3a2a;
      font-size:1.2rem; cursor:pointer; transition:all .2s; flex-shrink:0;
    }
    .ph-back-btn:hover { background:#1a3a2a; color:#fff; }
    .ph-inv-title { font-family:'DM Serif Display',Georgia,serif; font-size:2rem; color:#111c17; margin:0; }
    .ph-pos-sync-btn {
      margin-left:auto; display:inline-flex; align-items:center; gap:8px;
      padding:10px 20px; border-radius:12px;
      background:#1a3a2a; color:#f5ead8;
      border:none; font-weight:700; font-size:.85rem; cursor:pointer;
      font-family:'DM Sans',system-ui,sans-serif; transition:all .2s;
    }
    .ph-pos-sync-btn:hover { background:#b5924c; }
    .ph-pos-sync-btn:disabled { opacity:.6; cursor:not-allowed; }
    .ph-connected-badge {
      display:inline-flex; align-items:center; gap:6px;
      padding:8px 14px; border-radius:100px;
      background:#dcfce7; color:#166534; font-size:.8rem; font-weight:700;
    }

    /* summary pills */
    .ph-inv-summary { display:flex; gap:14px; margin-bottom:1.8rem; flex-wrap:wrap; }
    .ph-sum-pill {
      display:flex; align-items:center; gap:10px;
      padding:12px 18px; border-radius:16px;
      background:#fff; border:1px solid #e0e6e1; cursor:pointer; transition:all .2s;
    }
    .ph-sum-pill:hover { border-color:#2d6a4f; }
    .ph-sum-pill.active { background:#1a3a2a; border-color:#1a3a2a; color:#fff; }
    .ph-sum-pill.active .ph-sum-label { color:#fff; }
    .ph-sum-pill.active .ph-sum-count { color:#b5924c; }
    .ph-sum-dot   { width:10px; height:10px; border-radius:50%; flex-shrink:0; }
    .ph-sum-label { font-size:.82rem; font-weight:600; color:#6b7f74; }
    .ph-sum-count { font-size:1rem; font-weight:800; color:#111c17; }

    /* search */
    .ph-search-row { display:flex; gap:12px; margin-bottom:1.5rem; }
    .ph-search-input {
      flex:1; padding:12px 18px; border-radius:14px;
      border:1px solid #e0e6e1; background:#fff;
      font-size:.9rem; color:#111c17; font-family:'DM Sans',system-ui,sans-serif;
      outline:none; transition:border-color .2s;
    }
    .ph-search-input:focus { border-color:#2d6a4f; }

    /* table */
    .ph-inv-card { background:#fff; border-radius:24px; border:1px solid #e0e6e1; overflow:hidden; box-shadow:0 4px 16px rgba(26,58,42,.05); }
    .ph-inv-table { width:100%; border-collapse:collapse; }
    .ph-inv-table th {
      padding:14px 24px; text-align:left;
      font-size:.73rem; font-weight:700; color:#6b7f74;
      text-transform:uppercase; letter-spacing:.8px;
      background:#f7f9f7; border-bottom:1px solid #e0e6e1;
    }
    .ph-inv-table td { padding:14px 24px; border-bottom:1px solid #f0f4f0; font-size:.88rem; }
    .ph-inv-table tr:last-child td { border-bottom:none; }
    .ph-inv-table tr:hover td { background:#fafcfa; }

    .ph-drug-name  { font-weight:600; color:#111c17; }
    .ph-drug-unit  { font-size:.75rem; color:#6b7f74; margin-top:2px; }

    .ph-qty-cell { display:flex; align-items:center; gap:8px; }
    .ph-qty-num  { font-weight:800; font-size:1rem; color:#111c17; min-width:32px; }
    .ph-qty-edit-btn {
      padding:4px 10px; border-radius:8px; border:1px solid #e0e6e1;
      background:#fff; color:#6b7f74; font-size:.75rem; cursor:pointer; transition:all .2s;
    }
    .ph-qty-edit-btn:hover { border-color:#2d6a4f; color:#2d6a4f; }
    .ph-qty-input {
      width:72px; padding:6px 10px; border-radius:8px;
      border:2px solid #2d6a4f; background:#f0f7f4;
      font-size:.9rem; font-weight:700; color:#111c17;
      font-family:'DM Sans',system-ui,sans-serif; outline:none;
    }
    .ph-qty-save {
      padding:6px 12px; border-radius:8px; border:none;
      background:#2d6a4f; color:#fff; font-size:.8rem; font-weight:700;
      cursor:pointer; font-family:'DM Sans',system-ui,sans-serif;
    }

    .st-badge { display:inline-block; padding:4px 12px; border-radius:100px; font-size:.75rem; font-weight:700; }
    .st-normal  { background:#dcfce7; color:#166534; }
    .st-low     { background:#fef9c3; color:#854d0e; }
    .st-verylow { background:#fee2e2; color:#991b1b; }
    .st-out     { background:#f1f5f9; color:#475569; }

    .ph-toggle-btns { display:flex; gap:6px; }
    .ph-t-in  { padding:6px 14px; border-radius:8px; border:none; background:#dcfce7; color:#166534; font-size:.78rem; font-weight:700; cursor:pointer; transition:all .18s; font-family:'DM Sans',system-ui,sans-serif; }
    .ph-t-out { padding:6px 14px; border-radius:8px; border:none; background:#fee2e2; color:#991b1b; font-size:.78rem; font-weight:700; cursor:pointer; transition:all .18s; font-family:'DM Sans',system-ui,sans-serif; }
    .ph-t-in:hover  { background:#166534; color:#fff; }
    .ph-t-out:hover { background:#991b1b; color:#fff; }

    .ph-empty { text-align:center; padding:48px 24px; color:#6b7f74; font-size:.95rem; }
    .ph-syncing { text-align:center; padding:48px 24px; color:#2d6a4f; font-size:.95rem; font-weight:600; }
    .ph-syncing-spin { display:inline-block; width:28px;height:28px; border:3px solid #e0e6e1; border-top-color:#2d6a4f; border-radius:50%; animation:phSpin .7s linear infinite; margin-bottom:10px; }
    @keyframes phSpin { to{transform:rotate(360deg)} }

    @media(max-width:700px){
      .ph-inv-table th:nth-child(3), .ph-inv-table td:nth-child(3) { display:none; }
    }
  `;

  return (
    <>
      <style>{s}</style>
      <div className="ph-inv">
        <div className="ph-inv-header">
          <button className="ph-back-btn" onClick={() => navigate('/pharmacist/home')}>←</button>
          <h1 className="ph-inv-title">Inventory</h1>
          {posConnected
            ? <span className="ph-connected-badge" style={{marginLeft:'auto'}}>🟢 POS Connected</span>
            : <button className="ph-pos-sync-btn" disabled={syncing} onClick={simulatePosSync}>
                {syncing ? '⏳ Syncing…' : '🔌 Connect POS'}
              </button>
          }
        </div>

        {/* Summary Pills */}
        <div className="ph-inv-summary">
          {[
            { key:'all',    label:'All Items',   count:inventory.length, dot:'#6b7f74' },
            { key:'normal', label:'Well Stocked', count:counts.normal,  dot:'#27ae60' },
            { key:'low',    label:'Low Stock',    count:counts.low,     dot:'#f59e0b' },
            { key:'out',    label:'Out of Stock', count:counts.out,     dot:'#c0392b' },
          ].map(p=>(
            <div
              key={p.key}
              className={`ph-sum-pill${filter===p.key?' active':''}`}
              onClick={()=>setFilter(p.key)}
            >
              <div className="ph-sum-dot" style={{background:p.dot}}/>
              <span className="ph-sum-label">{p.label}</span>
              <span className="ph-sum-count">{p.count}</span>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="ph-search-row">
          <input
            className="ph-search-input"
            placeholder="🔍  Search drug name…"
            value={search}
            onChange={e=>setSearch(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="ph-inv-card">
          {syncing ? (
            <div className="ph-syncing">
              <div className="ph-syncing-spin"/>
              <div>Syncing with POS terminal…</div>
            </div>
          ) : (
            <table className="ph-inv-table">
              <thead>
                <tr>
                  <th>Drug Name</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={4}><div className="ph-empty">No drugs match your search.</div></td></tr>
                ) : filtered.map((item, idx) => {
                  const realIdx = inventory.indexOf(item);
                  const meta = STATUS_META[item.status] || STATUS_META.normal;
                  
                  if (!item) return null; // Skip undefined items

                  return (
                    <tr key={idx}>
                      <td>
                        <div className="ph-drug-name">{item.name}</div>
                        <div className="ph-drug-unit">{item.unit || 'packs'}</div>
                      </td>
                      <td>
                        <div className="ph-qty-cell">
                          {editRow === realIdx ? (
                            <>
                              <input
                                className="ph-qty-input"
                                type="number"
                                value={editVal}
                                onChange={e=>setEditVal(e.target.value)}
                                onKeyDown={e=>e.key==='Enter'&&saveQty(realIdx)}
                                autoFocus
                              />
                              <button className="ph-qty-save" onClick={()=>saveQty(realIdx)}>✓</button>
                            </>
                          ) : (
                            <>
                              <span className="ph-qty-num">{item.qty}</span>
                              <button className="ph-qty-edit-btn" onClick={()=>handleQtyEdit(realIdx)}>edit</button>
                            </>
                          )}
                        </div>
                      </td>
                      <td><span className={`st-badge ${meta.cls}`}>{meta.label}</span></td>
                      <td>
                        <div className="ph-toggle-btns">
                          <button className="ph-t-in"  onClick={()=>handleToggleStatus(realIdx,true)}>✓ In Stock</button>
                          <button className="ph-t-out" onClick={()=>handleToggleStatus(realIdx,false)}>✕ Out</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}