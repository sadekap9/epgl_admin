import React from 'react';

export default function RecentActivity({ activities, triggerToast }) {
  return (
    <div className="dashboard-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="card-header-row">
        <h3 className="card-title">Recent Activity</h3>
        <button 
          className="view-all-btn" 
          onClick={() => triggerToast("Already viewing all recent updates")}
        >
          View All
        </button>
      </div>

      <div className="activity-list">
        {activities.map(act => (
          <div className="activity-item" key={act.id}>
            <div 
              className="activity-icon-container" 
              style={{ backgroundColor: act.bg, color: act.color }}
            >
              {act.emoji}
            </div>
            <div className="activity-details">
              <span className="activity-desc">{act.text}</span>
              <span className="activity-time">{act.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
