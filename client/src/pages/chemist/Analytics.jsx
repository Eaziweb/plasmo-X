import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import '../../styles/chemist.css';


export default function ChemistAnalytics() {
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState({});

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get('/shops/my/analytics');
      setAnalytics(res.data || {});
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <div className="chemist-page">
      <header className="chemist-header">
        <button onClick={() => navigate('/chemist/home')} className="back-btn-large">←</button>
        <h1 className="chemist-title">Your Business</h1>
      </header>

      <div className="chemist-main">
        <div className="analytics-simple">
          <div className="big-stat">
            <div className="stat-name">People Visited Your Shop</div>
            <div className="stat-big-number">{analytics.totalVisits || 0}</div>
            <div className="stat-period">This Month</div>
          </div>

          <div className="big-stat">
            <div className="stat-name">New Customers Found You</div>
            <div className="stat-big-number">{analytics.newCustomers || 0}</div>
            <div className="stat-period">This Month</div>
          </div>

          <div className="big-stat">
            <div className="stat-name">Rating</div>
            <div className="stat-big-number">⭐ {analytics.rating || 0}</div>
            <div className="stat-period">From {analytics.ratingCount || 0} customers</div>
          </div>
        </div>

        <div className="info-section">
          <h3>📈 How to Get More Customers</h3>
          <ul>
            <li>✓ Keep your stock updated on the app</li>
            <li>✓ Add good opening hours and prices</li>
            <li>✓ Make sure your location is correct</li>
            <li>✓ Provide good service so customers rate you</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
