import React, { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { Settings, TrendingUp, Users } from 'lucide-react';
import api from '../../utils/api';
import './Chemist.css';

export default function ChemistHome() {
  const navigate = useNavigate();
  const { currentChemist } = useOutletContext() || {};
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (currentChemist) {
      setStats({
        weekViewCount: currentChemist.weekViewCount,
        newCustomers: currentChemist.newCustomers,
        revenue: currentChemist.revenue,
        totalVisits: currentChemist.totalVisits,
        rating: currentChemist.rating
      });
    } else {
      fetchData();
    }
  }, [currentChemist]);

  const fetchData = async () => {
    try {
      const statsRes = await api.get('/shops/my/stats');
      setStats(statsRes.data || {});
    } catch (err) {
      console.error('Error:', err);
      // Demo fallback
      setStats({
        weekViewCount: 892,
        newCustomers: 34,
        revenue: 285000,
        totalVisits: 524,
        rating: 4.7
      });
    }
  };

  return (
    <div className="chemist-page">
      <header className="chemist-header">
        <div>
          <h1 className="chemist-title">
            {currentChemist?.icon} {currentChemist?.name || 'My Chemist Shop'}
          </h1>
          <p className="chemist-subtitle">{currentChemist?.location || 'Your location'}</p>
        </div>
        <button onClick={() => navigate('/chemist/settings')} className="settings-btn-large">
          <Settings size={24} />
        </button>
      </header>

      <div className="chemist-main">
        <div className="location-display">
          <span className="location-icon">📍</span>
          <span className="location-text">{currentChemist?.address || 'Location not set'}</span>
        </div>

        <div className="quick-actions">
          <button 
            onClick={() => navigate('/chemist/stock')}
            className="action-card primary"
          >
            <div className="action-icon">📦</div>
            <div className="action-title">Update Stock</div>
            <div className="action-desc">Quick count</div>
          </button>

          <button 
            onClick={() => navigate('/chemist/analytics')}
            className="action-card"
          >
            <div className="action-icon">📊</div>
            <div className="action-title">Analytics</div>
            <div className="action-desc">View stats</div>
          </button>

          <button 
            onClick={() => navigate('/chemist/settings')}
            className="action-card"
          >
            <div className="action-icon">⚙️</div>
            <div className="action-title">Settings</div>
            <div className="action-desc">Edit profile</div>
          </button>
        </div>

        {stats && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">👁️</div>
                <div className="stat-value">{stats.weekViewCount || 0}</div>
                <div className="stat-label">Views This Week</div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">👤</div>
                <div className="stat-value">{stats.newCustomers || 0}</div>
                <div className="stat-label">New Customers</div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-value">{stats.rating || 0}</div>
                <div className="stat-label">Rating</div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">💰</div>
                <div className="stat-value">₦{(stats.revenue || 0).toLocaleString()}</div>
                <div className="stat-label">Revenue</div>
              </div>
            </div>

            <div className="info-section">
              <h3>📈 Growth Tips</h3>
              <ul>
                <li>Update stock regularly for better visibility</li>
                <li>Respond quickly to customer inquiries</li>
                <li>Maintain accurate opening hours</li>
                <li>Ask satisfied customers for ratings</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
