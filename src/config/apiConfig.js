/**
 * API Configuration for different environments
 * Change this based on your deployment
 */

// Detect environment
const isProduction = import.meta.env.PROD;
const isDevelopment = import.meta.env.DEV;

// Get the API base URL based on environment
const getApiBaseUrl = () => {
  // For Android Emulator (development)
  if (isDevelopment && navigator.userAgent.includes('Android')) {
    return 'http://10.0.2.2:5000';
  }
  
  // For local development (browser)
  if (isDevelopment) {
    return 'http://localhost:5000';
  }
  
  // For production - use your deployed backend domain
  // Example: return 'https://api.yourdomain.com';
  if (isProduction) {
    return process.env.REACT_APP_API_URL || 'https://your-backend-url.com';
  }
  
  return 'http://localhost:5000';
};

export const API_BASE_URL = getApiBaseUrl();

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/api/auth/login`,
  REGISTER: `${API_BASE_URL}/api/auth/register`,
  TOPICS: `${API_BASE_URL}/api/topics`,
  QUIZ: `${API_BASE_URL}/api/quiz`,
  HEALTH: `${API_BASE_URL}/api/health`
};

export default {
  API_BASE_URL,
  API_ENDPOINTS
};
