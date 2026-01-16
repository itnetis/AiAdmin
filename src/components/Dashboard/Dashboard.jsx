import React from 'react';
import './Dashboard.css';

const StatCard = ({ title, value, change, icon, iconBg, changeType }) => (
  <div className="stat-card">
    <div className="stat-header">
      <div className="stat-title">{title}</div>
      <div className="stat-icon" style={{ background: iconBg }}>
        <i className={icon}></i>
      </div>
    </div>
    <div className="stat-value">{value}</div>
    <div className={`stat-change ${changeType}`}>{change}</div>
  </div>
);

const RecentActivityRow = ({ request, onApprove, onReject, onViewDetails }) => (
  <tr className="request-row">
    <td>
      <div className="request-user">
        <div className="user-avatar">{request.user.avatar}</div>
        <div className="user-info">
          <h4>{request.user.name}</h4>
          <p>{request.user.email}</p>
        </div>
      </div>
    </td>
    <td>
      <div className="request-models">
        {request.models.map((model, idx) => {
          const type = model.includes('GPT-5') || model.includes('Claude 4') ? 'enterprise' : 'pro';
          return (
            <span key={idx} className={`model-tag ${type}`}>
              {model}
            </span>
          );
        })}
      </div>
    </td>
    <td>{request.date}</td>
    <td>
      <span className={`request-status status-${request.status}`}>
        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
      </span>
    </td>
    <td>
      <div className="request-actions">
        <button className="action-btn approve" title="Approve" onClick={() => onApprove(request.id)}>
          <i className="fas fa-check"></i>
        </button>
        <button className="action-btn reject" title="Reject" onClick={() => onReject(request.id)}>
          <i className="fas fa-times"></i>
        </button>
        <button className="action-btn" title="View Details" onClick={() => onViewDetails(request.id)}>
          <i className="fas fa-eye"></i>
        </button>
      </div>
    </td>
  </tr>
);

const Dashboard = ({ recentActivity, onApproveRequest, onRejectRequest, onViewRequestDetails }) => {
  const stats = [
    {
      title: 'Pending Requests',
      value: '12',
      change: '+2 from yesterday',
      icon: 'fas fa-clock',
      iconBg: '#fef3c7',
      iconColor: '#d97706',
      changeType: 'positive'
    },
    {
      title: 'Active Models',
      value: '8',
      change: '+1 this week',
      icon: 'fas fa-robot',
      iconBg: '#dbeafe',
      iconColor: '#1d4ed8',
      changeType: 'positive'
    },
    {
      title: 'Total Users',
      value: '156',
      change: '+12 this month',
      icon: 'fas fa-users',
      iconBg: '#d1fae5',
      iconColor: '#059669',
      changeType: 'positive'
    },
    {
      title: 'Approval Rate',
      value: '68%',
      change: '-5% this month',
      icon: 'fas fa-chart-line',
      iconBg: '#ede9fe',
      iconColor: '#7c3aed',
      changeType: 'negative'
    }
  ];

  return (
    <div className="dashboard-container">
      <div className="admin-header">
        <h1>
          <i className="fas fa-tachometer-alt"></i> Admin Dashboard
        </h1>
        <div className="header-actions">
          <button className="btn btn-primary" id="refreshData">
            <i className="fas fa-sync-alt"></i> Refresh
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="admin-stats">
        {stats.map((stat, idx) => (
          <StatCard
            key={idx}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
            iconBg={stat.iconBg}
            changeType={stat.changeType}
          />
        ))}
      </div>

      {/* Recent Activity */}
      <div className="admin-content">
        <div className="content-header">
          <h2>
            <i className="fas fa-history"></i> Recent Activity
          </h2>
          <div className="header-actions">
            <button className="btn btn-secondary">View All</button>
          </div>
        </div>

        <table className="requests-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Requested Models</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {recentActivity.map(request => (
              <RecentActivityRow
                key={request.id}
                request={request}
                onApprove={onApproveRequest}
                onReject={onRejectRequest}
                onViewDetails={onViewRequestDetails}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
