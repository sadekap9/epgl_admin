import React from 'react';
import { EditIcon } from './Icons';

export default function ImpactTicker({ tickerData, setEditTickerOpen }) {
  return (
    <div className="dashboard-card">
      <div className="card-header-row">
        <div className="ticker-title-group">
          <h3 className="card-title">IMPACT TICKER</h3>
          <span className="live-badge">Live Overview</span>
        </div>
        <button 
          className="edit-ticker-btn" 
          onClick={() => setEditTickerOpen(true)}
        >
          <EditIcon /> Edit Ticker
        </button>
      </div>

      <div className="ticker-grid">
        <div className="ticker-item">
          <div className="ticker-icon-box" style={{ color: '#3b82f6' }}>🏢</div>
          <span className="ticker-label">Corporate Branches</span>
          <span className="ticker-value">{tickerData.branches}+</span>
        </div>

        <div className="ticker-item">
          <div className="ticker-icon-box" style={{ color: '#10b981' }}>🌲</div>
          <span className="ticker-label">Trees Managed</span>
          <span className="ticker-value">{tickerData.trees}+</span>
        </div>

        <div className="ticker-item">
          <div className="ticker-icon-box" style={{ color: '#60a5fa' }}>💧</div>
          <span className="ticker-label">Community RO Plants</span>
          <span className="ticker-value">{tickerData.plants}+</span>
        </div>

        <div className="ticker-item">
          <div className="ticker-icon-box" style={{ color: '#f59e0b' }}>👥</div>
          <span className="ticker-label">CSR Communities</span>
          <span className="ticker-value">{tickerData.communities}+</span>
        </div>
      </div>
    </div>
  );
}
