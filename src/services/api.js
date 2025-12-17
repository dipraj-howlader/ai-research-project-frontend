import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Authentication services
export const authService = {
  signup: (data) => api.post('/signup', data),
  login: (data) => api.post('/login', data),
  getUser: () => api.get('/user'),
};

// Paper services
export const paperService = {
  upload: (formData) => api.post('/upload-paper', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getAll: () => api.get('/papers'),
  getOne: (id) => api.get(`/papers/${id}`),
  delete: (id) => api.delete(`/papers/${id}`),
};

// Payment services
export const paymentService = {
  createCheckout: () => api.post('/create-checkout-session'),
};

export default api;