import React, { useState } from 'react';
import {
  LeafIcon,
  DashboardIcon,
  RequestsIcon,
  ContentIcon,
  ClientsIcon,
  UsersIcon,
  ChevronIcon
} from './Icons';

export default function Sidebar({ sidebarOpen, setSidebarOpen, openNewFormModal, triggerToast }) {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [openSubmenus, setOpenSubmenus] = useState({
    requests: false,
    content: false,
    clients: false,
    users: false
  });

  const toggleSubmenu = (menu) => {
    setOpenSubmenus(prev => ({
      ...prev,
      [menu]: !prev[menu]
    }));
  };

  const handleShortcutClick = (type) => {
    openNewFormModal(type);
    if (sidebarOpen) setSidebarOpen(false); // Close mobile sidebar on shortcut click
  };

  return (
    <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-header">
        <div className="logo-icon">
          <LeafIcon />
        </div>
        <div className="logo-text">
          <span className="logo-title">EPGL</span>
          <span className="logo-subtitle">Admin Panel</span>
        </div>
      </div>

      <div className="sidebar-menu">
        {/* Main Navigation */}
        <div className="menu-section">
          <span className="menu-section-header">Menu</span>
          <div className="menu-item-wrapper">
            <a href="#" className="menu-item active">
              <span className="menu-icon"><DashboardIcon /></span>
              Dashboard
            </a>
          </div>

          {/* Collapsible Submenus */}
          <div className="menu-item-wrapper">
            <button className="menu-item" onClick={() => toggleSubmenu('requests')}>
              <span className="menu-icon"><RequestsIcon /></span>
              Requests
              <ChevronIcon className={`menu-chevron ${openSubmenus.requests ? 'open' : ''}`} />
            </button>
            <div className={`submenu-list ${openSubmenus.requests ? 'open' : ''}`}>
              <a href="#" className="submenu-item" onClick={() => { triggerToast("Viewing Pending Requests"); if (sidebarOpen) setSidebarOpen(false); }}>Pending Audits</a>
              <a href="#" className="submenu-item" onClick={() => { triggerToast("Viewing ROI Reviews"); if (sidebarOpen) setSidebarOpen(false); }}>Land Reviews</a>
              <a href="#" className="submenu-item" onClick={() => { triggerToast("Viewing CSR Intakes"); if (sidebarOpen) setSidebarOpen(false); }}>CSR Intake Lists</a>
            </div>
          </div>

          <div className="menu-item-wrapper">
            <button className="menu-item" onClick={() => toggleSubmenu('content')}>
              <span className="menu-icon"><ContentIcon /></span>
              Content & Branding
              <ChevronIcon className={`menu-chevron ${openSubmenus.content ? 'open' : ''}`} />
            </button>
            <div className={`submenu-list ${openSubmenus.content ? 'open' : ''}`}>
              <a href="#" className="submenu-item" onClick={() => { triggerToast("Managing Page Blocks"); if (sidebarOpen) setSidebarOpen(false); }}>Homepage Blocks</a>
              <a href="#" className="submenu-item" onClick={() => { triggerToast("Managing Branding assets"); if (sidebarOpen) setSidebarOpen(false); }}>Assets & Logos</a>
            </div>
          </div>

          <div className="menu-item-wrapper">
            <button className="menu-item" onClick={() => toggleSubmenu('clients')}>
              <span className="menu-icon"><ClientsIcon /></span>
              Clients & Partners
              <ChevronIcon className={`menu-chevron ${openSubmenus.clients ? 'open' : ''}`} />
            </button>
            <div className={`submenu-list ${openSubmenus.clients ? 'open' : ''}`}>
              <a href="#" className="submenu-item" onClick={() => { triggerToast("Viewing Accounts List"); if (sidebarOpen) setSidebarOpen(false); }}>Corporate Accounts</a>
              <a href="#" className="submenu-item" onClick={() => { triggerToast("Viewing NGO Partners"); if (sidebarOpen) setSidebarOpen(false); }}>NGO Alliances</a>
            </div>
          </div>

          <div className="menu-item-wrapper">
            <button className="menu-item" onClick={() => toggleSubmenu('users')}>
              <span className="menu-icon"><UsersIcon /></span>
              Users
              <ChevronIcon className={`menu-chevron ${openSubmenus.users ? 'open' : ''}`} />
            </button>
            <div className={`submenu-list ${openSubmenus.users ? 'open' : ''}`}>
              <a href="#" className="submenu-item" onClick={() => { triggerToast("Viewing Administrators"); if (sidebarOpen) setSidebarOpen(false); }}>Admins</a>
              <a href="#" className="submenu-item" onClick={() => { triggerToast("Viewing Client Users"); if (sidebarOpen) setSidebarOpen(false); }}>Clients</a>
            </div>
          </div>
        </div>

        {/* Support Shortcuts */}
        <div className="menu-section">
          <span className="menu-section-header">Support Shortcuts</span>
          <button className="shortcut-btn" onClick={() => handleShortcutClick('lead')}>
            <span className="shortcut-icon"><UsersIcon /></span> Add New Lead
          </button>
          <button className="shortcut-btn" onClick={() => handleShortcutClick('ticket')}>
            <span className="shortcut-icon"><RequestsIcon /></span> Add Service Ticket
          </button>
          <button className="shortcut-btn" onClick={() => handleShortcutClick('client')}>
            <span className="shortcut-icon"><ClientsIcon /></span> Add New Client
          </button>
          <button className="shortcut-btn" onClick={() => handleShortcutClick('content')}>
            <span className="shortcut-icon"><ContentIcon /></span> Add New Content
          </button>
        </div>
      </div>

      {/* EPGL Mission card */}
      <div className="sidebar-mission">
        <div className="mission-header">
          <div className="logo-icon" style={{ width: '18px', height: '18px' }}><LeafIcon /></div>
          <span className="mission-title">EPGL Mission</span>
        </div>
        <p className="mission-text">
          To engineer industrial sustainability and nurture ecosystems for a better tomorrow.
        </p>
      </div>

      {/* User profile dropdown info */}
      <div className="sidebar-profile">
        <img 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" 
          alt="Super Admin Avatar" 
          className="sidebar-avatar" 
        />
        <div className="profile-info">
          <span className="profile-name">Super Admin</span>
          <span className="profile-role">superadmin@epgl.in</span>
        </div>
        <button className="profile-toggle" onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}>
          <ChevronIcon className={profileDropdownOpen ? 'open' : ''} />
        </button>
        {profileDropdownOpen && (
          <div className="profile-dropdown">
            <button className="dropdown-item" onClick={() => { triggerToast("Redirecting to Settings"); setProfileDropdownOpen(false); }}>Profile Settings</button>
            <button className="dropdown-item" onClick={() => { triggerToast("Signing Out..."); setProfileDropdownOpen(false); }}>Sign Out</button>
          </div>
        )}
      </div>
    </aside>
  );
}
