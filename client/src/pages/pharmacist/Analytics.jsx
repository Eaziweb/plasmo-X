import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import '../../styles/pharmacist.css';

export default function PharmacistAnalytics() {
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState({});
  const [timeframe, setTimeframe] = useState('week');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [timeframe]);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get(`/shops/my/analytics?timeframe=${timeframe}`);
      setAnalytics(res.data || {});
    } catch (err) {
      console.error('Error fetching analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="page">Loading...</div>;

  return (
    <div className="page pharmacist-page">
      <header className="page-header">
        <button onClick={() => navigate('/pharmacist/home')} className="back-btn">← Back</button>
        <h1>Analytics</h1>
      </header>

      <div className="analytics-container">
        <div className="timeframe-selector">
          <button 
            className={timeframe === 'day' ? 'active' : ''}
            onClick={() => setTimeframe('day')}
          >
            Daily
          </button>
          <button 
            className={timeframe === 'week' ? 'active' : ''}
            onClick={() => setTimeframe('week')}
          >
            Weekly
          </button>
          <button 
            className={timeframe === 'month' ? 'active' : ''}
            onClick={() => setTimeframe('month')}
          >
            Monthly
          </button>
        </div>

        <div className="analytics-grid">
          <div className="analytics-card">
            <h3>Total Sales</h3>
            <div className="big-number">₦{(analytics.totalSales || 0).toLocaleString()}</div>
            <p className="change positive">+12% from last period</p>
          </div>

          <div className="analytics-card">
            <h3>Transactions</h3>
            <div className="big-number">{analytics.transactionCount || 0}</div>
            <p className="change positive">+8% from last period</p>
          </div>

          <div className="analytics-card">
            <h3>Profile Views</h3>
            <div className="big-number">{analytics.viewCount || 0}</div>
            <p className="change positive">+15% from last period</p>
          </div>

          <div className="analytics-card">
            <h3>Average Order Value</h3>
            <div className="big-number">₦{(analytics.avgOrderValue || 0).toLocaleString()}</div>
            <p className="change">Consistent</p>
          </div>
        </div>

        <div className="analytics-section">
          <h3>Top Selling Drugs</h3>
          <div className="drug-list">
            {analytics.topDrugs ? analytics.topDrugs.map((drug, idx) => (
              <div key={idx} className="drug-item">
                <span className="rank">#{idx + 1}</span>
                <span className="name">{drug.name}</span>
                <span className="units">{drug.units} units</span>
              </div>
            )) : (
              <p className="empty">No data available</p>
            )}
          </div>
        </div>

        <div className="analytics-section">
          <h3>Inventory Health</h3>
          <div className="health-cards">
            <div className="health-card good">
              <div className="health-label">Well Stocked</div>
              <div className="health-number">{analytics.wellStocked || 0} drugs</div>
            </div>
            <div className="health-card warning">
              <div className="health-label">Low Stock</div>
              <div className="health-number">{analytics.lowStock || 0} drugs</div>
            </div>
            <div className="health-card critical">
              <div className="health-label">Out of Stock</div>
              <div className="health-number">{analytics.outOfStock || 0} drugs</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
