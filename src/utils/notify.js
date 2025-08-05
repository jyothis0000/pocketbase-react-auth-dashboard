import toast from 'react-hot-toast';

// Toast configuration
const toastConfig = {
  duration: 4000,
  position: 'top-right',
  style: {
    background: '#1f2937',
    color: '#f9fafb',
    border: '1px solid #374151',
  },
};

// Success toast configuration
const successConfig = {
  ...toastConfig,
  icon: '✅',
  style: {
    ...toastConfig.style,
    background: '#059669',
    border: '1px solid #10b981',
  },
};

// Error toast configuration
const errorConfig = {
  ...toastConfig,
  icon: '❌',
  style: {
    ...toastConfig.style,
    background: '#dc2626',
    border: '1px solid #ef4444',
  },
};

// Notification helper functions
export const notify = {
  // Success notifications
  success: (message) => {
    toast.success(message, successConfig);
  },

  // Error notifications
  error: (message) => {
    toast.error(message, errorConfig);
  },

  // Loading notifications
  loading: (message) => {
    return toast.loading(message, toastConfig);
  },

  // Dismiss a specific toast
  dismiss: (toastId) => {
    toast.dismiss(toastId);
  },

  // Dismiss all toasts
  dismissAll: () => {
    toast.dismiss();
  },
};

// Specific notification functions for common actions
export const authNotifications = {
  // Login notifications
  loginSuccess: () => notify.success('Login successful! Welcome back!'),
  loginError: (error) => notify.error(error || 'Login failed. Please try again.'),

  // Register notifications
  registerSuccess: () => notify.success('Account created successfully! Welcome!'),
  registerError: (error) => notify.error(error || 'Registration failed. Please try again.'),

  // Logout notifications
  logoutSuccess: () => notify.success('Logged out successfully!'),

  // General auth notifications
  sessionExpired: () => notify.error('Session expired. Please login again.'),
  unauthorized: () => notify.error('Unauthorized access. Please login.'),
};

export default notify; 