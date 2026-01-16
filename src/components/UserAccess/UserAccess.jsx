import React from 'react';
import './UserAccess.css';

const UserRow = ({ user, onEdit, onRevokeAccess }) => (
  <tr>
    <td>
      <div className="request-user">
        <div className="user-avatar">{user.avatar}</div>
        <div className="user-info">
          <h4>{user.name}</h4>
          <p>{user.role}</p>
        </div>
      </div>
    </td>
    <td>{user.email}</td>
    <td>
      <span className={`request-status status-${user.accessLevel === 'admin' ? 'approved' : 'pending'}`}>
        {user.accessLevel.charAt(0).toUpperCase() + user.accessLevel.slice(1)}
      </span>
    </td>
    <td>
      <div className="user-access">
        {user.models.map((model, idx) => (
          <span key={idx} className="access-tag">{model}</span>
        ))}
      </div>
    </td>
    <td>{user.lastActive}</td>
    <td>
      <div className="request-actions">
        <button className="action-btn" title="Edit Access" onClick={() => onEdit(user.id)}>
          <i className="fas fa-edit"></i>
        </button>
        <button className="action-btn" title="Revoke Access" onClick={() => onRevokeAccess(user.id)}>
          <i className="fas fa-lock"></i>
        </button>
      </div>
    </td>
  </tr>
);

const UserAccess = ({ users, onEditUser, onRevokeAccess }) => {
  return (
    <div className="users-container">
      <div className="admin-header">
        <h1>
          <i className="fas fa-users"></i> User Access Management
        </h1>
        <div className="header-actions">
          <button className="btn btn-primary">
            <i className="fas fa-user-plus"></i> Add User
          </button>
        </div>
      </div>

      {/* Users Table */}
      <div className="admin-content">
        <div className="content-header">
          <h2>
            <i className="fas fa-list"></i> All Users
          </h2>
          <div className="header-actions">
            <button className="btn btn-secondary">
              <i className="fas fa-download"></i> Export List
            </button>
          </div>
        </div>

        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Access Level</th>
              <th>Models Access</th>
              <th>Last Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <UserRow
                key={user.id}
                user={user}
                onEdit={onEditUser}
                onRevokeAccess={onRevokeAccess}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserAccess;
