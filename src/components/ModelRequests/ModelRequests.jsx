import React, { useState } from 'react';
import './ModelRequests.css';

const RequestRow = ({ request, onApprove, onReject, onViewDetails }) => (
  <tr className="request-row">
    <td>
      <input type="checkbox" className="request-checkbox" value={request.id} />
    </td>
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
    <td>
      <div className="request-details">{request.useCase}</div>
    </td>
    <td>{request.date}</td>
    <td>
      <span className={`request-status status-${request.status}`}>
        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
      </span>
    </td>
    <td>
      <div className="request-actions">
        <button 
          className="action-btn approve" 
          title="Approve" 
          onClick={() => onApprove(request.id)}
        >
          <i className="fas fa-check"></i>
        </button>
        <button 
          className="action-btn reject" 
          title="Reject" 
          onClick={() => onReject(request.id)}
        >
          <i className="fas fa-times"></i>
        </button>
        <button 
          className="action-btn" 
          title="View Details" 
          onClick={() => onViewDetails(request.id)}
        >
          <i className="fas fa-eye"></i>
        </button>
      </div>
    </td>
  </tr>
);

const ModelRequests = ({ requests, onApprove, onReject, onViewDetails }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [modelFilter, setModelFilter] = useState('');

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || request.status === statusFilter;
    const matchesModel = !modelFilter || request.models.some(m => m.toLowerCase().includes(modelFilter.toLowerCase()));
    
    return matchesSearch && matchesStatus && matchesModel;
  });

  return (
    <div className="requests-container">
      <div className="admin-header">
        <h1>
          <i className="fas fa-inbox"></i> Model Requests
        </h1>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <i className="fas fa-filter"></i> Filter
          </button>
          <button className="btn btn-primary">
            <i className="fas fa-download"></i> Export
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="search-filter">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="Search requests..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
        <select 
          className="filter-select"
          value={modelFilter}
          onChange={(e) => setModelFilter(e.target.value)}
        >
          <option value="">All Models</option>
          <option value="gpt5">GPT-5</option>
          <option value="claude4">Claude 4</option>
          <option value="gemini">Gemini Ultra</option>
        </select>
      </div>

      {/* Requests Table */}
      <div className="admin-content">
        <div className="content-header">
          <h2>
            <i className="fas fa-list"></i> All Requests
          </h2>
          <div className="header-actions">
            <button className="btn btn-primary" id="bulkApprove">
              <i className="fas fa-check-double"></i> Bulk Approve
            </button>
          </div>
        </div>

        <table className="requests-table">
          <thead>
            <tr>
              <th>
                <input type="checkbox" id="selectAll" />
              </th>
              <th>User</th>
              <th>Requested Models</th>
              <th>Use Case</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.map(request => (
              <RequestRow
                key={request.id}
                request={request}
                onApprove={onApprove}
                onReject={onReject}
                onViewDetails={onViewDetails}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ModelRequests;
