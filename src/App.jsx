import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import ModelRequests from './components/ModelRequests/ModelRequests';
import ModelsManagement from './components/ModelsManagement/ModelsManagement';
import UserAccess from './components/UserAccess/UserAccess';
import RequestDetailsModal from './components/Modals/RequestDetailsModal';
import AddModelModal from './components/Modals/AddModelModal';
import { requestsData, modelsData, usersData } from './data/mockData';
import { showNotification } from './utils/helpers';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [requests, setRequests] = useState(requestsData);
  const [models, setModels] = useState(modelsData);
  const [users] = useState(usersData);
  
  // Modal states
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showAddModelModal, setShowAddModelModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  // Navigation handler
  const handleNavigate = (tab) => {
    setActiveTab(tab);
  };

  // Request handlers
  const handleApproveRequest = (id) => {
    const updatedRequests = requests.map(r => 
      r.id === id ? { ...r, status: 'approved' } : r
    );
    setRequests(updatedRequests);
    showNotification('Request approved successfully!', 'success');
  };

  const handleRejectRequest = (id) => {
    const updatedRequests = requests.map(r => 
      r.id === id ? { ...r, status: 'rejected' } : r
    );
    setRequests(updatedRequests);
    showNotification('Request rejected.', 'error');
  };

  const handleViewRequestDetails = (id) => {
    const request = requests.find(r => r.id === id);
    setSelectedRequest(request);
    setShowRequestModal(true);
  };

  const handleSubmitDecision = (id, decision, message) => {
    const updatedRequests = requests.map(r => 
      r.id === id ? { ...r, status: decision } : r
    );
    setRequests(updatedRequests);
    setShowRequestModal(false);
    setSelectedRequest(null);
    showNotification(`Request decision submitted: ${decision}`, 'success');
  };

  // Model handlers
  const handleToggleModel = (id, enabled) => {
    const updatedModels = models.map(m => 
      m.id === id ? { ...m, enabled } : m
    );
    setModels(updatedModels);
    const model = updatedModels.find(m => m.id === id);
    const action = enabled ? 'enabled' : 'disabled';
    showNotification(`Model ${model?.name} ${action} successfully!`, 'success');
  };

  const handleEditModel = (id) => {
    showNotification('Edit model functionality to be implemented', 'info');
  };

  const handleDeleteModel = (id) => {
    if (window.confirm('Are you sure you want to delete this model?')) {
      const updatedModels = models.filter(m => m.id !== id);
      setModels(updatedModels);
      showNotification('Model deleted successfully!', 'success');
    }
  };

  const handleAddModel = (newModelData) => {
    const newModel = {
      id: Math.max(...models.map(m => m.id), 0) + 1,
      ...newModelData,
      stats: { users: 0, requests: 0 }
    };
    setModels([...models, newModel]);
    setShowAddModelModal(false);
    showNotification('New model added successfully!', 'success');
  };

  // User handlers
  const handleEditUser = (id) => {
    showNotification('Edit user functionality to be implemented', 'info');
  };

  const handleRevokeAccess = (id) => {
    if (window.confirm('Are you sure you want to revoke access for this user?')) {
      showNotification('User access revoked successfully!', 'success');
    }
  };

  // Get recent activity for dashboard
  const getRecentActivity = () => {
    return requests.slice(0, 2);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar activeTab={activeTab} onNavigate={handleNavigate} />
      
      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <Dashboard 
            recentActivity={getRecentActivity()}
            onApproveRequest={handleApproveRequest}
            onRejectRequest={handleRejectRequest}
            onViewRequestDetails={handleViewRequestDetails}
          />
        )}

        {/* Model Requests Tab */}
        {activeTab === 'requests' && (
          <ModelRequests 
            requests={requests}
            onApprove={handleApproveRequest}
            onReject={handleRejectRequest}
            onViewDetails={handleViewRequestDetails}
          />
        )}

        {/* Models Management Tab */}
        {activeTab === 'models' && (
          <ModelsManagement 
            models={models}
            onToggleModel={handleToggleModel}
            onEditModel={handleEditModel}
            onDeleteModel={handleDeleteModel}
            onAddModel={() => setShowAddModelModal(true)}
          />
        )}

        {/* User Access Tab */}
        {activeTab === 'users' && (
          <UserAccess 
            users={users}
            onEditUser={handleEditUser}
            onRevokeAccess={handleRevokeAccess}
          />
        )}

        {/* Analytics Tab - Placeholder */}
        {activeTab === 'analytics' && (
          <div style={{ fontSize: '18px', color: '#64748b' }}>
            <h1>Analytics</h1>
            <p>Analytics section to be implemented</p>
          </div>
        )}

        {/* Settings Tab - Placeholder */}
        {activeTab === 'settings' && (
          <div style={{ fontSize: '18px', color: '#64748b' }}>
            <h1>Settings</h1>
            <p>Settings section to be implemented</p>
          </div>
        )}
      </div>

      {/* Modals */}
      <RequestDetailsModal 
        request={selectedRequest}
        isOpen={showRequestModal}
        onClose={() => {
          setShowRequestModal(false);
          setSelectedRequest(null);
        }}
        onSubmit={handleSubmitDecision}
      />

      <AddModelModal 
        isOpen={showAddModelModal}
        onClose={() => setShowAddModelModal(false)}
        onSubmit={handleAddModel}
      />
    </div>
  );
};

export default App;
