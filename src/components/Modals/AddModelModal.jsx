import React, { useState } from 'react';
import './AddModelModal.css';

const AddModelModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    modelName: '',
    modelType: 'pro',
    modelAccess: 'public',
    modelDescription: '',
    modelFeatures: '',
    modelStatus: true
  });

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = () => {
    if (!formData.modelName.trim()) {
      alert('Please enter model name');
      return;
    }

    onSubmit({
      name: formData.modelName,
      type: formData.modelType,
      access: formData.modelAccess,
      description: formData.modelDescription,
      features: formData.modelFeatures.split(',').map(f => f.trim()).filter(f => f),
      enabled: formData.modelStatus
    });

    // Reset form
    setFormData({
      modelName: '',
      modelType: 'pro',
      modelAccess: 'public',
      modelDescription: '',
      modelFeatures: '',
      modelStatus: true
    });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay active">
      <div className="modal">
        <div className="modal-header">
          <h3>Add New Model</h3>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Model Name</label>
            <input
              type="text"
              className="form-control"
              id="modelName"
              placeholder="e.g., GPT-5, Claude 4"
              value={formData.modelName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Model Type</label>
            <select
              className="form-control"
              id="modelType"
              value={formData.modelType}
              onChange={handleChange}
            >
              <option value="free">Free</option>
              <option value="pro">Pro</option>
              <option value="enterprise">Enterprise</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Access Level</label>
            <select
              className="form-control"
              id="modelAccess"
              value={formData.modelAccess}
              onChange={handleChange}
            >
              <option value="public">Public (All users)</option>
              <option value="restricted">Restricted (Approval required)</option>
              <option value="premium">Premium (Paid only)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Model Description</label>
            <textarea
              className="form-control"
              id="modelDescription"
              rows="3"
              placeholder="Describe the model's capabilities..."
              value={formData.modelDescription}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">Features (comma separated)</label>
            <input
              type="text"
              className="form-control"
              id="modelFeatures"
              placeholder="e.g., Large Context, Multimodal, Code Generation"
              value={formData.modelFeatures}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Model Status</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  id="modelStatus"
                  checked={formData.modelStatus}
                  onChange={handleChange}
                />
                <span className="slider"></span>
              </label>
              <span id="statusText">{formData.modelStatus ? 'Enabled' : 'Disabled'}</span>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Save Model
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddModelModal;
