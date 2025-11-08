import React from 'react';
import Card from '../components/Card';
import './WhyUs.css';

const WhyUs: React.FC = () => {
  // Mock data for the chart
  const chartData = [
    { month: 'Jan', value: 1800000 },
    { month: 'Feb', value: 1950000 },
    { month: 'Mar', value: 2100000 },
    { month: 'Apr', value: 2250000 },
    { month: 'May', value: 2350000 },
    { month: 'Jun', value: 2450000 },
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));
  const minValue = Math.min(...chartData.map(d => d.value));
  const range = maxValue - minValue;

  return (
    <section className="why-us">
      <div className="why-us-container">
        <div className="why-us-header">
          <div className="section-label">WHY CHOOSE US</div>
          <h2 className="section-title">Trusted by thousands of growing businesses.</h2>
        </div>
        <div className="why-us-grid">
          <Card variant="stat" className="stat-card">
            <div className="stat-number">5k+</div>
            <div className="stat-label">Active businesses trust our platform daily.</div>
          </Card>
          <Card variant="stat" className="stat-card">
            <div className="stat-text">Withdraw funds instantly, 24/7 with no limits or delays.</div>
            <div className="transaction-icons">
              <div className="transaction-icon red">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <div className="transaction-arrows">
                <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
                  <path d="M0 8h36M32 4l4 4-4 4" stroke="var(--color-teal)" strokeWidth="2" />
                  <path d="M40 8H4M8 4l-4 4 4 4" stroke="var(--color-teal)" strokeWidth="2" />
                </svg>
              </div>
              <div className="transaction-icon navy">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
                </svg>
              </div>
            </div>
          </Card>
          <Card variant="stat" className="stat-card">
            <div className="stat-title">Stable Returns</div>
            <div className="stat-description">
              Earn consistent yields on your cash reserves with zero market risk or volatility.
            </div>
          </Card>
          <Card variant="stat" className="stat-card summary-card">
            <div className="summary-header">
              <div className="summary-label">Summary</div>
              <div className="summary-dropdown">
                6 Months
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </div>
            <div className="summary-amount">$2,450,000</div>
            <div className="chart-container">
              <svg className="chart" viewBox="0 0 400 120" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--color-teal)" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="var(--color-teal)" stopOpacity="0.05" />
                  </linearGradient>
                </defs>
                <path
                  d={`M ${chartData.map((d, i) => {
                    const x = (i / (chartData.length - 1)) * 400;
                    const y = 120 - ((d.value - minValue) / range) * 100;
                    return `${x},${y}`;
                  }).join(' L ')}`}
                  fill="url(#chartGradient)"
                  stroke="none"
                />
                <path
                  d={`M ${chartData.map((d, i) => {
                    const x = (i / (chartData.length - 1)) * 400;
                    const y = 120 - ((d.value - minValue) / range) * 100;
                    return `${x},${y}`;
                  }).join(' L ')}`}
                  fill="none"
                  stroke="var(--color-teal)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="chart-labels">
                {chartData.map((d) => (
                  <span key={d.month} className="chart-label">{d.month}</span>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;

