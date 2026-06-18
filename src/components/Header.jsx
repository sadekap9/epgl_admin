import React from 'react';
import { MenuIcon, SearchIcon, BellIcon, ChevronIcon } from './Icons';

export default function Header({ setSidebarOpen, searchQuery, setSearchQuery, triggerToast }) {
  return (
    <header className="dashboard-header">
      <div className="header-left">
        <button className="menu-toggle-btn" onClick={() => setSidebarOpen(true)}>
          <MenuIcon />
        </button>
        <h2 className="header-title">Dashboard</h2>
      </div>

      <div className="header-search">
        <SearchIcon />
        <input 
          type="text" 
          placeholder="Search anything..." 
          className="search-input" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="header-right">
        <button className="notification-btn" onClick={() => triggerToast("No new alerts (12 requests pending audit)")}>
          <BellIcon />
          <span className="notification-badge">12</span>
        </button>

        <div className="user-widget" onClick={() => triggerToast("Viewing administrator options...")}>
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" 
            alt="Super Admin Widget Avatar" 
            className="user-widget-avatar" 
          />
          <div className="user-widget-info">
            <span className="user-widget-name">Super Admin</span>
            <span className="user-widget-role">Super Administrator</span>
          </div>
          <ChevronIcon className="user-chevron" />
        </div>
      </div>
    </header>
  );
}
