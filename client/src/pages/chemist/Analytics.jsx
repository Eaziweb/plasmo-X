import React, { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users, Star } from 'lucide-react';
import api from '../../utils/api';
import './Chemist.css';

export default function ChemistAnalytics() {
  const navigate = useNavigate();
  const { currentChemist } = useOutletContext() || {};
  const [analytics, setAnalytics] = useState(null);
  const [timeframe, setTimeframe] = useState('month');

  useEffect(() => {
    if (currentChemist) {
      setAnalytics({
        totalVisits: currentChemist.totalVisits,
        newCustomers: currentChemist.newCustomers,
        rating: currentChemist.rating,
        customers: currentChemist.customers,
        revenue: currentChemist.revenue,
        weekData: [
          { day: 'Mon', visits: 65, revenue: 42000 },
          { day: 'Tue', visits: 78, revenue: 51000 },
          { day: 'Wed', visits: 92, revenue: 63000 },
          { day: 'Thu', visits: 88, revenue: 58000 },
          { day: 'Fri', visits: 105, revenue: 72000 },
          { day: 'Sat', visits: 120, revenue: 85000 },
          { day: 'Sun', visits: 75, revenue: 45000 }
        ]
      });
    } else {
      fetchAnalytics();
    }
  }, [currentChemist]);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get('/shops/my/analytics');
      setAnalytics(res.data || {});
    } catch (err) {
      console.error('Error:', err);
      // Demo data for testing
      setAnalytics({
        totalVisits: 524,
        newCustomers: 34,
        rating: 4.7,
        customers: 156,
        revenue: 285000,
        weekData: [
          { day: 'Mon', visits: 65, revenue: 42000 },
          { day: 'Tue', visits: 78, revenue: 51000 },
          { day: 'Wed', visits: 92, revenue: 63000 },
          { day: 'Thu', visits: 88, revenue: 58000 },
          { day: 'Fri', visits: 105, revenue: 72000 },
          { day: 'Sat', visits: 120, revenue: 85000 },
          { day: 'Sun', visits: 75, revenue: 45000 }
        ]
      });
    }
  };

  const maxVisits = analytics?.weekData?.length > 0 
    ? Math.max(...analytics.weekData.map(d => d.visits))
    : 100;

  return (
    <div className="chemist-page">
      <header className="chemist-header">
        <button onClick={() => navigate('/chemist/home')} className="back-btn-large">
          <ArrowLeft size={24} />
        </button>
        <h1 className="chemist-title">Analytics</h1>
      </header>

      <div className="chemist-main">
        {analytics && (
          <>
            <div className="timeframe-selector">
              <button 
                className={`tf-btn ${timeframe === 'week' ? 'active' : ''}`}
                onClick={() => setTimeframe('week')}
              >
                Week
              </button>
              <button 
                className={`tf-btn ${timeframe === 'month' ? 'active' : ''}`}
                onClick={() => setTimeframe('month')}
              >
                Month
              </button>
            </div>

            <div className="analytics-cards">
              <div className="analytics-card">
                <div className="card-icon">👁️</div>
                <div className="card-label">Total Visits</div>
                <div className="card-value">{analytics.totalVisits}</div>
              </div>

              <div className="analytics-card">
                <div className="card-icon">👤</div>
                <div className="card-label">New Customers</div>
                <div className="card-value">{analytics.newCustomers}</div>
              </div>

              <div className="analytics-card">
                <div className="card-icon">⭐</div>
                <div className="card-label">Rating</div>
                <div className="card-value">{analytics.rating}</div>
              </div>

              <div className="analytics-card">
                <div className="card-icon">💰</div>
                <div className="card-label">Revenue</div>
                <div className="card-value">₦{(analytics.revenue / 1000).toFixed(0)}K</div>
              </div>
            </div>

            <div className="chart-section">
              <h3>Daily Performance</h3>
              <div className="mini-chart">
                {analytics.weekData?.map((data, idx) => {
                  const height = (data.visits / maxVisits) * 100;
                  return (
                    <div key={idx} className="chart-bar-container">
                      <div className="chart-bar-wrapper">
                        <div 
                          className="chart-bar"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <div className="chart-label">{data.day}</div>
                      <div className="chart-value">{data.visits}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="info-section">
              <h3>📈 Performance Tips</h3>
              <ul>
                <li>Keep stock updated regularly</li>
                <li>Respond quickly to inquiries</li>
                <li>Maintain accurate opening hours</li>
                <li>Encourage customer reviews</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
