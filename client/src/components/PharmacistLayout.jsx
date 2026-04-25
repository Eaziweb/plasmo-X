import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// ── Icons ──────────────────────────────────────────────────────────────────
const Icons = {
  Home: (active) => (
    <svg viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  Inventory: (active) => (
    <svg viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"/>
      <path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9"/>
      <path d="M12 3v6"/>
    </svg>
  ),
  Analytics: (active) => (
    <svg viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
  Settings: (active) => (
    <svg viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  Logout: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/>
      <line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  ),
};

const NAV_ITEMS = [
  { to: '/pharmacist/home',      label: 'Dashboard',  icon: Icons.Home },
  { to: '/pharmacist/inventory', label: 'Inventory',  icon: Icons.Inventory },
  { to: '/pharmacist/analytics', label: 'Analytics',  icon: Icons.Analytics },
  { to: '/pharmacist/settings',  label: 'Settings',   icon: Icons.Settings },
];

// ── Layout ─────────────────────────────────────────────────────────────────
export default function PharmacistLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); window.location.href = '/'; };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Serif+Display:ital@0;1&display=swap');

        :root {
          --primary-red: #c0392b;
          --primary-dark: #a93226;
          --accent-green: #27ae60;
          --bg-soft: #f8fafc;
          --text-dark: #1e293b;
          --text-light: #64748b;
          --text-muted: #94a3b8;
          --card-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          --card-hover: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          --border-color: #e2e8f0;
          --radius-md: 12px;
          --radius-lg: 16px;
          --ph-sidebar-w: 280px;
          --ph-font: 'DM Sans', system-ui, sans-serif;
          --ph-serif: 'DM Serif Display', Georgia, serif;
        }

        /* ── Reset ── */
        *, *::before, *::after { box-sizing: border-box; margin:0; padding:0; }

        /* ── Root ── */
        .ph-root {
          display: flex;
          min-height: 100vh;
          background: var(--bg-soft);
          font-family: var(--ph-font);
        }

        /* ── Sidebar ── */
        .ph-sidebar {
          width: var(--ph-sidebar-w);
          background: white;
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0; left: 0;
          height: 100vh;
          z-index: 100;
          overflow-y: auto;
          padding: 24px 20px;
        }

        .ph-sidebar::-webkit-scrollbar {
          width: 6px;
        }
        .ph-sidebar::-webkit-scrollbar-track {
          background: transparent;
        }
        .ph-sidebar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }

        /* brand */
        .ph-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 40px;
        }
        .ph-brand-dot {
          width: 50px; height: 50px;
          background: linear-gradient(135deg, var(--primary-red), var(--primary-dark));
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
        }
        .ph-brand-dot svg { width: 24px; height: 24px; color: white; stroke: white; stroke-width: 2.5; fill: none; }
        .ph-brand-text { font-family: var(--ph-serif); font-size: 1.1rem; color: var(--text-dark); font-weight: 800; letter-spacing: -.3px; }
        .ph-brand-sub  { font-size: .7rem; color: var(--text-light); font-weight: 500; letter-spacing: 2px; text-transform: uppercase; margin-top: 2px; }

        /* nav */
        .ph-nav { flex: 1; display: flex; flex-direction: column; gap: 8px; }

        .ph-nav-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 16px;
          border-radius: 12px;
          text-decoration: none;
          color: var(--text-light);
          font-weight: 500;
          font-size: .95rem;
          transition: all 0.2s ease;
          border: 1px solid transparent;
        }
        .ph-nav-item:hover { background-color: #f1f5f9; color: var(--text-dark); }
        .ph-nav-item.active {
          background: linear-gradient(135deg, rgba(192, 57, 43, 0.1), rgba(192, 57, 43, 0.05));
          color: var(--primary-red);
          border-color: var(--primary-red);
          font-weight: 600;
        }
        .ph-nav-icon { width: 24px; height: 24px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
        .ph-nav-icon svg { width: 20px; height: 20px; stroke: currentColor; }

        /* profile */
        .ph-profile {
          border-top: 1px solid var(--border-color);
          padding-top: 20px;
          margin-top: auto;
        }
        .ph-profile-card {
          display: flex; align-items: center; gap: 12px;
          padding: 16px; border-radius: 12px;
          background: var(--bg-soft);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .ph-profile-card:hover { background: #e2e8f0; }
        .ph-avatar {
          width: 44px; height: 44px;
          background: linear-gradient(135deg, var(--primary-red), var(--primary-dark));
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 1.2rem;
          color: white;
          flex-shrink: 0;
        }
        .ph-user-info { flex: 1; }
        .ph-user-name  { font-size: .95rem; font-weight: 600; color: var(--text-dark); margin: 0; }
        .ph-user-role  { font-size: .8rem; color: var(--text-light); margin: 4px 0 0; }
        .ph-logout-btn {
          width: 28px; height: 28px;
          display: flex; align-items: center; justify-content: center;
          background: white;
          border-radius: 8px;
          transition: all 0.2s ease;
          color: var(--text-light);
          flex-shrink: 0;
          cursor: pointer;
        }
        .ph-logout-btn svg { width: 16px; height: 16px; }
        .ph-logout-btn:hover { background: var(--primary-red); color: white; }

        /* ── Content ── */
        .ph-content {
          flex: 1;
          margin-left: var(--ph-sidebar-w);
          width: calc(100% - var(--ph-sidebar-w));
          padding: 40px;
          min-height: 100vh;
          overflow-y: auto;
        }

        /* ── Bottom Nav (mobile) ── */
        .ph-bottom-nav {
          display: none;
          position: fixed;
          bottom: 0; left: 0;
          width: 100%;
          background: white;
          border-top: 1px solid var(--border-color);
          padding: 8px 0;
          z-index: 100;
          grid-template-columns: repeat(5, 1fr);
          justify-content: space-around;
        }
        .ph-bottom-nav .ph-nav-item {
          flex-direction: column;
          gap: 4px;
          padding: 12px 0;
          border: none;
          border-radius: 0;
          justify-content: center;
          align-items: center;
        }
        .ph-bottom-nav .ph-nav-icon { width: 20px; height: 20px; }
        .ph-bottom-nav .ph-nav-label { font-size: 0.7rem; font-weight: 500; }

        /* Responsive */
        @media (max-width: 1024px) {
          .ph-sidebar {
            transform: translateX(-100%);
            transition: transform 0.3s ease;
            box-shadow: 4px 0 12px rgba(0, 0, 0, 0.1);
          }
          .ph-sidebar.open {
            transform: translateX(0);
          }
          .ph-content {
            margin-left: 0;
            width: 100%;
            padding: 20px;
            margin-bottom: 80px;
          }
          .ph-bottom-nav {
            display: grid;
          }
        }

        @media (max-width: 640px) {
          .ph-sidebar {
            max-width: 100%;
          }
          .ph-content {
            padding: 16px;
          }
          .ph-brand-text {
            display: none;
          }
          .ph-nav .ph-nav-label {
            display: none;
          }
          .ph-nav {
            gap: 0;
          }
          .ph-bottom-nav {
            display: grid;
          }
        }
      `}</style>

      <div className="ph-root">
        {/* ── Desktop Sidebar ── */}
        <aside className="ph-sidebar">
          <div className="ph-brand">
            <div className="ph-brand-dot">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
            </div>
            <div>
              <div className="ph-brand-text">PlasmoX</div>
              <div className="ph-brand-sub">Pharmacist Portal</div>
            </div>
          </div>

          <nav className="ph-nav">
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `ph-nav-item${isActive ? ' active' : ''}`}
              >
                {({ isActive }) => (
                  <>
                    <div className="ph-nav-icon">{item.icon(isActive)}</div>
                    <span className="ph-nav-label">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="ph-profile">
            <div className="ph-profile-card" onClick={() => navigate('/pharmacist/settings')}>
              <div className="ph-avatar">{user?.name?.charAt(0) || 'P'}</div>
              <div className="ph-user-info">
                <div className="ph-user-name">{user?.name || 'Pharmacist'}</div>
                <div className="ph-user-role">Pharmacist</div>
              </div>
              <div className="ph-logout-btn" onClick={e => { e.stopPropagation(); handleLogout(); }}>
                <Icons.Logout />
              </div>
            </div>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className="ph-content">
          <Outlet />
        </main>

        {/* ── Mobile Bottom Nav ── */}
        <nav className="ph-bottom-nav">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `ph-nav-item${isActive ? ' active' : ''}`}
            >
              {({ isActive }) => (
                <>
                  <div className="ph-nav-icon">{item.icon(isActive)}</div>
                  <span className="ph-nav-label">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
}