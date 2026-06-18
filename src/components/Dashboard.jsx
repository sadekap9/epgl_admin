import React, { useState, useEffect, useCallback } from 'react';

/* ══════════════════════════════════════════
   SVG ICONS
══════════════════════════════════════════ */
const Icon = ({ d, size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const ICONS = {
  dashboard: ['M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M9 22V12h6v10'],
  tickets:   ['M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z'],
  tech:      'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
  reports:   ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M16 13H8', 'M16 17H8', 'M10 9H8'],
  bell:      ['M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9', 'M13.73 21a2 2 0 0 1-3.46 0'],
  search:    ['M21 21l-4.35-4.35', 'M11 19A8 8 0 1 0 11 3a8 8 0 0 0 0 16z'],
  menu:      ['M3 12h18', 'M3 6h18', 'M3 18h18'],
  plus:      ['M12 5v14', 'M5 12h14'],
  eye:       ['M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z', 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
  edit:      ['M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7', 'M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z'],
  close:     ['M18 6L6 18', 'M6 6l12 12'],
  download:  ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'],
  leaf:      ['M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 8.8C19 16 15 20 11 20z', 'M19 2c-2.26 4.33-5.27 7.14-8 8'],
  chevron:   'M6 9l6 6 6-9',
  shield:    'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
};

/* ══════════════════════════════════════════
   SLA TIMER
══════════════════════════════════════════ */
function SlaTimer({ ticket }) {
  const [display, setDisplay] = useState('');
  const [breached, setBreached] = useState(false);

  useEffect(() => {
    if (ticket.priority !== 'Emergency') { setDisplay('—'); return; }
    const tick = () => {
      const start = new Date(ticket.assignmentDate || ticket.date);
      if (isNaN(start)) { setBreached(true); setDisplay('Breached'); return; }
      const diff = start.getTime() + 86400000 - Date.now();
      if (diff <= 0) { setBreached(true); setDisplay('BREACHED'); return; }
      const h = Math.floor(diff / 3600000).toString().padStart(2, '0');
      const m = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
      const s = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
      setBreached(false); setDisplay(`${h}:${m}:${s}`);
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, [ticket]);

  return <span className={`sla-tag ${breached ? 'breached' : 'ok'}`}>{display}</span>;
}

/* ══════════════════════════════════════════
   INITIAL DATA
══════════════════════════════════════════ */
const INITIAL_TICKETS = [
  { id: 'TKT-1001', date: 'Jun 1, 2025',  name: 'ICICI Bank',             type: 'Water Dispenser Maintenance', contact: 'ravi@icicibank.com',  priority: 'High',      status: 'new',         assignedTo: '',          location: 'Mumbai, MH',        notes: 'Water purifier leaking at HO lobby.', timeline: [{ id: 1, action: 'Ticket Created', user: 'Admin', meta: 'Jun 1, 2025 10:00 AM', note: 'Logged from web form.' }] },
  { id: 'TKT-1002', date: 'Jun 2, 2025',  name: 'Private Landowner',      type: 'Forestry & Landscaping',      contact: 'anita@gmail.com',     priority: 'Low',       status: 'new',         assignedTo: '',          location: 'Pune, MH',          notes: 'Annual landscape audit.', timeline: [{ id: 1, action: 'Ticket Created', user: 'Admin', meta: 'Jun 2, 2025', note: '' }] },
  { id: 'TKT-1003', date: 'Jun 2, 2025',  name: 'Green Earth Foundation', type: 'Community RO Plant',          contact: 'info@gef.org',        priority: 'Emergency', status: 'assigned',    assignedTo: 'tech_1',    location: 'Bengaluru, KA',     notes: 'RO membrane failure, no water supply.', assignmentDate: new Date(Date.now() - 2*3600000).toISOString(), timeline: [{ id: 1, action: 'Ticket Created', user: 'System', meta: 'Jun 2, 2025 09:00 AM', note: '' }, { id: 2, action: 'Assigned to Technician', user: 'Admin', meta: 'Jun 2, 2025 10:30 AM', note: 'Assigned to Ravi Kumar (Apex Water).' }] },
  { id: 'TKT-1004', date: 'Jun 3, 2025',  name: 'Tata Steel',             type: 'Forestry & Landscaping',      contact: 'env@tatasteel.com',   priority: 'Medium',    status: 'in-progress', assignedTo: 'tech_2',    location: 'Jamshedpur, JH',    notes: 'Routine quarterly landscaping.', timeline: [{ id: 1, action: 'Ticket Created', user: 'Admin', meta: 'Jun 3, 2025', note: '' }, { id: 2, action: 'Assigned', user: 'Admin', meta: 'Jun 3, 2025', note: 'Assigned to Amit.' }, { id: 3, action: 'Work Started', user: 'Amit Sharma', meta: 'Jun 4, 2025', note: 'Grid mapping started.' }] },
  { id: 'TKT-1005', date: 'May 30, 2025', name: 'BSNL Colony',            type: 'Solar Street Lights',         contact: 'support@bsnl.com',    priority: 'Emergency', status: 'resolved',    assignedTo: 'tech_1',    location: 'Hyderabad, TG',     notes: 'Street light controller blown.', assignmentDate: 'May 30, 2025', timeline: [{ id: 1, action: 'Ticket Created', user: 'System', meta: 'May 30, 2025', note: '' }, { id: 2, action: 'Assigned', user: 'Admin', meta: 'May 30, 2025', note: '' }, { id: 3, action: 'Resolved', user: 'Ravi Kumar', meta: 'May 31, 2025', note: 'Controller replaced.' }] },
];

const INITIAL_TECHNICIANS = [
  { id: 'tech_1', name: 'Ravi Kumar',   company: 'Apex Water Tech',       specialization: 'Community RO Plant',       mobile: '+91 98765 43210', email: 'ravi@apexwater.in',   city: 'Bengaluru', state: 'KA', coverage: 'Bengaluru Urban', status: 'Active' },
  { id: 'tech_2', name: 'Amit Sharma',  company: 'EcoLandscaping Ltd',    specialization: 'Forestry & Landscaping',   mobile: '+91 98765 01234', email: 'amit@ecolands.in',    city: 'Pune',      state: 'MH', coverage: 'Pune & PCMC',    status: 'Active' },
  { id: 'tech_3', name: 'Ramesh Patel', company: 'Solar Street Corp',     specialization: 'Solar Street Lights',      mobile: '+91 91234 56789', email: 'ramesh@solarcorp.in', city: 'Hyderabad', state: 'TG', coverage: 'Hyd Metro',       status: 'Active' },
  { id: 'tech_4', name: 'Sanjay Dutt',  company: 'Dispenser Care & Repair', specialization: 'Water Dispenser Maintenance', mobile: '+91 99887 76655', email: 'sanjay@dispcare.com', city: 'Mumbai', state: 'MH', coverage: 'Mumbai MMR',      status: 'Inactive' },
  { id: 'tech_5', name: 'Anjali Rao',   company: 'EcoRain Solutions',     specialization: 'Rainwater Harvesting',     mobile: '+91 88776 65544', email: 'anjali@ecorain.in',   city: 'Chennai',   state: 'TN', coverage: 'Chennai Urban',   status: 'Active' },
];

const INITIAL_ACTIVITIES = [
  { id: 1, text: 'New Water Audit from ICICI Bank', time: '2m ago', emoji: '💧', bg: '#eff6ff', color: '#1d4ed8' },
  { id: 2, text: 'New Land ROI from Private Landowner', time: '15m ago', emoji: '🌿', bg: '#f0fdf4', color: '#15803d' },
  { id: 3, text: 'Emergency RO ticket → Ravi Kumar', time: '28m ago', emoji: '🚨', bg: '#fef2f2', color: '#dc2626' },
  { id: 4, text: 'TKT-1004 in progress — Tata Steel', time: '35m ago', emoji: '⚙️', bg: '#fff7ed', color: '#c2410c' },
  { id: 5, text: 'TKT-1005 resolved — BSNL Solar', time: '1h ago', emoji: '✅', bg: '#f0fdf4', color: '#15803d' },
  { id: 6, text: 'Anjali Rao registered as technician', time: '2h ago', emoji: '🔧', bg: '#f5f3ff', color: '#7c3aed' },
];

/* ══════════════════════════════════════════
   BADGE HELPER
══════════════════════════════════════════ */
function StatusBadge({ status }) {
  const cls = `badge badge-${status.replace(' ', '-').replace('_', '-').toLowerCase()}`;
  return <span className={cls}>{status}</span>;
}

function PriorityBadge({ priority }) {
  const cls = `badge badge-${priority.toLowerCase()}`;
  return <span className={cls}>{priority === 'Emergency' ? '⚠ Emergency' : priority}</span>;
}

/* ══════════════════════════════════════════
   SIDEBAR
══════════════════════════════════════════ */
function Sidebar({ open, collapsed, setOpen, activeTab, setActiveTab, onNewTicket }) {
  const nav = [
    { id: 'dashboard', label: 'Dashboard',       icon: ICONS.dashboard },
    { id: 'tickets',   label: 'Service Tickets', icon: ICONS.tickets },
    { id: 'techs',     label: 'Technicians',      icon: ICONS.tech },
    { id: 'reports',   label: 'Reports & SLA',    icon: ICONS.reports },
  ];

  const go = (id) => { setActiveTab(id); setOpen(false); };

  return (
    <aside className={`sidebar${open ? ' sidebar-open' : ''}${collapsed ? ' collapsed' : ''}`}>
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Icon d={ICONS.leaf} size={17} />
        </div>
        <div className="brand-text">
          <span className="brand-name">EPGL</span>
          <span className="brand-sub">Admin Panel</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <span className="nav-section-label">Menu</span>
        {nav.map(n => (
          <button key={n.id} className={`nav-item${activeTab === n.id ? ' active' : ''}`} onClick={() => go(n.id)}>
            <span className="nav-icon"><Icon d={n.icon} size={15} /></span>
            {n.label}
          </button>
        ))}

        <span className="nav-section-label" style={{ marginTop: 8 }}>Actions</span>
        <button className="sidebar-action-btn" onClick={() => { onNewTicket(); setOpen(false); }}>
          <Icon d={ICONS.plus} size={13} />
          Create Ticket
        </button>
      </nav>

      {/* User */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">SA</div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">Super Admin</div>
            <div className="sidebar-user-role">Administrator</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ══════════════════════════════════════════
   TOPBAR
══════════════════════════════════════════ */
function Topbar({ onMenuClick, search, setSearch, unread, onBell }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="topbar-menu-btn" onClick={onMenuClick}>
          <Icon d={ICONS.menu} size={18} />
        </button>
        <span className="topbar-page-title">EPGL Admin</span>
      </div>

      <div className="topbar-search">
        <span className="topbar-search-icon"><Icon d={ICONS.search} size={13} /></span>
        <input placeholder="Search tickets, technicians..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="topbar-right">
        <button className="icon-btn" onClick={onBell} title="Notifications">
          <Icon d={ICONS.bell} size={17} />
          {unread > 0 && <span className="badge" style={{ position: 'absolute', top: 4, right: 4, width: 14, height: 14, background: '#16a34a', color: '#fff', fontSize: '0.55rem', fontWeight: 700, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{unread}</span>}
        </button>
        <div className="topbar-user">
          <div className="topbar-avatar">SA</div>
          <div>
            <div className="topbar-user-name">Super Admin</div>
            <div className="topbar-user-role">Administrator</div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ══════════════════════════════════════════
   METRICS STRIP
══════════════════════════════════════════ */
function MetricsStrip({ tickets, techs }) {
  const counts = {
    total:    tickets.length,
    pending:  tickets.filter(t => t.status === 'new').length,
    active:   tickets.filter(t => ['assigned','accepted','in-progress'].includes(t.status)).length,
    resolved: tickets.filter(t => ['resolved','closed'].includes(t.status)).length,
    emergency:tickets.filter(t => t.priority === 'Emergency' && !['resolved','closed'].includes(t.status)).length,
    techs:    techs.filter(t => t.status === 'Active').length,
  };

  const cards = [
    { label: 'Total Tickets',   value: counts.total,     icon: '📋', accent: '#6366f1', bg: '#eef2ff' },
    { label: 'Pending',         value: counts.pending,   icon: '🕐',  accent: '#d97706', bg: '#fffbeb' },
    { label: 'In Progress',     value: counts.active,    icon: '⚙️',  accent: '#2563eb', bg: '#eff6ff' },
    { label: 'Resolved',        value: counts.resolved,  icon: '✓',   accent: '#16a34a', bg: '#f0fdf4' },
    { label: 'Emergencies',     value: counts.emergency, icon: '🚨',  accent: '#dc2626', bg: '#fef2f2' },
    { label: 'Active Techs',    value: counts.techs,     icon: '🔧',  accent: '#7c3aed', bg: '#faf5ff' },
  ];

  return (
    <div className="metrics-strip">
      {cards.map((c, i) => (
        <div className="metric-card" key={i} style={{ '--accent': c.accent }}>
          <div className="metric-top">
            <span className="metric-label">{c.label}</span>
            <div className="metric-icon" style={{ background: c.bg, color: c.accent }}>{c.icon}</div>
          </div>
          <div className="metric-value" style={{ color: c.accent }}>{c.value}</div>
          <div className="metric-sub">Current</div>
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════
   ANALYTICS ROW
══════════════════════════════════════════ */
function AnalyticsRow({ tickets }) {
  const [hov, setHov] = useState(null);
  const open = tickets.filter(t => t.status === 'new').length;
  const active = tickets.filter(t => ['assigned','accepted','in-progress'].includes(t.status)).length;
  const done = tickets.filter(t => ['resolved','closed'].includes(t.status)).length;
  const total = open + active + done || 1;
  const C = 251.32;

  // category counts
  const cats = {};
  tickets.forEach(t => { cats[t.type] = (cats[t.type] || 0) + 1; });
  const topCats = Object.entries(cats).sort((a,b) => b[1]-a[1]).slice(0,4);
  const maxCat = topCats[0]?.[1] || 1;

  return (
    <div className="analytics-grid">
      {/* Donut */}
      <div className="card">
        <div className="card-header">
          <div><div className="card-title">Ticket Status</div></div>
        </div>
        <div className="donut-wrap">
          <div className="donut-box">
            <svg viewBox="0 0 100 100" className="donut-svg">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#f3f4f6" strokeWidth="9" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#d97706" strokeWidth={hov === 0 ? 12 : 9}
                strokeDasharray={`${(open/total)*C} ${C}`} strokeDashoffset="0" style={{ cursor: 'pointer', transition: 'stroke-width 0.15s' }}
                onMouseEnter={() => setHov(0)} onMouseLeave={() => setHov(null)} />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#2563eb" strokeWidth={hov === 1 ? 12 : 9}
                strokeDasharray={`${(active/total)*C} ${C}`} strokeDashoffset={-(open/total)*C} style={{ cursor: 'pointer', transition: 'stroke-width 0.15s' }}
                onMouseEnter={() => setHov(1)} onMouseLeave={() => setHov(null)} />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#16a34a" strokeWidth={hov === 2 ? 12 : 9}
                strokeDasharray={`${(done/total)*C} ${C}`} strokeDashoffset={-((open+active)/total)*C} style={{ cursor: 'pointer', transition: 'stroke-width 0.15s' }}
                onMouseEnter={() => setHov(2)} onMouseLeave={() => setHov(null)} />
              <g transform="rotate(90 50 50)">
                <text x="50" y="48" textAnchor="middle" className="donut-center-num">{total}</text>
                <text x="50" y="63" textAnchor="middle" className="donut-center-lbl">Total</text>
              </g>
            </svg>
          </div>
          <div className="donut-legend">
            {[{ label: 'Pending',     val: open,   color: '#d97706', idx: 0 },
              { label: 'In Progress', val: active, color: '#2563eb', idx: 1 },
              { label: 'Resolved',    val: done,   color: '#16a34a', idx: 2 }].map(r => (
              <div key={r.idx} className={`legend-row${hov === r.idx ? ' active' : ''}`}
                onMouseEnter={() => setHov(r.idx)} onMouseLeave={() => setHov(null)}>
                <span className="legend-left">
                  <span className="legend-dot" style={{ background: r.color }} />
                  {r.label}
                </span>
                <span className="legend-right">
                  {r.val}
                  <span className="legend-pct">({Math.round((r.val/total)*100)}%)</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SLA */}
      <div className="card">
        <div className="card-header">
          <div><div className="card-title">SLA Compliance</div></div>
        </div>
        <div className="sla-wrap">
          <div className="sla-gauge-box">
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
              <circle cx="50" cy="50" r="40" fill="none" stroke="#f3f4f6" strokeWidth="10" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#16a34a" strokeWidth="10"
                strokeDasharray="231.2 251.32" strokeLinecap="round" />
              <g transform="rotate(90 50 50)">
                <text x="50" y="56" textAnchor="middle" className="sla-num">92%</text>
              </g>
            </svg>
          </div>
          <div className="sla-label">Within SLA Target</div>
          <div className="sla-target">Target ≥ 90% · Emergency: 24h</div>
        </div>
      </div>

      {/* Top categories */}
      <div className="card">
        <div className="card-header">
          <div><div className="card-title">Top Categories</div></div>
        </div>
        <div className="progress-list">
          {topCats.map(([name, count], i) => {
            const colors = ['#16a34a','#2563eb','#d97706','#7c3aed'];
            return (
              <div className="progress-row" key={i}>
                <div className="progress-label-row">
                  <span className="progress-name truncate">{name}</span>
                  <span className="progress-count">{count}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${(count/maxCat)*100}%`, background: colors[i] }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   TICKETS TABLE COMPONENT
══════════════════════════════════════════ */
function TicketsTable({ rows, techs, onView }) {
  const techName = id => techs.find(t => t.id === id)?.name || '—';
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th><th>Date</th><th>Client</th><th>Category</th>
            <th>Priority</th><th>Status</th><th>Technician</th><th>Location</th><th></th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={9} style={{ textAlign: 'center', padding: 28, color: 'var(--text-400)' }}>No records found.</td></tr>
          ) : rows.map(t => (
            <tr key={t.id} className={t.priority === 'Emergency' && !['resolved','closed'].includes(t.status) ? 'emergency-row' : ''}>
              <td><span className="cell-id">{t.id}</span></td>
              <td><span className="cell-muted">{t.date}</span></td>
              <td><span className="cell-name">{t.name}</span></td>
              <td><span className="cell-muted" style={{ maxWidth: 160, display: 'block', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{t.type}</span></td>
              <td><PriorityBadge priority={t.priority} /></td>
              <td><StatusBadge status={t.status} /></td>
              <td><span className="cell-muted">{techName(t.assignedTo)}</span></td>
              <td><span className="cell-muted">{t.location}</span></td>
              <td>
                <button className="action-btn" onClick={() => onView(t)} title="View / Assign">
                  <Icon d={ICONS.eye} size={13} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ══════════════════════════════════════════
   MODAL WRAPPER
══════════════════════════════════════════ */
function Modal({ open, onClose, title, children, footer, wide }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`modal${wide ? ' modal-lg' : ''}`}>
        <div className="modal-head">
          <span className="modal-title-text">{title}</span>
          <button className="modal-close" onClick={onClose}><Icon d={ICONS.close} size={15} /></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   MAIN DASHBOARD
══════════════════════════════════════════ */
export default function Dashboard() {
  /* ── Nav state ── */
  const [activeTab, setActiveTab]   = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed]   = useState(false);

  /* ── Data ── */
  const [tickets, setTickets]         = useState(INITIAL_TICKETS);
  const [techs, setTechs]             = useState(INITIAL_TECHNICIANS);
  const [activities]                  = useState(INITIAL_ACTIVITIES);
  const [ticker, setTicker]           = useState({ branches: '9,153', trees: '5,001,311', plants: '5,000', communities: '600' });
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Ticket — ICICI Bank', message: 'Water dispenser issue logged.', time: '5m ago', read: false },
    { id: 2, title: 'Ravi Kumar accepted TKT-1003', message: 'Emergency RO ticket accepted.', time: '12m ago', read: false },
    { id: 3, title: 'TKT-1005 resolved', message: 'BSNL Solar street light fixed.', time: '1h ago', read: true },
  ]);

  /* ── Search / filter ── */
  const [search, setSearch]     = useState('');
  const [fStatus, setFStatus]   = useState('');
  const [fPriority, setFPriority] = useState('');
  const [fTech, setFTech]       = useState('');

  /* ── Modals ── */
  const [viewTicket, setViewTicket]       = useState(null);
  const [addTechOpen, setAddTechOpen]     = useState(false);
  const [editTech, setEditTech]           = useState(null);
  const [newTicketOpen, setNewTicketOpen] = useState(false);
  const [editTickerOpen, setEditTickerOpen] = useState(false);
  const [notifsOpen, setNotifsOpen]       = useState(false);
  const [dispatched, setDispatched]       = useState(null);

  /* ── Assignment form ── */
  const [asgn, setAsgn] = useState({ assignedTo: '', visitDate: '', notes: '', priority: 'Medium', status: 'new' });

  /* ── Tech form ── */
  const [tf, setTf] = useState({ name: '', company: '', specialization: 'Community RO Plant', mobile: '', email: '', city: '', state: '', coverage: '', status: 'Active' });

  /* ── Ticket form ── */
  const [nf, setNf] = useState({ name: '', type: 'Community RO Plant', contact: '', location: '', priority: 'Medium', notes: '' });

  /* ── Ticker temp ── */
  const [tempTicker, setTempTicker] = useState(ticker);

  /* ── Toast ── */
  const [toast, setToast] = useState('');
  const notify = useCallback(msg => { setToast(msg); }, []);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 3000); return () => clearTimeout(t); } }, [toast]);

  /* ── Sync assignment form when ticket opens ── */
  useEffect(() => {
    if (viewTicket) setAsgn({ assignedTo: viewTicket.assignedTo || '', visitDate: viewTicket.visitDate || '', notes: viewTicket.notes || '', priority: viewTicket.priority, status: viewTicket.status });
  }, [viewTicket]);

  /* ── Toggle sidebar ── */
  const handleMenu = () => {
    if (window.innerWidth <= 768) setSidebarOpen(v => !v);
    else setCollapsed(v => !v);
  };

  /* ── Filter logic ── */
  const filtered = tickets
    .filter(t => !fStatus   || t.status === fStatus)
    .filter(t => !fPriority || t.priority === fPriority)
    .filter(t => !fTech     || t.assignedTo === fTech)
    .filter(t => {
      const q = search.toLowerCase();
      return !q || t.id.toLowerCase().includes(q) || t.name.toLowerCase().includes(q) || t.type.toLowerCase().includes(q) || t.location.toLowerCase().includes(q);
    });

  const sorted = [...filtered].sort((a, b) => {
    const P = { Emergency: 4, High: 3, Medium: 2, Low: 1 };
    return (P[b.priority] || 0) - (P[a.priority] || 0);
  });

  /* ── Save assignment ── */
  const handleSaveAssign = e => {
    e.preventDefault();
    if (!viewTicket) return;
    const now = new Date().toLocaleString();
    const tech = techs.find(t => t.id === asgn.assignedTo);
    const newTimeline = [...viewTicket.timeline];
    const nextStatus = asgn.assignedTo && viewTicket.status === 'new' ? 'assigned' : asgn.status;

    if (asgn.assignedTo && asgn.assignedTo !== viewTicket.assignedTo) {
      newTimeline.push({ id: newTimeline.length + 1, action: 'Assigned to Technician', user: 'Admin', meta: now, note: `Assigned to ${tech?.name || asgn.assignedTo}. Visit: ${asgn.visitDate || 'TBD'}` });
      if (tech) setDispatched({ ticketId: viewTicket.id, techName: tech.name, email: tech.email, org: viewTicket.name, location: viewTicket.location, category: viewTicket.type, priority: asgn.priority });
    }
    if (asgn.status !== viewTicket.status) {
      newTimeline.push({ id: newTimeline.length + 1, action: 'Status Updated', user: 'Admin', meta: now, note: `Status → ${asgn.status}` });
    }

    setTickets(ts => ts.map(t => t.id === viewTicket.id
      ? { ...t, ...asgn, status: nextStatus, timeline: newTimeline, assignmentDate: t.assignmentDate || (asgn.assignedTo ? now : '') }
      : t));
    setViewTicket(null);
    notify(`Ticket ${viewTicket.id} updated.`);
  };

  /* ── Save technician ── */
  const handleSaveTech = e => {
    e.preventDefault();
    if (editTech) {
      setTechs(ts => ts.map(t => t.id === editTech.id ? { ...t, ...tf } : t));
      notify(`${tf.name} updated.`);
      setEditTech(null);
    } else {
      setTechs(ts => [...ts, { id: `tech_${Date.now()}`, ...tf }]);
      notify(`${tf.name} registered.`);
      setAddTechOpen(false);
    }
  };

  /* ── New ticket ── */
  const handleNewTicket = e => {
    e.preventDefault();
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const id = `TKT-${1000 + Math.floor(Math.random() * 9000)}`;
    setTickets(ts => [{ id, date: today, ...nf, status: 'new', assignedTo: '', assignmentDate: '', visitDate: '', timeline: [{ id: 1, action: 'Ticket Created', user: 'Admin', meta: today, note: 'Logged manually.' }] }, ...ts]);
    notify(`${id} created.`);
    setNewTicketOpen(false);
    setNf({ name: '', type: 'Community RO Plant', contact: '', location: '', priority: 'Medium', notes: '' });
  };

  /* ── Exports ── */
  const exportCSV = () => {
    let csv = 'data:text/csv;charset=utf-8,ID,Date,Client,Type,Status,Priority,Location,Technician\n';
    tickets.forEach(t => {
      const tn = techs.find(tc => tc.id === t.assignedTo)?.name || '';
      csv += `"${t.id}","${t.date}","${t.name}","${t.type}","${t.status}","${t.priority}","${t.location}","${tn}"\n`;
    });
    const a = document.createElement('a'); a.href = encodeURI(csv); a.download = 'EPGL_Tickets.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    notify('CSV downloaded.');
  };

  const unread = notifications.filter(n => !n.read).length;

  /* ══════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════ */
  return (
    <div className="dashboard-container">
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <Sidebar open={sidebarOpen} collapsed={collapsed} setOpen={setSidebarOpen}
        activeTab={activeTab} setActiveTab={setActiveTab} onNewTicket={() => setNewTicketOpen(true)} />

      <div className="main-content">
        <Topbar onMenuClick={handleMenu} search={search} setSearch={setSearch}
          unread={unread} onBell={() => setNotifsOpen(true)} />

        <div className="page-content">

          {/* ─── DASHBOARD ─── */}
          {activeTab === 'dashboard' && (<>
            <div className="page-header">
              <div className="page-header-left">
                <h1 className="page-title">Dashboard</h1>
                <p className="page-subtitle">EPGL operations overview — {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-secondary" onClick={exportCSV}>
                  <Icon d={ICONS.download} size={13} /> Export CSV
                </button>
                <button className="btn btn-primary" onClick={() => setNewTicketOpen(true)}>
                  <Icon d={ICONS.plus} size={13} /> New Ticket
                </button>
              </div>
            </div>

            <MetricsStrip tickets={tickets} techs={techs} />

            {/* Impact + Activity */}
            <div className="two-col-grid">
              {/* Impact */}
              <div className="card">
                <div className="card-header">
                  <div>
                    <div className="card-title">Impact Overview</div>
                    <div className="card-subtitle">Live performance metrics</div>
                  </div>
                  <button className="btn btn-secondary btn-sm" onClick={() => { setTempTicker({ ...ticker }); setEditTickerOpen(true); }}>
                    <Icon d={ICONS.edit} size={12} /> Edit
                  </button>
                </div>
                <div className="ticker-grid">
                  {[
                    { icon: '🏢', label: 'Corp. Branches', val: ticker.branches, bg: '#eff6ff', color: '#1d4ed8' },
                    { icon: '🌲', label: 'Trees Managed',  val: ticker.trees,    bg: '#f0fdf4', color: '#15803d' },
                    { icon: '💧', label: 'RO Plants',       val: ticker.plants,   bg: '#f0f9ff', color: '#0369a1' },
                    { icon: '👥', label: 'Communities',     val: ticker.communities, bg: '#faf5ff', color: '#7c3aed' },
                  ].map((item, i) => (
                    <div className="ticker-item" key={i}>
                      <div className="ticker-icon" style={{ background: item.bg, color: item.color }}>{item.icon}</div>
                      <div className="ticker-label">{item.label}</div>
                      <div className="ticker-value">{item.val}+</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity */}
              <div className="card">
                <div className="card-header">
                  <div><div className="card-title">Recent Activity</div></div>
                </div>
                <div className="activity-list">
                  {activities.slice(0, 6).map(a => (
                    <div className="activity-row" key={a.id}>
                      <div className="activity-dot" style={{ background: a.bg, color: a.color }}>{a.emoji}</div>
                      <span className="activity-text">{a.text}</span>
                      <span className="activity-time">{a.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <AnalyticsRow tickets={tickets} />

            {/* Bottom: table + sidebar */}
            <div className="bottom-grid">
              {/* Recent tickets */}
              <div className="card">
                <div className="card-header">
                  <div><div className="card-title">Recent Tickets</div></div>
                  <button className="btn btn-secondary btn-sm" onClick={() => setActiveTab('tickets')}>View All</button>
                </div>
                <TicketsTable rows={sorted.slice(0, 6)} techs={techs} onView={setViewTicket} />
              </div>

              {/* Right sidebar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {/* Quick actions */}
                <div className="card card-pad">
                  <div className="card-title" style={{ marginBottom: 12 }}>Quick Actions</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <button className="quick-action-btn" onClick={() => setNewTicketOpen(true)}>
                      <div className="quick-action-icon" style={{ background: '#f0fdf4', color: '#15803d' }}>🎫</div>
                      Create New Ticket
                    </button>
                    <button className="quick-action-btn" onClick={() => { setEditTech(null); setTf({ name:'',company:'',specialization:'Community RO Plant',mobile:'',email:'',city:'',state:'',coverage:'',status:'Active' }); setAddTechOpen(true); }}>
                      <div className="quick-action-icon" style={{ background: '#f5f3ff', color: '#7c3aed' }}>🔧</div>
                      Add Technician
                    </button>
                    <button className="quick-action-btn" onClick={exportCSV}>
                      <div className="quick-action-icon" style={{ background: '#eff6ff', color: '#1d4ed8' }}>📥</div>
                      Export Data (CSV)
                    </button>
                  </div>
                </div>

                {/* Emergency */}
                <div className="card">
                  <div className="card-header">
                    <div><div className="card-title">🚨 Emergency SLA</div></div>
                  </div>
                  {tickets.filter(t => t.priority === 'Emergency' && !['resolved','closed'].includes(t.status)).length === 0
                    ? <div style={{ padding: '16px 20px', fontSize: '0.78rem', color: 'var(--text-400)', textAlign: 'center' }}>No active emergencies ✓</div>
                    : tickets.filter(t => t.priority === 'Emergency' && !['resolved','closed'].includes(t.status)).map(t => (
                      <div className="emergency-ticket-item" key={t.id} onClick={() => setViewTicket(t)}>
                        <div>
                          <div className="emergency-id">{t.id}</div>
                          <div className="emergency-client">{t.name} — {t.location}</div>
                        </div>
                        <SlaTimer ticket={t} />
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
          </>)}

          {/* ─── TICKETS ─── */}
          {activeTab === 'tickets' && (<>
            <div className="page-header">
              <div className="page-header-left">
                <h1 className="page-title">Service Tickets</h1>
                <p className="page-subtitle">Manage and assign all service requests</p>
              </div>
              <button className="btn btn-primary" onClick={() => setNewTicketOpen(true)}>
                <Icon d={ICONS.plus} size={13} /> New Ticket
              </button>
            </div>

            <div className="card">
              <div className="filters-bar">
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-input" style={{ width: 130 }} value={fStatus} onChange={e => setFStatus(e.target.value)}>
                    <option value="">All</option>
                    {['new','assigned','accepted','in-progress','on-hold','resolved','closed','cancelled'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="form-input" style={{ width: 120 }} value={fPriority} onChange={e => setFPriority(e.target.value)}>
                    <option value="">All</option>
                    {['Low','Medium','High','Emergency'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Technician</label>
                  <select className="form-input" style={{ width: 160 }} value={fTech} onChange={e => setFTech(e.target.value)}>
                    <option value="">All</option>
                    {techs.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
                <button className="btn btn-secondary btn-sm" style={{ marginTop: 16 }}
                  onClick={() => { setFStatus(''); setFPriority(''); setFTech(''); notify('Filters cleared'); }}>
                  Reset
                </button>
                <div style={{ marginLeft: 'auto', marginTop: 16, display: 'flex', gap: 8 }}>
                  <button className="btn btn-secondary btn-sm" onClick={exportCSV}><Icon d={ICONS.download} size={12} /> CSV</button>
                </div>
              </div>
              <TicketsTable rows={sorted} techs={techs} onView={setViewTicket} />
            </div>
          </>)}

          {/* ─── TECHNICIANS ─── */}
          {activeTab === 'techs' && (<>
            <div className="page-header">
              <div className="page-header-left">
                <h1 className="page-title">Technicians</h1>
                <p className="page-subtitle">Manage your field service workforce</p>
              </div>
              <button className="btn btn-primary" onClick={() => { setEditTech(null); setTf({ name:'',company:'',specialization:'Community RO Plant',mobile:'',email:'',city:'',state:'',coverage:'',status:'Active' }); setAddTechOpen(true); }}>
                <Icon d={ICONS.plus} size={13} /> Add Technician
              </button>
            </div>

            <div className="tech-grid">
              {techs.filter(t => {
                const q = search.toLowerCase();
                return !q || t.name.toLowerCase().includes(q) || t.company.toLowerCase().includes(q) || t.specialization.toLowerCase().includes(q);
              }).map((t, i) => {
                const accentColors = ['#16a34a','#2563eb','#d97706','#7c3aed','#0369a1'];
                const active = tickets.filter(tk => tk.assignedTo === t.id && !['resolved','closed'].includes(tk.status)).length;
                return (
                  <div className="tech-card" key={t.id} style={{ '--tc-accent': accentColors[i % 5] }}>
                    <div className="tech-header">
                      <div>
                        <div className="tech-name">{t.name}</div>
                        <div className="tech-company">{t.company}</div>
                      </div>
                      <StatusBadge status={t.status === 'Active' ? 'active' : 'inactive'} />
                    </div>
                    <div className="tech-meta">
                      <div className="tech-meta-row"><strong>Specialization:</strong> {t.specialization}</div>
                      <div className="tech-meta-row"><strong>Mobile:</strong> {t.mobile}</div>
                      <div className="tech-meta-row"><strong>Location:</strong> {t.city}, {t.state}</div>
                      <div className="tech-meta-row"><strong>Active Tasks:</strong> <span style={{ color: active > 0 ? '#dc2626' : '#15803d', fontWeight: 700 }}>{active}</span></div>
                    </div>
                    <div className="tech-footer">
                      <button className="btn btn-secondary btn-sm" onClick={() => { setEditTech(t); setTf({ ...t }); }}>
                        <Icon d={ICONS.edit} size={11} /> Edit
                      </button>
                      <button
                        className={`btn btn-sm ${t.status === 'Active' ? 'btn-danger' : 'btn-secondary'}`}
                        onClick={() => { setTechs(ts => ts.map(tc => tc.id === t.id ? { ...tc, status: tc.status === 'Active' ? 'Inactive' : 'Active' } : tc)); notify(`${t.name} ${t.status === 'Active' ? 'deactivated' : 'activated'}.`); }}>
                        {t.status === 'Active' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button className="btn btn-secondary btn-sm" style={{ marginLeft: 'auto' }} onClick={() => { setActiveTab('tickets'); setFTech(t.id); }}>
                        View Tasks
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>)}

          {/* ─── REPORTS ─── */}
          {activeTab === 'reports' && (<>
            <div className="page-header">
              <div className="page-header-left">
                <h1 className="page-title">Reports & SLA</h1>
                <p className="page-subtitle">Operational compliance and analytics</p>
              </div>
              <button className="btn btn-primary" onClick={exportCSV}>
                <Icon d={ICONS.download} size={13} /> Export CSV
              </button>
            </div>

            {/* Summary cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
              {[
                { title: 'Total Open',    val: tickets.filter(t => !['resolved','closed','cancelled'].includes(t.status)).length, icon: '📋', color: '#2563eb', bg: '#eff6ff' },
                { title: 'Resolved',      val: tickets.filter(t => ['resolved','closed'].includes(t.status)).length, icon: '✅', color: '#15803d', bg: '#f0fdf4' },
                { title: 'Emergency Open',val: tickets.filter(t => t.priority === 'Emergency' && !['resolved','closed'].includes(t.status)).length, icon: '🚨', color: '#dc2626', bg: '#fef2f2' },
              ].map((c, i) => (
                <div className="card card-pad" key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>{c.icon}</div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: c.color }}>{c.val}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-500)', fontWeight: 600, marginTop: 4 }}>{c.title}</div>
                </div>
              ))}
            </div>

            <AnalyticsRow tickets={tickets} />

            {/* Full ticket listing */}
            <div className="card">
              <div className="card-header">
                <div><div className="card-title">All Tickets</div></div>
              </div>
              <TicketsTable rows={sorted} techs={techs} onView={setViewTicket} />
            </div>

            {/* Technician summary */}
            <div className="card">
              <div className="card-header">
                <div><div className="card-title">Technician Summary</div></div>
              </div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Technician</th><th>Specialization</th><th>Open Tasks</th><th>Resolved</th><th>Status</th></tr></thead>
                  <tbody>
                    {techs.map(t => {
                      const open_ = tickets.filter(tk => tk.assignedTo === t.id && !['resolved','closed'].includes(tk.status)).length;
                      const res_  = tickets.filter(tk => tk.assignedTo === t.id && ['resolved','closed'].includes(tk.status)).length;
                      return (
                        <tr key={t.id}>
                          <td><span className="cell-name">{t.name}</span></td>
                          <td><span className="cell-muted">{t.specialization}</span></td>
                          <td><span style={{ fontWeight: 700, color: open_ > 0 ? '#dc2626' : '#15803d' }}>{open_}</span></td>
                          <td><span style={{ fontWeight: 700, color: '#15803d' }}>{res_}</span></td>
                          <td><StatusBadge status={t.status === 'Active' ? 'active' : 'inactive'} /></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>)}

        </div>

        {/* Footer */}
        <footer className="page-footer">
          <span>© 2025 EPGL. All rights reserved.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            Empowering a Sustainable Future <Icon d={ICONS.leaf} size={13} />
          </span>
        </footer>
      </div>

      {/* ═══════════════ MODALS ═══════════════ */}

      {/* Ticket View & Assign */}
      <Modal open={!!viewTicket} onClose={() => setViewTicket(null)} title={`Ticket ${viewTicket?.id}`} wide
        footer={<>
          <button className="btn btn-secondary" onClick={() => setViewTicket(null)}>Close</button>
          <button className="btn btn-primary" form="assign-form" type="submit">Save & Notify</button>
        </>}>
        {viewTicket && (<>
          <div className="info-grid">
            <div className="info-item"><span className="info-label">Client</span><span className="info-value">{viewTicket.name}</span></div>
            <div className="info-item"><span className="info-label">Category</span><span className="info-value">{viewTicket.type}</span></div>
            <div className="info-item"><span className="info-label">Location</span><span className="info-value">{viewTicket.location}</span></div>
            <div className="info-item"><span className="info-label">Contact</span><span className="info-value">{viewTicket.contact}</span></div>
            <div className="info-item"><span className="info-label">Status</span><span className="info-value"><StatusBadge status={viewTicket.status} /></span></div>
            <div className="info-item"><span className="info-label">SLA</span><span className="info-value"><SlaTimer ticket={viewTicket} /></span></div>
          </div>
          {viewTicket.notes && (
            <div style={{ padding: '10px 14px', background: '#fffbeb', border: '1px solid #fef08a', borderRadius: 8, fontSize: '0.8rem', color: '#713f12' }}>
              <strong>Issue:</strong> {viewTicket.notes}
            </div>
          )}

          <form id="assign-form" onSubmit={handleSaveAssign}>
            <div className="form-section-title" style={{ marginBottom: 12 }}>Assign to Technician</div>
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Assign To</label>
                <select className="form-input" value={asgn.assignedTo} onChange={e => setAsgn(v => ({ ...v, assignedTo: e.target.value }))}>
                  <option value="">— Unassigned —</option>
                  {techs.filter(t => t.status === 'Active').map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select className="form-input" value={asgn.priority} onChange={e => setAsgn(v => ({ ...v, priority: e.target.value }))}>
                  {['Low','Medium','High','Emergency'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Visit Date</label>
                <input type="date" className="form-input" value={asgn.visitDate} onChange={e => setAsgn(v => ({ ...v, visitDate: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Force Status</label>
                <select className="form-input" value={asgn.status} onChange={e => setAsgn(v => ({ ...v, status: e.target.value }))}>
                  {['new','assigned','in-progress','on-hold','resolved','closed','cancelled'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group" style={{ marginTop: 10 }}>
              <label className="form-label">Admin Notes</label>
              <textarea className="form-input" rows={2} value={asgn.notes} onChange={e => setAsgn(v => ({ ...v, notes: e.target.value }))} placeholder="Internal notes..." />
            </div>
          </form>

          {viewTicket.timeline?.length > 0 && (
            <div>
              <div className="form-section-title" style={{ marginBottom: 12 }}>Audit Timeline</div>
              <div className="timeline">
                {viewTicket.timeline.map(e => (
                  <div className="timeline-item" key={e.id}>
                    <div className="timeline-dot" />
                    <div className="timeline-content">
                      <div className="timeline-action">{e.action}</div>
                      <div className="timeline-meta">{e.user} · {e.meta}</div>
                      {e.note && <div className="timeline-note">{e.note}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>)}
      </Modal>

      {/* Add/Edit Technician */}
      <Modal open={addTechOpen || !!editTech} onClose={() => { setAddTechOpen(false); setEditTech(null); }}
        title={editTech ? 'Edit Technician' : 'Add Technician'}
        footer={<>
          <button className="btn btn-secondary" onClick={() => { setAddTechOpen(false); setEditTech(null); }}>Cancel</button>
          <button className="btn btn-primary" form="tech-form" type="submit">Save</button>
        </>}>
        <form id="tech-form" onSubmit={handleSaveTech}>
          <div className="form-grid-2">
            <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" required value={tf.name} onChange={e => setTf(v => ({ ...v, name: e.target.value }))} placeholder="Full name" /></div>
            <div className="form-group"><label className="form-label">Company</label><input className="form-input" required value={tf.company} onChange={e => setTf(v => ({ ...v, company: e.target.value }))} placeholder="Company name" /></div>
          </div>
          <div className="form-group" style={{ marginTop: 10 }}>
            <label className="form-label">Specialization</label>
            <select className="form-input" value={tf.specialization} onChange={e => setTf(v => ({ ...v, specialization: e.target.value }))}>
              {['Community RO Plant','Water Dispenser Maintenance','Solar Street Lights','Rainwater Harvesting','Forestry & Landscaping'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-grid-2" style={{ marginTop: 10 }}>
            <div className="form-group"><label className="form-label">Mobile</label><input className="form-input" required value={tf.mobile} onChange={e => setTf(v => ({ ...v, mobile: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">Email</label><input type="email" className="form-input" required value={tf.email} onChange={e => setTf(v => ({ ...v, email: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">City</label><input className="form-input" required value={tf.city} onChange={e => setTf(v => ({ ...v, city: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">State</label><input className="form-input" required value={tf.state} onChange={e => setTf(v => ({ ...v, state: e.target.value }))} /></div>
          </div>
          <div className="form-group" style={{ marginTop: 10 }}>
            <label className="form-label">Coverage Area</label>
            <input className="form-input" required value={tf.coverage} onChange={e => setTf(v => ({ ...v, coverage: e.target.value }))} placeholder="e.g. Bengaluru Urban" />
          </div>
          <div className="form-group" style={{ marginTop: 10 }}>
            <label className="form-label">Status</label>
            <select className="form-input" value={tf.status} onChange={e => setTf(v => ({ ...v, status: e.target.value }))}>
              <option>Active</option><option>Inactive</option>
            </select>
          </div>
        </form>
      </Modal>

      {/* New Ticket */}
      <Modal open={newTicketOpen} onClose={() => setNewTicketOpen(false)} title="Create Service Ticket"
        footer={<>
          <button className="btn btn-secondary" onClick={() => setNewTicketOpen(false)}>Cancel</button>
          <button className="btn btn-primary" form="ticket-form" type="submit">Submit</button>
        </>}>
        <form id="ticket-form" onSubmit={handleNewTicket}>
          <div className="form-group"><label className="form-label">Client / Organization</label><input className="form-input" required value={nf.name} onChange={e => setNf(v => ({ ...v, name: e.target.value }))} placeholder="e.g. ICICI Bank" /></div>
          <div className="form-group" style={{ marginTop: 10 }}>
            <label className="form-label">Service Category</label>
            <select className="form-input" value={nf.type} onChange={e => setNf(v => ({ ...v, type: e.target.value }))}>
              {['Community RO Plant','Water Dispenser Maintenance','Solar Street Lights','Rainwater Harvesting','Forestry & Landscaping'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-grid-2" style={{ marginTop: 10 }}>
            <div className="form-group"><label className="form-label">Contact Email</label><input type="email" className="form-input" required value={nf.contact} onChange={e => setNf(v => ({ ...v, contact: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">Location</label><input className="form-input" required value={nf.location} onChange={e => setNf(v => ({ ...v, location: e.target.value }))} placeholder="City, State" /></div>
          </div>
          <div className="form-group" style={{ marginTop: 10 }}>
            <label className="form-label">Priority</label>
            <select className="form-input" value={nf.priority} onChange={e => setNf(v => ({ ...v, priority: e.target.value }))}>
              {['Low','Medium','High','Emergency'].map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ marginTop: 10 }}>
            <label className="form-label">Problem Description</label>
            <textarea className="form-input" rows={3} required value={nf.notes} onChange={e => setNf(v => ({ ...v, notes: e.target.value }))} placeholder="Describe the issue..." />
          </div>
        </form>
      </Modal>

      {/* Edit Ticker */}
      <Modal open={editTickerOpen} onClose={() => setEditTickerOpen(false)} title="Edit Impact Metrics"
        footer={<>
          <button className="btn btn-secondary" onClick={() => setEditTickerOpen(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={() => { setTicker({ ...tempTicker }); setEditTickerOpen(false); notify('Metrics updated.'); }}>Save</button>
        </>}>
        {[['branches','Corporate Branches'],['trees','Trees Managed'],['plants','RO Plants'],['communities','CSR Communities']].map(([k, label]) => (
          <div className="form-group" key={k}>
            <label className="form-label">{label}</label>
            <input className="form-input" value={tempTicker[k]} onChange={e => setTempTicker(v => ({ ...v, [k]: e.target.value }))} />
          </div>
        ))}
      </Modal>

      {/* Dispatch confirmation */}
      <Modal open={!!dispatched} onClose={() => setDispatched(null)} title="Assignment Sent"
        footer={<button className="btn btn-primary" onClick={() => setDispatched(null)}>Acknowledge</button>}>
        {dispatched && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ padding: 14, background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, fontSize: '0.8rem' }}>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>📧 Notification dispatched to {dispatched.techName}</div>
              <div style={{ color: '#374151', lineHeight: 1.6 }}>
                <div><strong>To:</strong> {dispatched.email}</div>
                <div><strong>Ticket:</strong> {dispatched.ticketId}</div>
                <div><strong>Client:</strong> {dispatched.org}</div>
                <div><strong>Location:</strong> {dispatched.location}</div>
                <div><strong>Priority:</strong> {dispatched.priority}</div>
              </div>
            </div>
            <p style={{ fontSize: '0.73rem', color: 'var(--text-400)' }}>Future: auto-dispatch via SMS & WhatsApp.</p>
          </div>
        )}
      </Modal>

      {/* Notifications */}
      <Modal open={notifsOpen} onClose={() => setNotifsOpen(false)} title="Notifications"
        footer={<>
          <button className="btn btn-secondary" onClick={() => { setNotifications(ns => ns.map(n => ({ ...n, read: true }))); notify('All marked read.'); }}>Mark all read</button>
          <button className="btn btn-primary" onClick={() => setNotifsOpen(false)}>Close</button>
        </>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {notifications.map(n => (
            <div key={n.id} style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid var(--border)', background: n.read ? 'transparent' : '#f0fdf4', position: 'relative' }}>
              {!n.read && <span style={{ position: 'absolute', top: 12, right: 12, width: 7, height: 7, borderRadius: '50%', background: '#16a34a' }} />}
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 3 }}>{n.title}</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-500)', lineHeight: 1.4, paddingRight: 14 }}>{n.message}</div>
              <div style={{ fontSize: '0.66rem', color: 'var(--text-400)', marginTop: 4 }}>{n.time}</div>
            </div>
          ))}
        </div>
      </Modal>

      {/* Toast */}
      {toast && <div className="toast">✓ {toast}</div>}
    </div>
  );
}
