import React, { useState } from 'react';
import './RequestDetailsModal.css';

const RequestDetailsModal = ({ request, isOpen, onClose, onSubmit }) => {
  const [decision, setDecision] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen || !request) return null;

  const handleSubmit = () => {
    onSubmit(request.id, decision, message);
    setDecision('');
    setMessage('');
  };

  return (
    <div className="modal-overlay active">
      <div className="modal">
        <div className="modal-header">
          <h3>Request Details</h3>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">User Information</label>
            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div className="user-avatar-modal">{request.user.avatar}</div>
                <div>
                  <h4 style={{ margin: '0 0 4px 0' }}>{request.user.name}</h4>
                  <p style={{ margin: '0', color: '#64748b' }}>
                    {request.user.email} • {request.role}
                  </p>
                </div>
              </div>
              <p style={{ margin: '0' }}>
                <strong>Company:</strong> {request.company}
              </p>
              <p style={{ margin: '8px 0' }}>
                <strong>Team Size:</strong> {request.teamSize}
              </p>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Requested Models</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {request.models.map((model, idx) => {
                const type = model.includes('GPT-5') || model.includes('Claude 4') ? 'enterprise' : 'pro';
                return (
                  <span key={idx} className={`model-tag ${type}`}>
                    {model}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Use Case Description</label>
            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px' }}>
              <p style={{ margin: '0' }}>{request.description}</p>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Required Features</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {request.features.map((feature, idx) => (
                <span key={idx} className="feature-tag">
                  {feature}
                </span>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Timeline & Budget</label>
            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px' }}>
              <p style={{ margin: '0 0 8px 0' }}>
                <strong>Timeline:</strong> {request.timeline}
              </p>
              <p style={{ margin: '0' }}>
                <strong>Budget:</strong> {request.budget}
              </p>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Admin Decision</label>
            <select
              className="form-control"
              id="decisionSelect"
              value={decision}
              onChange={(e) => setDecision(e.target.value)}
            >
              <option value="">Select decision</option>
              <option value="approve">Approve Request</option>
              <option value="reject">Reject Request</option>
              <option value="pending">Keep Pending</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Response Message (Optional)</label>
            <textarea
              className="form-control"
              id="responseMessage"
              placeholder="Add a message to the user regarding your decision..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Submit Decision
          </button>
        </div>
      </div>
    </div>
  );
};

export default RequestDetailsModal;
