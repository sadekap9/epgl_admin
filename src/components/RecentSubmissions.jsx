import React from 'react';
import { EyeIcon } from './Icons';

export default function RecentSubmissions({ filteredSubmissions, setSelectedSubmission }) {
  return (
    <div className="dashboard-card submissions-card">
      <div className="submissions-header-row">
        <h3 className="card-title">Recent Submissions</h3>
      </div>

      <div className="table-wrapper">
        <table className="submissions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Name/Org</th>
              <th>Type</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSubmissions.length > 0 ? (
              filteredSubmissions.map(sub => (
                <tr key={sub.id}>
                  <td className="submission-date">{sub.date}</td>
                  <td className="submission-org">{sub.name}</td>
                  <td className="submission-type">{sub.type}</td>
                  <td className="submission-contact">{sub.contact}</td>
                  <td>
                    <span className={`status-badge ${sub.status.replace(' ', '-')}`}>
                      {sub.status}
                    </span>
                  </td>
                  <td className="submission-location">{sub.location}</td>
                  <td>
                    <button 
                      className="action-btn" 
                      onClick={() => setSelectedSubmission(sub)} 
                      title="View Details"
                    >
                      <EyeIcon />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-secondary)' }}>
                  No records matched search query
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
