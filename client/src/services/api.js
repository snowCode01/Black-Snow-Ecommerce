import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token if exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Services exports
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
};

export const userService = {
  getProfile: () => api.get('/users/profile'),
  getAllUsers: () => api.get('/users'), // admin
  deleteUser: (id) => api.delete(`/users/${id}`), // admin
};

export const productService = {
  getProducts: () => api.get('/products'),
  getProductById: (id) => api.get(`/products/${id}`),
  createProduct: (productData) => api.post('/products', productData), // admin
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData), // admin
  deleteProduct: (id) => api.delete(`/products/${id}`), // admin
  getCategories: () => api.get('/categories'), // if exists
  uploadImages: (formData) => api.post('/products/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
};

export const orderService = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getOrderById: (id) => api.get(`/orders/${id}`),
  getAllOrders: () => api.get('/orders'), // admin
  updateOrderStatus: (id, status) => api.put(`/orders/${id}/status`, { status }), // admin
  deleteOrder: (id) => api.delete(`/orders/${id}`), // admin
};

export const ticketService = {
  createTicket: (ticketData) => api.post('/tickets', ticketData),
  getMyTickets: () => api.get('/tickets/my'),
};

export const configService = {
  getConfig: () => api.get('/config'),
  updateConfig: (configData) => api.put('/config', configData), // admin
};

export const analyticsService = {
  getAnalytics: () => api.get('/analytics'), // admin
};

export const cartService = {
  getCart: () => api.get('/cart'),
  syncCart: (items) => api.post('/cart', { items }),
};

export default api;
