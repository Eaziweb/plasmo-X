import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import '../../styles/pharmacist.css';


export default function PharmacistHome() {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const [shop, setShop] = useState(null);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShopData();
  }, []);

  const fetchShopData = async () => {
    try {
      const shopRes = await api.get('/shops/my');
      setShop(shopRes.data);

      const statsRes = await api.get('/shops/my/stats');
      setStats(statsRes.data || {});
    } catch (err) {
      console.error('Error fetching shop:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="page">Loading...</div>;

  return (
    <div className="page pharmacist-page">
      <header className="page-header">
        <h1>Pharmacy Dashboard</h1>
        <div className="header-actions">
          <button onClick={() => navigate('/pharmacist/settings')} className="nav-btn">⚙️ Settings</button>
        </div>
      </header>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>{shop?.name}</h2>
          <p className="location">📍 {shop?.address}</p>
          <p className="badge verified">✓ Verified Pharmacy</p>
        </div>

        <div className="stats-row">
          <div className="stat-box">
            <div className="stat-label">Low Stock Items</div>
            <div className="stat-value red">{stats.lowStockCount || 0}</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Active Drugs</div>
            <div className="stat-value green">{stats.activeDrugCount || 0}</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Profile Views</div>
            <div className="stat-value blue">{stats.viewCount || 0}</div>
          </div>
        </div>

        <div className="action-buttons">
          <button 
            onClick={() => navigate('/pharmacist/inventory')}
            className="action-btn primary"
          >
            📦 Manage Inventory
          </button>
          <button 
            onClick={() => navigate('/pharmacist/analytics')}
            className="action-btn"
          >
            📊 View Analytics
          </button>
        </div>

        <div className="recent-activity">
          <h3>Recent Stock Updates</h3>
          <div className="activity-list">
            {stats.recentUpdates ? stats.recentUpdates.map((update, idx) => (
              <div key={idx} className="activity-item">
                <span className="drug-name">{update.drugName}</span>
                <span className="status">{update.status}</span>
                <span className="time">{new Date(update.time).toLocaleDateString()}</span>
              </div>
            )) : (
              <p className="empty">No recent updates</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
