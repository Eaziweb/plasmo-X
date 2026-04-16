// src/utils/api.js
import axios from 'axios';

// 1. Determine Base URL
// We default to '/api' which works perfectly with the Vite Proxy we set up in vite.config.js.
// In production, you can set an environment variable VITE_API_URL to point to your real backend.
const baseURL = import.meta.env.VITE_API_URL || '/api';

// 2. Create the Axios Instance
const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false, // Set to true if you need to send cookies (CORS)
});

// 3. Request Interceptor
// This runs BEFORE every request you make.
api.interceptors.request.use(
  (config) => {
    // Check if we have a token in localStorage
    const token = localStorage.getItem('token');

    if (token) {
      // Attach the token to the Authorization header
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    // Do something with request error
    return Promise.reject(error);
  }
);

// 4. Response Interceptor
// This runs AFTER every response comes back.
api.interceptors.response.use(
  (response) => {
    // Any status code that lie within the range of 2xx cause this function to trigger
    return response;
  },
  (error) => {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    
    // Handle 401 Unauthorized (Token expired or invalid)
    if (error.response && error.response.status === 401) {
      console.warn('Unauthorized! Logging out...');
      
      // Clear storage
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      
      // Force reload to reset app state and redirect to login
      window.location.href = '/'; 
    }

    return Promise.reject(error);
  }
);

export default api;