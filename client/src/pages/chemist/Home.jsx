import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import '../../styles/chemist.css';


export default function ChemistHome() {
  const navigate = useNavigate();
  const [shop, setShop] = useState(null);
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const shopRes = await api.get('/shops/my');
      setShop(shopRes.data);

      const statsRes = await api.get('/shops/my/stats');
      setStats(statsRes.data || {});
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <div className="chemist-page">
      <header className="chemist-header">
        <h1 className="chemist-title">{shop?.name || 'My Chemist Shop'}</h1>
        <button onClick={() => navigate('/chemist/settings')} className="settings-btn-large">⚙️</button>
      </header>

      <div className="chemist-main">
        <div className="location-display">
          <span className="location-label">📍</span>
          <span className="location-text">{shop?.address || 'Location not set'}</span>
        </div>

        <div className="big-buttons">
          <button 
            onClick={() => navigate('/chemist/stock')}
            className="big-btn primary"
          >
            <span className="btn-icon">📦</span>
            <span className="btn-label">Update Stock</span>
            <span className="btn-desc">Quick count or voice input</span>
          </button>

          <button 
            onClick={() => navigate('/chemist/analytics')}
            className="big-btn"
          >
            <span className="btn-icon">📊</span>
            <span className="btn-label">View Analytics</span>
            <span className="btn-desc">Sales & visits</span>
          </button>
        </div>

        <div className="quick-stats">
          <div className="stat-big">
            <div className="stat-label">Profile Views This Week</div>
            <div className="stat-number">{stats.weekViewCount || 0}</div>
          </div>
          <div className="stat-big">
            <div className="stat-label">New Customers</div>
            <div className="stat-number">{stats.newCustomers || 0}</div>
          </div>
        </div>

        <div className="info-section">
          <h3>💡 Tip</h3>
          <p>Update your stock regularly so patients can find your drugs on the map!</p>
        </div>
      </div>
    </div>
  );
}
