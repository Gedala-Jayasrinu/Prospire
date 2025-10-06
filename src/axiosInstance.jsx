import axios from 'axios';

// Create an axios instance
const axiosInstance = axios.create({
  baseURL: 'http://localhost:8080/api', // Your backend URL
});

// Request interceptor: attach token to non-public endpoints
axiosInstance.interceptors.request.use(config => {
  const token = localStorage.getItem('jwtToken');

  // Attach token only for non-auth endpoints
  if (token && !config.url.includes('/auth/')) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config;
}, error => {
  return Promise.reject(error);
});

// Response interceptor: handle expired/invalid tokens globally
axiosInstance.interceptors.response.use(
  response => response, // pass through successful responses
  error => {
    // If backend returns 401 Unauthorized
    if (error.response?.status === 401) {
      console.warn("Token expired or unauthorized, logging out...");

      // Remove JWT from localStorage
      localStorage.removeItem('jwtToken');

      // Redirect user to login page
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
