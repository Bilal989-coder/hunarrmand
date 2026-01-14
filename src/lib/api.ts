// API configuration and helpers
const API_BASE_URL = '/api'; // Replace with your actual API URL

// Get auth token from localStorage
const getToken = (): string | null => {
  return localStorage.getItem('admin_token');
};

// Set auth token
export const setToken = (token: string): void => {
  localStorage.setItem('admin_token', token);
};

// Remove auth token
export const removeToken = (): void => {
  localStorage.removeItem('admin_token');
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return !!getToken();
};

// API request helper with auth headers
export const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const token = getToken();
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    if (response.status === 401) {
      removeToken();
      window.location.href = '/login';
    }
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
};

// Auth API
export const authApi = {
  login: async (email: string, password: string) => {
    // For demo purposes, we'll simulate a login
    // Replace with actual API call
    return new Promise<{ token: string; user: { name: string; email: string; role: string } }>((resolve, reject) => {
      setTimeout(() => {
        if (email === 'admin@hunarrmand.com' && password === 'admin123') {
          resolve({
            token: 'demo_token_12345',
            user: { name: 'Admin User', email: 'admin@hunarrmand.com', role: 'admin' },
          });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  },
  logout: async () => {
    removeToken();
  },
};

// Users API
export const usersApi = {
  getAll: () => apiRequest('/users'),
  getById: (id: string) => apiRequest(`/users/${id}`),
  block: (id: string) => apiRequest(`/users/${id}/block`, { method: 'POST' }),
  unblock: (id: string) => apiRequest(`/users/${id}/unblock`, { method: 'POST' }),
};

// Providers API
export const providersApi = {
  getAll: () => apiRequest('/providers'),
  getById: (id: string) => apiRequest(`/providers/${id}`),
  approve: (id: string) => apiRequest(`/providers/${id}/approve`, { method: 'POST' }),
  reject: (id: string) => apiRequest(`/providers/${id}/reject`, { method: 'POST' }),
  activate: (id: string) => apiRequest(`/providers/${id}/activate`, { method: 'POST' }),
  deactivate: (id: string) => apiRequest(`/providers/${id}/deactivate`, { method: 'POST' }),
};

// Services API
export const servicesApi = {
  getAll: () => apiRequest('/services'),
  getById: (id: string) => apiRequest(`/services/${id}`),
  create: (data: unknown) => apiRequest('/services', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: unknown) => apiRequest(`/services/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => apiRequest(`/services/${id}`, { method: 'DELETE' }),
};

// Provider Services API
export const providerServicesApi = {
  getAll: () => apiRequest('/provider-services'),
  getById: (id: string) => apiRequest(`/provider-services/${id}`),
  update: (id: string, data: unknown) => apiRequest(`/provider-services/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  disable: (id: string) => apiRequest(`/provider-services/${id}/disable`, { method: 'POST' }),
};

// Bookings API
export const bookingsApi = {
  getAll: () => apiRequest('/bookings'),
  getById: (id: string) => apiRequest(`/bookings/${id}`),
  cancel: (id: string, reason?: string) => apiRequest(`/bookings/${id}/cancel`, { method: 'POST', body: JSON.stringify({ reason }) }),
};

// Reviews API
export const reviewsApi = {
  getAll: () => apiRequest('/reviews'),
  getById: (id: string) => apiRequest(`/reviews/${id}`),
  hide: (id: string) => apiRequest(`/reviews/${id}/hide`, { method: 'POST' }),
  unhide: (id: string) => apiRequest(`/reviews/${id}/unhide`, { method: 'POST' }),
  delete: (id: string) => apiRequest(`/reviews/${id}`, { method: 'DELETE' }),
};
