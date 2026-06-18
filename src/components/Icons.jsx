import React from 'react';

// ==========================================
// SVG ICONS
// ==========================================
export const LeafIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 8.8C19 16 15 20 11 20z" />
    <path d="M19 2c-2.26 4.33-5.27 7.14-8 8" />
  </svg>
);

export const DashboardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <rect x="3" y="3" width="7" height="9" />
    <rect x="14" y="3" width="7" height="5" />
    <rect x="14" y="12" width="7" height="9" />
    <rect x="3" y="16" width="7" height="5" />
  </svg>
);

export const RequestsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </svg>
);

export const ContentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

export const ClientsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

export const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export const ChevronIcon = ({ className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} width="14" height="14">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export const ChevronLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

export const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const BellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

export const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

export const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

export const EditIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

export const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="14" height="14" style={{ marginLeft: '4px' }}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export const ArrowUpRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="12" height="12">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

export const ArrowDownRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="12" height="12">
    <line x1="7" y1="7" x2="17" y2="17" />
    <polyline points="17 7 17 17 7 17" />
  </svg>
);

// ==========================================
// SPARKLINE CHARTS
// ==========================================
export const LeadsSparkline = () => (
  <svg viewBox="0 0 100 30" className="sparkline-svg" preserveAspectRatio="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
    <defs>
      <linearGradient id="leads-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#10b981" stopOpacity="0.25"/>
        <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <path d="M 0 24 C 15 25 25 18 40 21 C 55 24 65 14 80 16 C 90 18 95 6 100 4" fill="none" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M 0 24 C 15 25 25 18 40 21 C 55 24 65 14 80 16 C 90 18 95 6 100 4 L 100 30 L 0 30 Z" fill="url(#leads-grad)"/>
  </svg>
);

export const TicketsSparkline = () => (
  <svg viewBox="0 0 100 30" className="sparkline-svg" preserveAspectRatio="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
    <defs>
      <linearGradient id="tickets-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25"/>
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <path d="M 0 12 C 15 6 25 22 40 10 C 55 22 65 16 80 25 C 90 26 95 18 100 21" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M 0 12 C 15 6 25 22 40 10 C 55 22 65 16 80 25 C 90 26 95 18 100 21 L 100 30 L 0 30 Z" fill="url(#tickets-grad)"/>
  </svg>
);

export const ResolvedSparkline = () => (
  <svg viewBox="0 0 100 30" className="sparkline-svg" preserveAspectRatio="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
    <defs>
      <linearGradient id="resolved-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#10b981" stopOpacity="0.25"/>
        <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <path d="M 0 22 C 15 24 25 16 45 20 C 65 24 75 8 90 10 C 95 11 98 4 100 3" fill="none" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M 0 22 C 15 24 25 16 45 20 C 65 24 75 8 90 10 C 95 11 98 4 100 3 L 100 30 L 0 30 Z" fill="url(#resolved-grad)"/>
  </svg>
);

export const ClientsSparkline = () => (
  <svg viewBox="0 0 100 30" className="sparkline-svg" preserveAspectRatio="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
    <defs>
      <linearGradient id="clients-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#10b981" stopOpacity="0.25"/>
        <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <path d="M 0 26 C 20 25 35 27 50 18 C 65 9 80 14 100 5" fill="none" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M 0 26 C 20 25 35 27 50 18 C 65 9 80 14 100 5 L 100 30 L 0 30 Z" fill="url(#clients-grad)"/>
  </svg>
);

export const RequestsSparkline = () => (
  <svg viewBox="0 0 100 30" className="sparkline-svg" preserveAspectRatio="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
    <defs>
      <linearGradient id="requests-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#10b981" stopOpacity="0.25"/>
        <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <path d="M 0 20 C 15 16 30 25 45 15 C 60 5 80 12 100 2" fill="none" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M 0 20 C 15 16 30 25 45 15 C 60 5 80 12 100 2 L 100 30 L 0 30 Z" fill="url(#requests-grad)"/>
  </svg>
);
