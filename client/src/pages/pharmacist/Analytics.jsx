import React, { useState, useEffect, useId } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
// ── Lucide Icons ─────────────────────────────────────────────────────────────
import { 
  ArrowLeft, DollarSign, ShoppingBag, Eye, Activity, 
  TrendingUp, Package, Trophy, BarChart3 
} from 'lucide-react';

// ── COLOR PALETTE (Red/Crimson theme) ────────────────────────────────────────
const C = {
  primary:   '#c0392b', // crimson red
  primaryDk: '#7b1313', // dark red
  primaryLt: '#f5c6c6', // light red tint
  accent:    '#b5924c', // gold accent (kept)
  text:      '#1c0a0a',
  textSub:   '#7f5f5f',
  border:    '#f0d8d8',
  cardBg:    '#fff',
  chartLine: '#e05555',
};

// ── Demo Datasets ────────────────────────────────────────────────────────────
const DEMO_SETS = [
  {
    label: 'This Week',
    totalSales: 95000,
    transactionCount: 42,
    viewCount: 280,
    avgOrderValue: 2262,
    wellStocked: 24, lowStock: 8, outOfStock: 2,
    topDrugs: [
      { name: 'Artemether-Lumefantrine', units: 156 },
      { name: 'Artesunate-Amodiaquine',  units: 124 },
      { name: 'Paracetamol 500mg',        units: 98  },
      { name: 'Amoxicillin 500mg',        units: 87  },
      { name: 'Metronidazole 400mg',      units: 76  },
    ],
    salesTrend: [12000,18000,14000,22000,9000,11000,9000],
    trendLabels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
  },
  {
    label: 'This Month',
    totalSales: 450000,
    transactionCount: 180,
    viewCount: 1250,
    avgOrderValue: 2500,
    wellStocked: 20, lowStock: 10, outOfStock: 4,
    topDrugs: [
      { name: 'Coartem 80/480mg',         units: 290 },
      { name: 'Artesunate Injection',      units: 210 },
      { name: 'Chloroquine 150mg',         units: 178 },
      { name: 'Quinine Sulphate',          units: 145 },
      { name: 'SP (Fansidar)',             units: 110 },
    ],
    salesTrend: [35000,42000,28000,55000,48000,62000,38000,45000,51000,40000,47000,59000],
    trendLabels: ['Jan 1','Jan 5','Jan 9','Jan 13','Jan 17','Jan 21','Jan 25','Jan 29','Feb 2','Feb 6','Feb 10','Feb 14'],
  },
  {
    label: 'Today',
    totalSales: 18500,
    transactionCount: 8,
    viewCount: 45,
    avgOrderValue: 2312,
    wellStocked: 26, lowStock: 6, outOfStock: 2,
    topDrugs: [
      { name: 'Artemether-Lumefantrine', units: 18 },
      { name: 'Lonart DS',               units: 14 },
      { name: 'SP (Fansidar)',           units: 11 },
      { name: 'Paracetamol 500mg',       units: 9  },
      { name: 'Quinine 300mg Tabs',      units: 7  },
    ],
    salesTrend: [0,0,800,1500,3200,4100,2800,3600,2500],
    trendLabels: ['8am','9am','10am','11am','12pm','1pm','2pm','3pm','4pm'],
  },
];

// ── Chart: SVG Line/Bar/Area ─────────────────────────────────────────────────
function SalesChart({ data, labels, chartType }) {
  // Generate unique IDs per instance to prevent gradient conflicts between SVGs
  const uid = useId().replace(/:/g, '');
  const areaGradId = `areaGrad_${uid}`;
  const barGradId  = `barGrad_${uid}`;

  const safeData   = Array.isArray(data)   && data.length   > 0 ? data   : null;
  const safeLabels = Array.isArray(labels) && labels.length > 0 ? labels : [];

  if (!safeData) {
    return (
      <div style={{ 
        width:'100%', height:200, 
        display:'flex', alignItems:'center', justifyContent:'center', 
        color:'#94a3b8', fontSize:'.9rem', background:'#fdf5f5', borderRadius:'12px' 
      }}>
        No sales data available for this period
      </div>
    );
  }

  const W = 600, H = 200, PAD = { top:20, right:20, bottom:32, left:52 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top  - PAD.bottom;
  const max    = Math.max(...safeData, 1);
  const count  = safeData.length;

  // FIX: Safe x-position that handles single-point datasets
  const xPos = (i) => count === 1
    ? PAD.left + innerW / 2
    : PAD.left + (i / (count - 1)) * innerW;

  const pts = safeData.map((v, i) => ({
    x: xPos(i),
    y: PAD.top + innerH - (v / max) * innerH,
    v,
  }));

  const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
  const areaD = count > 1
    ? `${lineD} L${pts[pts.length-1].x.toFixed(2)},${(PAD.top+innerH).toFixed(2)} L${pts[0].x.toFixed(2)},${(PAD.top+innerH).toFixed(2)} Z`
    : '';

  const barW = Math.max(8, innerW / count - 6);

  const ticks = [0, 0.25, 0.5, 0.75, 1].map(r => ({
    y:     PAD.top + innerH - r * innerH,
    label: r === 0 ? '0' : r === 1 ? `₦${(max / 1000).toFixed(0)}k` : '',
  }));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:'auto', display:'block' }}>
      <defs>
        <linearGradient id={areaGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={C.primary} stopOpacity=".28"/>
          <stop offset="100%" stopColor={C.primary} stopOpacity="0"/>
        </linearGradient>
        <linearGradient id={barGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={C.accent}/>
          <stop offset="100%" stopColor={C.primary}/>
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {ticks.map((t, i) => (
        <g key={i}>
          <line x1={PAD.left} x2={W - PAD.right} y1={t.y} y2={t.y} stroke="#f0d8d8" strokeWidth="1"/>
          <text x={PAD.left - 8} y={t.y + 4} textAnchor="end" fontSize="10" fill={C.textSub}>{t.label}</text>
        </g>
      ))}

      {/* X labels */}
      {safeLabels.map((l, i) => {
        const x = xPos(i);
        if (safeLabels.length > 8 && i % 2 !== 0) return null;
        return <text key={i} x={x} y={H - 4} textAnchor="middle" fontSize="9" fill={C.textSub}>{l}</text>;
      })}

      {/* BAR CHART */}
      {chartType === 'bar' && pts.map((p, i) => (
        <rect key={i}
          x={p.x - barW / 2} y={p.y}
          width={barW} height={PAD.top + innerH - p.y}
          rx="5" fill={`url(#${barGradId})`} opacity=".85"
        />
      ))}

      {/* AREA CHART */}
      {chartType === 'area' && count > 1 && (
        <>
          <path d={areaD} fill={`url(#${areaGradId})`}/>
          <path d={lineD} fill="none" stroke={C.primary} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
          {pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="4" fill="#fff" stroke={C.primary} strokeWidth="2"/>
          ))}
        </>
      )}
      {chartType === 'area' && count === 1 && (
        <circle cx={pts[0].x} cy={pts[0].y} r="6" fill={C.primary} stroke="#fff" strokeWidth="2"/>
      )}

      {/* LINE CHART */}
      {chartType === 'line' && count > 1 && (
        <>
          <path d={lineD} fill="none" stroke={C.accent} strokeWidth="2.5" strokeDasharray="6 3" strokeLinecap="round"/>
          {pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="5" fill={C.accent} stroke="#fff" strokeWidth="2"/>
          ))}
        </>
      )}
      {chartType === 'line' && count === 1 && (
        <circle cx={pts[0].x} cy={pts[0].y} r="6" fill={C.accent} stroke="#fff" strokeWidth="2"/>
      )}
    </svg>
  );
}

// ── Donut Chart ──────────────────────────────────────────────────────────────
function DonutChart({ well, low, out }) {
  const total = (well || 0) + (low || 0) + (out || 0) || 1;
  const CX = 80, CY = 80, R = 58, SW = 22;
  const circ = 2 * Math.PI * R;
  const slices = [
    { pct:(well||0)/total, color:'#c0392b', label:'Well Stocked', val:well||0 },
    { pct:(low||0)/total,  color:'#f59e0b', label:'Low Stock',    val:low||0  },
    { pct:(out||0)/total,  color:'#7b1313', label:'Out of Stock', val:out||0  },
  ];
  let offset = 0;
  return (
    <div style={{ display:'flex', alignItems:'center', gap:24 }}>
      <svg width="160" height="160" viewBox="0 0 160 160">
        {slices.map((sl, i) => {
          const dash = sl.pct * circ;
          const gap  = circ - dash;
          const el = (
            <circle key={i}
              cx={CX} cy={CY} r={R}
              fill="none" stroke={sl.color} strokeWidth={SW}
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset * circ}
              transform="rotate(-90 80 80)"
            />
          );
          offset += sl.pct;
          return el;
        })}
        <text x={CX} y={CY - 6}  textAnchor="middle" fontSize="22" fontWeight="800" fill={C.text}>{total}</text>
        <text x={CX} y={CY + 12} textAnchor="middle" fontSize="10" fill={C.textSub}>drugs</text>
      </svg>
      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
        {slices.map((sl, i) => (
          <div key={i} style={{ display:'flex', alignItems:'center', gap:8 }}>
            <div style={{ width:10, height:10, borderRadius:'50%', background:sl.color, flexShrink:0 }}/>
            <span style={{ fontSize:'.82rem', color:C.textSub, fontWeight:500 }}>{sl.label}</span>
            <span style={{ marginLeft:'auto', fontWeight:800, color:C.text, fontSize:'.9rem', paddingLeft:12 }}>{sl.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Horizontal Bar Chart ─────────────────────────────────────────────────────
function TopDrugsChart({ drugs }) {
  const safeDrugs = drugs || [];
  const maxUnits  = Math.max(...safeDrugs.map(d => d.units), 1);
  const COLORS    = [C.primary, C.accent, C.primaryDk, '#e05555', C.textSub];
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
      {safeDrugs.map((d, i) => (
        <div key={i} style={{ display:'flex', alignItems:'center', gap:12 }}>
          <div style={{
            width:22, height:22, borderRadius:6, background:COLORS[i % COLORS.length],
            display:'flex', alignItems:'center', justifyContent:'center',
            color:'#fff', fontWeight:800, fontSize:'.7rem', flexShrink:0,
          }}>{i + 1}</div>
          <div style={{ flex:1 }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
              <span style={{ fontSize:'.83rem', fontWeight:600, color:C.text }}>{d.name}</span>
              <span style={{ fontSize:'.83rem', fontWeight:800, color:COLORS[i % COLORS.length] }}>{d.units} units</span>
            </div>
            <div style={{ height:8, background:'#fdf0f0', borderRadius:8, overflow:'hidden' }}>
              <div style={{
                height:'100%', width:`${(d.units / maxUnits) * 100}%`,
                background:COLORS[i % COLORS.length], borderRadius:8,
                transition:'width .6s ease',
              }}/>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────
const CHART_TYPES = ['area', 'bar', 'line'];

export default function PharmacistAnalytics() {
  const navigate = useNavigate();
  const [timeframe, setTimeframe] = useState(0);
  const [data, setData]           = useState(DEMO_SETS[0]);
  const [chartType]               = useState(() => CHART_TYPES[Math.floor(Math.random() * CHART_TYPES.length)]);

  useEffect(() => {
    const tf = ['day', 'week', 'month'][timeframe];
    fetchAnalytics(tf);
  }, [timeframe]);

  const fetchAnalytics = async (tf) => {
    try {
      const r = await api.get(`/shops/my/analytics?timeframe=${tf}`);
      if (r.data && r.data.totalSales) setData(r.data);
      else setData(DEMO_SETS[timeframe]);
    } catch (_) {
      setData(DEMO_SETS[timeframe]);
    }
  };

  const kpis = [
    { label:'Total Sales',     val:`₦${(data.totalSales||0).toLocaleString()}`,    trend:'+12%',  up:true,  col:C.primary,  icon:DollarSign },
    { label:'Transactions',    val:data.transactionCount||0,                        trend:'+8%',   up:true,  col:C.primaryDk,icon:ShoppingBag },
    { label:'Profile Views',   val:data.viewCount||0,                               trend:'+15%',  up:true,  col:'#e05555',  icon:Eye },
    { label:'Avg Order Value', val:`₦${(data.avgOrderValue||0).toLocaleString()}`,  trend:'Stable',up:null,  col:C.accent,   icon:Activity },
  ];

  const chartLabel = { area:'Area Chart', bar:'Bar Chart', line:'Line Chart' }[chartType];

  const s = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Serif+Display@0;1&display=swap');
    .ph-ana { font-family:'DM Sans',system-ui,sans-serif; color:${C.text}; }

    .ph-ana-header { display:flex; align-items:center; gap:16px; margin-bottom:2rem; flex-wrap:wrap; }
    
    .ph-back-btn { 
      display:inline-flex; align-items:center; justify-content:center;
      width:42px; height:42px; border-radius:12px;
      border:1px solid ${C.border}; background:#fff; color:${C.primaryDk};
      font-size:1.2rem; cursor:pointer; transition:all .2s; flex-shrink:0;
    }
    .ph-back-btn:hover { background:${C.primaryDk}; color:#fff; }
    
    .ph-ana-title { font-family:'DM Serif Display',Georgia,serif; font-size:2rem; color:${C.text}; margin:0; }

    .ph-tf-tabs { display:flex; gap:8px; margin-left:auto; }
    .ph-tf-tab {
      padding:9px 20px; border-radius:12px;
      border:1px solid ${C.border}; background:#fff;
      font-weight:600; font-size:.85rem; color:${C.textSub};
      cursor:pointer; transition:all .2s;
      font-family:'DM Sans',system-ui,sans-serif;
    }
    .ph-tf-tab:hover  { border-color:${C.primary}; color:${C.primary}; }
    .ph-tf-tab.active { background:${C.primaryDk}; border-color:${C.primaryDk}; color:#fff; }

    .ph-kpi-row { display:grid; grid-template-columns:repeat(4,1fr); gap:18px; margin-bottom:2rem; }
    .ph-kpi-card {
      background:#fff; border-radius:20px; padding:22px 20px;
      border:1px solid ${C.border}; box-shadow:0 4px 14px rgba(192,57,43,.06);
      transition:all .25s; position:relative; overflow:hidden;
    }
    .ph-kpi-card:hover { transform:translateY(-3px); box-shadow:0 10px 28px rgba(192,57,43,.13); }
    .ph-kpi-lbl  { font-size:.73rem; font-weight:700; color:${C.textSub}; text-transform:uppercase; letter-spacing:.8px; margin-bottom:4px; display:flex; align-items:center; gap:6px; }
    .ph-kpi-num  { font-size:2rem; font-weight:800; margin-bottom:8px; line-height:1; }
    .ph-kpi-trend { font-size:.78rem; font-weight:600; }
    .ph-kpi-up   { color:#7b1313; }
    .ph-kpi-flat { color:${C.textSub}; }
    .ph-kpi-icon { margin-bottom:12px; }
    .ph-kpi-icon svg { stroke-width:2; }

    .ph-ana-grid  { display:grid; grid-template-columns:1fr 320px; gap:22px; margin-bottom:22px; }
    .ph-ana-grid2 { display:grid; grid-template-columns:1fr 1fr; gap:22px; }

    .ph-chart-card { background:#fff; border-radius:22px; border:1px solid ${C.border}; overflow:hidden; box-shadow:0 4px 14px rgba(192,57,43,.06); }
    .ph-chart-head { display:flex; justify-content:space-between; align-items:center; padding:22px 24px 8px; }
    .ph-chart-title { font-family:'DM Serif Display',Georgia,serif; font-size:1.2rem; color:${C.text}; display:flex; align-items:center; gap:10px; }
    .ph-chart-body  { padding:0 16px 20px; }
    .ph-chart-tag   { font-size:.72rem; font-weight:700; padding:4px 12px; border-radius:100px; background:#fdf0f0; color:${C.primary}; text-transform:uppercase; letter-spacing:.8px; }

    @media(max-width:1100px){ .ph-kpi-row{grid-template-columns:repeat(2,1fr);} .ph-ana-grid{grid-template-columns:1fr;} .ph-ana-grid2{grid-template-columns:1fr;} }
    @media(max-width:600px) { .ph-kpi-row{grid-template-columns:1fr 1fr;} .ph-kpi-num{font-size:1.5rem;} }
  `;

  return (
    <>
      <style>{s}</style>
      <div className="ph-ana">
        <div className="ph-ana-header">
          <button className="ph-back-btn" onClick={() => navigate('/pharmacist/home')}>
            <ArrowLeft size={22} />
          </button>
          <h1 className="ph-ana-title">Analytics</h1>
          <div className="ph-tf-tabs">
            {['Today','This Week','This Month'].map((lbl, i) => (
              <button
                key={i}
                className={`ph-tf-tab${timeframe === i ? ' active' : ''}`}
                onClick={() => setTimeframe(i)}
              >{lbl}</button>
            ))}
          </div>
        </div>

        {/* KPI Row */}
        <div className="ph-kpi-row">
          {kpis.map((k, i) => (
            <div className="ph-kpi-card" key={i}>
              <div className="ph-kpi-icon" style={{ color:k.col }}>
                <k.icon size={24} />
              </div>
              <div className="ph-kpi-lbl">{k.label}</div>
              <div className="ph-kpi-num" style={{ color:k.col }}>{k.val}</div>
              <div className={`ph-kpi-trend ${k.up ? 'ph-kpi-up' : 'ph-kpi-flat'}`}>
                {k.up ? '↑ ' : ''}{k.trend}
              </div>
            </div>
          ))}
        </div>

        {/* Sales Trend + Inventory Donut */}
        <div className="ph-ana-grid">
          <div className="ph-chart-card">
            <div className="ph-chart-head">
              <div className="ph-chart-title">
                <TrendingUp size={20} color={C.primaryDk} />
                Sales Trend
              </div>
              <span className="ph-chart-tag">{chartLabel}</span>
            </div>
            <div className="ph-chart-body">
              {/* KEY FIX: pass key={timeframe} so chart fully remounts on tab change */}
              <SalesChart
                key={`${timeframe}-${chartType}`}
                data={data.salesTrend}
                labels={data.trendLabels}
                chartType={chartType}
              />
            </div>
          </div>

          <div className="ph-chart-card">
            <div className="ph-chart-head">
              <div className="ph-chart-title">
                <Package size={20} color={C.primaryDk} />
                Inventory Health
              </div>
            </div>
            <div className="ph-chart-body" style={{ paddingTop:12 }}>
              <DonutChart well={data.wellStocked} low={data.lowStock} out={data.outOfStock}/>
            </div>
          </div>
        </div>

        {/* Top Drugs */}
        <div className="ph-chart-card">
          <div className="ph-chart-head">
            <div className="ph-chart-title">
              <Trophy size={20} color={C.accent} />
              Top Selling Drugs
            </div>
            <span className="ph-chart-tag">{data.label}</span>
          </div>
          <div className="ph-chart-body" style={{ paddingTop:12 }}>
            <TopDrugsChart drugs={data.topDrugs}/>
          </div>
        </div>
      </div>
    </>
  );
}