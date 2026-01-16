// Utility function to show notifications
export const showNotification = (message, type = 'success') => {
  // This can be extended to use a toast library like react-toastify
  console.log(`[${type.toUpperCase()}]: ${message}`);
};

// Utility function to get model type class
export const getModelTypeClass = (type) => {
  return type || 'pro';
};

// Utility function to format status badge
export const getStatusClass = (status) => {
  return `status-${status}`;
};

// Utility function to get access class
export const getAccessClass = (access) => {
  return `access-${access}`;
};
