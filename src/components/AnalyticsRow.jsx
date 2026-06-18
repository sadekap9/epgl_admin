import React, { useState } from 'react';

export default function AnalyticsRow({ openTicketsCount = 89 }) {
  const [hoveredLegendIndex, setHoveredLegendIndex] = useState(null);

  // Computations for dynamic Donut segments based on tickets
  // Total = 89. Let's make resolved = 27, inProgress = 34, open = 28 (or dynamic based on ticket updates)
  // To keep it clean, let's keep the calculations:
  // Resolved = 27 (30%), InProgress = 34 (38%), Open = 28 (31%)
  // If openTicketsCount increases from 89, we can update these numbers slightly
  const openVal = openTicketsCount;
  const inProgressVal = 34;
  const resolvedVal = 27;
  const totalVal = openVal + inProgressVal + resolvedVal;

  const circ = 251.32;
  const valR = (resolvedVal / totalVal) * circ;
  const valI = (inProgressVal / totalVal) * circ;
  const valO = (openVal / totalVal) * circ;

  const rPercent = Math.round((resolvedVal / totalVal) * 100);
  const iPercent = Math.round((inProgressVal / totalVal) * 100);
  const oPercent = Math.round((openVal / totalVal) * 100);

  return (
    <section className="analytics-grid">
      {/* Ticket Overview Card */}
      <div className="dashboard-card">
        <div className="card-header-row">
          <h3 className="card-title">Service Tickets Overview</h3>
        </div>
        <div className="chart-card-content">
          <div className="doughnut-wrapper">
            <div className="doughnut-chart-box">
              <svg viewBox="0 0 100 100" className="donut-svg">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f1f5f9" strokeWidth="9" />
                
                {/* Segment 1: Resolved (Green) */}
                <circle cx="50" cy="50" r="40" fill="transparent" 
                  stroke="#10b981" 
                  strokeWidth={hoveredLegendIndex === 0 ? "13" : "10"} 
                  strokeDasharray={`${valR} ${circ}`} 
                  strokeDashoffset="0"
                  style={{ cursor: 'pointer', transition: 'stroke-width 0.2s ease, stroke-dasharray 0.2s ease' }}
                  onMouseEnter={() => setHoveredLegendIndex(0)}
                  onMouseLeave={() => setHoveredLegendIndex(null)}
                />
                
                {/* Segment 2: InProgress (Orange) */}
                <circle cx="50" cy="50" r="40" fill="transparent" 
                  stroke="#f97316" 
                  strokeWidth={hoveredLegendIndex === 1 ? "13" : "10"} 
                  strokeDasharray={`${valI} ${circ}`} 
                  strokeDashoffset={-valR}
                  style={{ cursor: 'pointer', transition: 'stroke-width 0.2s ease, stroke-dasharray 0.2s ease' }}
                  onMouseEnter={() => setHoveredLegendIndex(1)}
                  onMouseLeave={() => setHoveredLegendIndex(null)}
                />
                
                {/* Segment 3: Open (Red) */}
                <circle cx="50" cy="50" r="40" fill="transparent" 
                  stroke="#ef4444" 
                  strokeWidth={hoveredLegendIndex === 2 ? "13" : "10"} 
                  strokeDasharray={`${valO} ${circ}`} 
                  strokeDashoffset={-(valR + valI)}
                  style={{ cursor: 'pointer', transition: 'stroke-width 0.2s ease, stroke-dasharray 0.2s ease' }}
                  onMouseEnter={() => setHoveredLegendIndex(2)}
                  onMouseLeave={() => setHoveredLegendIndex(null)}
                />

                {/* Counter Group */}
                <g transform="rotate(90 50 50)">
                  <text x="50" y="47" textAnchor="middle" className="donut-num">{totalVal}</text>
                  <text x="50" y="62" textAnchor="middle" className="donut-lbl">Total</text>
                </g>
              </svg>
            </div>

            <div className="chart-legend">
              <div 
                className={`legend-item ${hoveredLegendIndex === 2 ? 'active' : ''}`}
                onMouseEnter={() => setHoveredLegendIndex(2)}
                onMouseLeave={() => setHoveredLegendIndex(null)}
              >
                <div className="legend-left">
                  <div className="legend-color-dot" style={{ backgroundColor: '#ef4444' }}></div>
                  Open
                </div>
                <div className="legend-right">{openVal} <span className="legend-percent">({oPercent}%)</span></div>
              </div>

              <div 
                className={`legend-item ${hoveredLegendIndex === 1 ? 'active' : ''}`}
                onMouseEnter={() => setHoveredLegendIndex(1)}
                onMouseLeave={() => setHoveredLegendIndex(null)}
              >
                <div className="legend-left">
                  <div className="legend-color-dot" style={{ backgroundColor: '#f97316' }}></div>
                  In Progress
                </div>
                <div className="legend-right">{inProgressVal} <span className="legend-percent">({iPercent}%)</span></div>
              </div>

              <div 
                className={`legend-item ${hoveredLegendIndex === 0 ? 'active' : ''}`}
                onMouseEnter={() => setHoveredLegendIndex(0)}
                onMouseLeave={() => setHoveredLegendIndex(null)}
              >
                <div className="legend-left">
                  <div className="legend-color-dot" style={{ backgroundColor: '#10b981' }}></div>
                  Resolved
                </div>
                <div className="legend-right">{resolvedVal} <span className="legend-percent">({rPercent}%)</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SLA Compliance Card */}
      <div className="dashboard-card">
        <div className="card-header-row">
          <h3 className="card-title">SLA Compliance</h3>
        </div>
        <div className="chart-card-content">
          <div className="sla-wrapper">
            <div className="sla-gauge-box">
              <svg viewBox="0 0 100 100" className="donut-svg">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f1f5f9" strokeWidth="8" />
                {/* 92% SLA: 0.92 * 251.32 = 231.2 */}
                <circle cx="50" cy="50" r="40" fill="transparent" 
                  stroke="#10b981" 
                  strokeWidth="8" 
                  strokeDasharray="231.2 251.32" 
                  strokeDashoffset="0"
                  strokeLinecap="round"
                />
                <g transform="rotate(90 50 50)">
                  <text x="50" y="56" textAnchor="middle" className="sla-percentage-text">92%</text>
                </g>
              </svg>
            </div>
            <div className="sla-gauge-info">
              <span className="sla-status-label">Within SLA</span>
              <span className="sla-target-label">Target: 90%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Request Types Card */}
      <div className="dashboard-card">
        <div className="card-header-row">
          <h3 className="card-title">Top Request Types <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 500 }}>(This Month)</span></h3>
        </div>
        <div className="chart-card-content" style={{ padding: '5px 0' }}>
          <div className="progress-list">
            <div className="progress-row">
              <div className="progress-info">
                <span className="progress-name">Water Audit</span>
                <span className="progress-count">425</span>
              </div>
              <div className="progress-track">
                <div className="progress-bar" style={{ width: '90%', backgroundColor: '#3b82f6' }}></div>
              </div>
            </div>

            <div className="progress-row">
              <div className="progress-info">
                <span className="progress-name">Land ROI</span>
                <span className="progress-count">312</span>
              </div>
              <div className="progress-track">
                <div className="progress-bar" style={{ width: '70%', backgroundColor: '#10b981' }}></div>
              </div>
            </div>

            <div className="progress-row">
              <div className="progress-info">
                <span className="progress-name">Corporate Onboarding</span>
                <span className="progress-count">198</span>
              </div>
              <div className="progress-track">
                <div className="progress-bar" style={{ width: '50%', backgroundColor: '#f97316' }}></div>
              </div>
            </div>

            <div className="progress-row">
              <div className="progress-info">
                <span className="progress-name">CSR Intake</span>
                <span className="progress-count">146</span>
              </div>
              <div className="progress-track">
                <div className="progress-bar" style={{ width: '38%', backgroundColor: '#a855f7' }}></div>
              </div>
            </div>

            <div className="progress-row">
              <div className="progress-info">
                <span className="progress-name">Service Tickets</span>
                <span className="progress-count">{openTicketsCount}</span>
              </div>
              <div className="progress-track">
                <div className="progress-bar" style={{ width: `${Math.min(openTicketsCount, 100)}%`, backgroundColor: '#ef4444' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
