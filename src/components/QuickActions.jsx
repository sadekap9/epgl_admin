import React from 'react';
import { PlusIcon, DownloadIcon } from './Icons';

export default function QuickActions({ openNewFormModal, triggerToast }) {
  return (
    <div className="dashboard-card">
      <div className="card-header-row">
        <h3 className="card-title">Quick Actions</h3>
      </div>
      
      <div className="quick-actions-grid">
        <button className="quick-action-card-btn lead" onClick={() => openNewFormModal('lead')}>
          <div className="qa-icon-box">👤<PlusIcon /></div>
          <span className="qa-title">Add New Lead</span>
          <span className="qa-subtitle">Log request info</span>
        </button>

        <button className="quick-action-card-btn ticket" onClick={() => openNewFormModal('ticket')}>
          <div className="qa-icon-box">🎫<PlusIcon /></div>
          <span className="qa-title">Add Service Ticket</span>
          <span className="qa-subtitle">Open support request</span>
        </button>

        <button className="quick-action-card-btn client" onClick={() => openNewFormModal('client')}>
          <div className="qa-icon-box">🏢<PlusIcon /></div>
          <span className="qa-title">Add New Client</span>
          <span className="qa-subtitle">Onboard corporate</span>
        </button>

        <button className="quick-action-card-btn content" onClick={() => openNewFormModal('content')}>
          <div className="qa-icon-box">📝<PlusIcon /></div>
          <span className="qa-title">Add New Content</span>
          <span className="qa-subtitle">Update landing page</span>
        </button>
      </div>

      <button 
        className="export-csv-btn" 
        onClick={() => triggerToast("Generating CSV and downloading all requests...")}
      >
        <DownloadIcon />
        Export All Requests <span style={{ fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.72rem' }}>Download requests as CSV</span>
      </button>
    </div>
  );
}
