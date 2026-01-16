import React from 'react';
import './Sidebar.css';

const Sidebar = ({ activeTab, onNavigate }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-tachometer-alt' },
    { id: 'requests', label: 'Model Requests', icon: 'fas fa-inbox', badge: 12 },
    { id: 'models', label: 'Models Management', icon: 'fas fa-robot' },
    { id: 'users', label: 'User Access', icon: 'fas fa-users' },
    { id: 'analytics', label: 'Analytics', icon: 'fas fa-chart-bar' },
    { id: 'settings', label: 'Settings', icon: 'fas fa-sliders-h' }
  ];

  return (
    <div className="admin-sidebar">
      {/* Logo */}
      <div className="admin-logo">
        <div className="admin-logo-icon">
          <i className="fas fa-cogs"></i>
        </div>
        <div className="admin-logo-text">Admin Panel</div>
      </div>

      {/* Navigation */}
      <div className="admin-nav">
        {navItems.map(item => (
          <div
            key={item.id}
            className={`admin-nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <i className={item.icon}></i>
            <span>{item.label}</span>
            {item.badge && <span className="badge">{item.badge}</span>}
          </div>
        ))}
      </div>

      {/* User Info */}
      <div className="admin-user">
        <div className="admin-avatar">AD</div>
        <div className="admin-user-info">
          <h4>Admin User</h4>
          <p>Super Administrator</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
