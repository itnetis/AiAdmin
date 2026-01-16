import React, { useState } from 'react';
import './ModelsManagement.css';

const ModelCard = ({ model, onToggle, onEdit, onDelete }) => (
  <div className="model-card" data-id={model.id}>
    <div className="model-card-header">
      <div className="model-name">{model.name}</div>
      <span className={`model-access access-${model.access}`}>
        {model.access.charAt(0).toUpperCase() + model.access.slice(1)}
      </span>
    </div>
    <p style={{ color: '#64748b', marginBottom: '16px', fontSize: '14px' }}>
      {model.description}
    </p>
    <div className="model-features">
      {model.features.map((feature, idx) => (
        <span key={idx} className="feature-tag">{feature}</span>
      ))}
    </div>
    <div className="model-stats">
      <div className="stat">
        <div className="stat-value">{model.stats.users}</div>
        <div className="stat-label">Users</div>
      </div>
      <div className="stat">
        <div className="stat-value">{model.stats.requests}</div>
        <div className="stat-label">Requests</div>
      </div>
    </div>
    <div className="model-actions">
      <label className="toggle-switch">
        <input
          type="checkbox"
          checked={model.enabled}
          onChange={(e) => onToggle(model.id, e.target.checked)}
        />
        <span className="slider"></span>
      </label>
      <button className="btn btn-secondary" style={{ padding: '8px 16px' }} onClick={() => onEdit(model.id)}>
        <i className="fas fa-edit"></i> Edit
      </button>
      <button className="btn btn-danger" style={{ padding: '8px 16px' }} onClick={() => onDelete(model.id)}>
        <i className="fas fa-trash"></i>
      </button>
    </div>
  </div>
);

const ModelsManagement = ({ models, onToggleModel, onEditModel, onDeleteModel, onAddModel }) => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredModels = () => {
    switch (activeTab) {
      case 'active':
        return models.filter(m => m.enabled);
      case 'locked':
        return models.filter(m => !m.enabled);
      case 'premium':
        return models.filter(m => m.type === 'enterprise' || m.type === 'pro');
      default:
        return models;
    }
  };

  return (
    <div className="models-container">
      <div className="admin-header">
        <h1>
          <i className="fas fa-robot"></i> Models Management
        </h1>
        <div className="header-actions">
          <button className="btn btn-primary" id="addNewModel" onClick={onAddModel}>
            <i className="fas fa-plus"></i> Add New Model
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <div
          className={`tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Models
        </div>
        <div
          className={`tab ${activeTab === 'active' ? 'active' : ''}`}
          onClick={() => setActiveTab('active')}
        >
          Active
        </div>
        <div
          className={`tab ${activeTab === 'locked' ? 'active' : ''}`}
          onClick={() => setActiveTab('locked')}
        >
          Locked
        </div>
        <div
          className={`tab ${activeTab === 'premium' ? 'active' : ''}`}
          onClick={() => setActiveTab('premium')}
        >
          Premium
        </div>
      </div>

      {/* Models Grid */}
      <div className="models-grid" id="modelsGrid">
        {filteredModels().map(model => (
          <ModelCard
            key={model.id}
            model={model}
            onToggle={onToggleModel}
            onEdit={onEditModel}
            onDelete={onDeleteModel}
          />
        ))}
      </div>
    </div>
  );
};

export default ModelsManagement;
