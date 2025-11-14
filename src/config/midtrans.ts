// Midtrans Configuration
export const MIDTRANS_CONFIG = {
  // Sandbox environment (for development)
  CLIENT_KEY: 'SB-Mid-client-Ss0FhAIYPenqZJKd', // Replace with your actual sandbox client key
  
  // Production environment (for production)
  // CLIENT_KEY: 'Mid-client-your-production-client-key', // Replace with your actual production client key
  
  // Environment
  IS_PRODUCTION: false, // Set to true for production
  
  // Snap API URL
  SNAP_URL: 'https://app.sandbox.midtrans.com/snap/snap.js', // Sandbox
  // SNAP_URL: 'https://app.midtrans.com/snap/snap.js', // Production
};

// Helper function to get the correct client key based on environment
export const getMidtransClientKey = () => {
  return MIDTRANS_CONFIG.CLIENT_KEY;
};

// Helper function to get the correct Snap URL based on environment
export const getMidtransSnapUrl = () => {
  return MIDTRANS_CONFIG.SNAP_URL;
};
