import React, { useState, useMemo } from 'react';
import '../../styles/analytics.css';
const DEMO_ANALYTICS = {
  monthly: {
    registrations: [28, 32, 25, 38, 42, 35, 40, 45, 38, 48, 52, 42],
    verifications: [15, 18, 22, 25, 28, 30, 35, 32, 38, 42, 45, 40],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  },
  weekly: {
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    tasks: [8, 12, 10, 14, 16, 9, 5],
    completed: [7, 11, 9, 13, 15, 8, 4]
  },
  regions: [
    { name: 'Lagos State', patients: 245, chemists: 18, registrations: 42 },
    { name: 'Oyo State', patients: 198, chemists: 14, registrations: 35 },
    { name: 'Enugu State', patients: 267, chemists: 22, registrations: 48 },
    { name: 'Kaduna State', patients: 176, chemists: 12, registrations: 28 },
    { name: 'Kano State', patients: 212, chemists: 16, registrations: 38 }
  ],
  taskBreakdown: [
    { name: 'Registrations', value: 45, color: '#c0392b' },
    { name: 'Verifications', value: 28, color: '#27ae60' },
    { name: 'Chemist Support', value: 18, color: '#3498db' },
    { name: 'Education', value: 9, color: '#f39c12' }
  ],
  performance: {
    avgTasksPerDay: 12.4,
    completionRate: 92,
    patientSatisfaction: 4.8,
    chemistSatisfaction: 4.6,
    registrationGrowth: 15.3,
    verificationGrowth: 22.1
  }
};

const Icons = {
  TrendingUp: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 17"/><polyline points="23 6 23 12 17 12"/>
    </svg>
  ),
  Users: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  Check: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  Store: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 3L5 7v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7l-4-4z"/><line x1="6" y1="7" x2="18" y2="7"/><path d="M9 11v4M15 11v4"/>
    </svg>
  ),
  Star: () => (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  )
};

function SimpleBarChart({ data, label, height = 200 }) {
  const maxValue = Math.max(...data);
  return (
    <div className="agent-simple-chart">
      <div className="agent-chart-bars">
        {data.map((value, index) => (
          <div key={index} className="agent-bar-container">
            <div 
              className="agent-bar"
              style={{height: `${(value / maxValue) * 100}%`}}
            ></div>
            <span className="agent-bar-label">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SimplePieChart({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  return (
    <div className="agent-pie-chart">
      {data.map((item, index) => (
        <div key={index} className="agent-pie-item">
          <div className="agent-pie-color" style={{backgroundColor: item.color}}></div>
          <span className="agent-pie-label">{item.name}</span>
          <span className="agent-pie-value">{Math.round((item.value / total) * 100)}%</span>
        </div>
      ))}
    </div>
  );
}

export default function AgentAnalytics() {
  const [timeframe, setTimeframe] = useState('monthly');

  const chartData = timeframe === 'monthly' 
    ? DEMO_ANALYTICS.monthly.registrations 
    : DEMO_ANALYTICS.weekly.tasks;

  const labels = timeframe === 'monthly'
    ? DEMO_ANALYTICS.monthly.months
    : DEMO_ANALYTICS.weekly.days;

  return (
    <div className="agent-analytics-container">
      {/* Header */}
      <header className="agent-analytics-header">
        <div>
          <h1>Analytics & Performance</h1>
          <p>Track your agent performance metrics and insights</p>
        </div>
        <div className="agent-timeframe-selector">
          <button 
            className={`agent-timeframe-btn ${timeframe === 'weekly' ? 'active' : ''}`}
            onClick={() => setTimeframe('weekly')}
          >
            Weekly
          </button>
          <button 
            className={`agent-timeframe-btn ${timeframe === 'monthly' ? 'active' : ''}`}
            onClick={() => setTimeframe('monthly')}
          >
            Monthly
          </button>
        </div>
      </header>

      {/* Key Metrics */}
      <div className="agent-metrics-grid">
        <div className="agent-metric-card">
          <div className="agent-metric-icon trending">
            <Icons.TrendingUp />
          </div>
          <div className="agent-metric-content">
            <p className="agent-metric-label">Avg Tasks/Day</p>
            <p className="agent-metric-value">{DEMO_ANALYTICS.performance.avgTasksPerDay}</p>
            <p className="agent-metric-change positive">+2.1% this week</p>
          </div>
        </div>

        <div className="agent-metric-card">
          <div className="agent-metric-icon check">
            <Icons.Check />
          </div>
          <div className="agent-metric-content">
            <p className="agent-metric-label">Completion Rate</p>
            <p className="agent-metric-value">{DEMO_ANALYTICS.performance.completionRate}%</p>
            <p className="agent-metric-change positive">+3.2% this month</p>
          </div>
        </div>

        <div className="agent-metric-card">
          <div className="agent-metric-icon star">
            <Icons.Star />
          </div>
          <div className="agent-metric-content">
            <p className="agent-metric-label">Patient Satisfaction</p>
            <p className="agent-metric-value">{DEMO_ANALYTICS.performance.patientSatisfaction}</p>
            <p className="agent-metric-change">out of 5.0</p>
          </div>
        </div>

        <div className="agent-metric-card">
          <div className="agent-metric-icon check">
            <Icons.Check />
          </div>
          <div className="agent-metric-content">
            <p className="agent-metric-label">Reg. Growth Rate</p>
            <p className="agent-metric-value">+{DEMO_ANALYTICS.performance.registrationGrowth}%</p>
            <p className="agent-metric-change positive">vs. last month</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="agent-charts-grid">
        <div className="agent-chart-card">
          <h2>{timeframe === 'monthly' ? 'Monthly Registrations' : 'Weekly Tasks'}</h2>
          <SimpleBarChart data={chartData} label={timeframe === 'monthly' ? 'Registrations' : 'Tasks'} />
        </div>

        <div className="agent-chart-card">
          <h2>Task Breakdown</h2>
          <SimplePieChart data={DEMO_ANALYTICS.taskBreakdown} />
        </div>
      </div>

      {/* Regional Stats */}
      <div className="agent-card-elevated">
        <h2>Regional Performance</h2>
        <div className="agent-table-container">
          <table className="agent-analytics-table">
            <thead>
              <tr>
                <th>Region</th>
                <th>Patients</th>
                <th>Chemists</th>
                <th>Registrations</th>
                <th>Performance</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_ANALYTICS.regions.map((region, index) => (
                <tr key={index}>
                  <td className="region-name">{region.name}</td>
                  <td>{region.patients}</td>
                  <td>{region.chemists}</td>
                  <td>{region.registrations}</td>
                  <td>
                    <div className="agent-progress-bar">
                      <div 
                        className="agent-progress-fill"
                        style={{width: `${(region.registrations / 50) * 100}%`}}
                      ></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Growth Trends */}
      <div className="agent-trends-grid">
        <div className="agent-trend-card">
          <h3>Registration Growth</h3>
          <div className="agent-trend-number positive">+{DEMO_ANALYTICS.performance.registrationGrowth}%</div>
          <p className="agent-trend-desc">Compared to last month</p>
          <div className="agent-trend-bar">
            <div className="agent-trend-fill" style={{width: '73%'}}></div>
          </div>
        </div>

        <div className="agent-trend-card">
          <h3>Verification Growth</h3>
          <div className="agent-trend-number positive">+{DEMO_ANALYTICS.performance.verificationGrowth}%</div>
          <p className="agent-trend-desc">Compared to last month</p>
          <div className="agent-trend-bar">
            <div className="agent-trend-fill" style={{width: '88%'}}></div>
          </div>
        </div>

        <div className="agent-trend-card">
          <h3>Chemist Satisfaction</h3>
          <div className="agent-trend-number">{DEMO_ANALYTICS.performance.chemistSatisfaction}</div>
          <p className="agent-trend-desc">out of 5.0 rating</p>
          <div className="agent-trend-rating">
            {[...Array(5)].map((_, i) => (
              <Icons.Star key={i} />
            ))}
          </div>
        </div>

        <div className="agent-trend-card">
          <h3>Monthly Targets</h3>
          <div className="agent-trend-number positive">{DEMO_ANALYTICS.performance.completionRate}%</div>
          <p className="agent-trend-desc">Goal achievement</p>
          <div className="agent-trend-bar">
            <div className="agent-trend-fill" style={{width: '92%'}}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
