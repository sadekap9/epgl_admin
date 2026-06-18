import React from 'react';
import {
  ArrowUpRight,
  ArrowDownRight,
  LeadsSparkline,
  TicketsSparkline,
  ResolvedSparkline,
  ClientsSparkline,
  RequestsSparkline
} from './Icons';

export default function MetricsRow({ openTicketsCount = 89 }) {
  return (
    <section className="metrics-grid">
      
      {/* Card 1: Total Leads */}
      <div className="dashboard-card metric-card">
        <div className="metric-header">
          <div className="metric-title-group">
            <span className="metric-label">Total Leads</span>
            <span className="metric-sublabel">This Month</span>
          </div>
          <div className="metric-icon-box" style={{ backgroundColor: '#ecfdf5', color: '#10b981' }}>👤</div>
        </div>
        <span className="metric-value">1,248</span>
        <span className="metric-trend up">
          <ArrowUpRight /> 18.6% <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>vs last month</span>
        </span>
        <div className="sparkline-container">
          <LeadsSparkline />
        </div>
      </div>

      {/* Card 2: Open Tickets */}
      <div className="dashboard-card metric-card">
        <div className="metric-header">
          <div className="metric-title-group">
            <span className="metric-label">Open Tickets</span>
            <span className="metric-sublabel">This Month</span>
          </div>
          <div className="metric-icon-box" style={{ backgroundColor: '#fef2f2', color: '#ef4444' }}>🎫</div>
        </div>
        <span className="metric-value">{openTicketsCount}</span>
        <span className="metric-trend down">
          <ArrowDownRight /> 12.4% <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>vs last month</span>
        </span>
        <div className="sparkline-container">
          <TicketsSparkline />
        </div>
      </div>

      {/* Card 3: Resolved Tickets */}
      <div className="dashboard-card metric-card">
        <div className="metric-header">
          <div className="metric-title-group">
            <span className="metric-label">Resolved Tickets</span>
            <span className="metric-sublabel">This Month</span>
          </div>
          <div className="metric-icon-box" style={{ backgroundColor: '#ecfdf5', color: '#10b981' }}>✔️</div>
        </div>
        <span className="metric-value">320</span>
        <span className="metric-trend up">
          <ArrowUpRight /> 22.8% <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>vs last month</span>
        </span>
        <div className="sparkline-container">
          <ResolvedSparkline />
        </div>
      </div>

      {/* Card 4: Corporate Clients */}
      <div className="dashboard-card metric-card">
        <div className="metric-header">
          <div className="metric-title-group">
            <span className="metric-label">Corporate Clients</span>
            <span className="metric-sublabel">Total</span>
          </div>
          <div className="metric-icon-box" style={{ backgroundColor: '#eff6ff', color: '#3b82f6' }}>🏢</div>
        </div>
        <span className="metric-value">27</span>
        <span className="metric-trend up">
          <ArrowUpRight /> 8.3% <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>vs last month</span>
        </span>
        <div className="sparkline-container">
          <ClientsSparkline />
        </div>
      </div>

      {/* Card 5: Website Requests */}
      <div className="dashboard-card metric-card">
        <div className="metric-header">
          <div className="metric-title-group">
            <span className="metric-label">Website Requests</span>
            <span className="metric-sublabel">This Month</span>
          </div>
          <div className="metric-icon-box" style={{ backgroundColor: '#eff6ff', color: '#3b82f6' }}>🌐</div>
        </div>
        <span className="metric-value">532</span>
        <span className="metric-trend up">
          <ArrowUpRight /> 15.7% <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>vs last month</span>
        </span>
        <div className="sparkline-container">
          <RequestsSparkline />
        </div>
      </div>
    </section>
  );
}
