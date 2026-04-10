// src/services/api.ts
// Place this file in your React project: src/services/api.ts

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('token');

const headers = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
});

const handleResponse = async (res: Response) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
};

// ─── AUTH ────────────────────────────────────────────────────

export const authAPI = {
  register: (body: { name: string; email: string; password: string; phone?: string }) =>
    fetch(`${BASE_URL}/auth/register`, { method: 'POST', headers: headers(), body: JSON.stringify(body) }).then(handleResponse),

  login: (body: { email: string; password: string }) =>
    fetch(`${BASE_URL}/auth/login`, { method: 'POST', headers: headers(), body: JSON.stringify(body) }).then(handleResponse),

  getMe: () =>
    fetch(`${BASE_URL}/auth/me`, { headers: headers() }).then(handleResponse),

  updateProfile: (body: { name: string; phone?: string; address?: string }) =>
    fetch(`${BASE_URL}/auth/update-profile`, { method: 'PUT', headers: headers(), body: JSON.stringify(body) }).then(handleResponse),

  changePassword: (body: { currentPassword: string; newPassword: string }) =>
    fetch(`${BASE_URL}/auth/change-password`, { method: 'PUT', headers: headers(), body: JSON.stringify(body) }).then(handleResponse),
};

// ─── PRODUCTS ────────────────────────────────────────────────

export const productsAPI = {
  getAll: (params?: { category?: string; search?: string; sort?: string }) => {
    const query = new URLSearchParams(params as any).toString();
    return fetch(`${BASE_URL}/products?${query}`, { headers: headers() }).then(handleResponse);
  },

  getById: (id: string) =>
    fetch(`${BASE_URL}/products/${id}`, { headers: headers() }).then(handleResponse),

  create: (body: object) =>
    fetch(`${BASE_URL}/products`, { method: 'POST', headers: headers(), body: JSON.stringify(body) }).then(handleResponse),

  update: (id: string, body: object) =>
    fetch(`${BASE_URL}/products/${id}`, { method: 'PUT', headers: headers(), body: JSON.stringify(body) }).then(handleResponse),

  delete: (id: string) =>
    fetch(`${BASE_URL}/products/${id}`, { method: 'DELETE', headers: headers() }).then(handleResponse),
};

// ─── ORDERS ──────────────────────────────────────────────────

export const ordersAPI = {
  place: (body: { items: any[]; delivery: object; paymentMethod?: string }) =>
    fetch(`${BASE_URL}/orders`, { method: 'POST', headers: headers(), body: JSON.stringify(body) }).then(handleResponse),

  myOrders: () =>
    fetch(`${BASE_URL}/orders/my-orders`, { headers: headers() }).then(handleResponse),

  getById: (id: string) =>
    fetch(`${BASE_URL}/orders/${id}`, { headers: headers() }).then(handleResponse),

  cancel: (id: string) =>
    fetch(`${BASE_URL}/orders/${id}/cancel`, { method: 'PUT', headers: headers() }).then(handleResponse),
};

// ─── PAYMENT ─────────────────────────────────────────────────

export const paymentAPI = {
  initSSLCommerz: (orderId: string) =>
    fetch(`${BASE_URL}/payment/init`, { method: 'POST', headers: headers(), body: JSON.stringify({ orderId }) }).then(handleResponse),

  confirmCOD: (orderId: string) =>
    fetch(`${BASE_URL}/payment/cod`, { method: 'POST', headers: headers(), body: JSON.stringify({ orderId }) }).then(handleResponse),

  verify: (transactionId: string) =>
    fetch(`${BASE_URL}/payment/verify`, { method: 'POST', headers: headers(), body: JSON.stringify({ transactionId }) }).then(handleResponse),
};

// ─── ADMIN ───────────────────────────────────────────────────

export const adminAPI = {
  getStats: () =>
    fetch(`${BASE_URL}/admin/stats`, { headers: headers() }).then(handleResponse),

  getUsers: (params?: { page?: number; search?: string }) => {
    const query = new URLSearchParams(params as any).toString();
    return fetch(`${BASE_URL}/admin/users?${query}`, { headers: headers() }).then(handleResponse);
  },

  toggleUser: (id: string) =>
    fetch(`${BASE_URL}/admin/users/${id}/toggle`, { method: 'PUT', headers: headers() }).then(handleResponse),

  makeAdmin: (id: string) =>
    fetch(`${BASE_URL}/admin/users/${id}/make-admin`, { method: 'PUT', headers: headers() }).then(handleResponse),

  getOrders: (params?: { status?: string; payment?: string; page?: number }) => {
    const query = new URLSearchParams(params as any).toString();
    return fetch(`${BASE_URL}/admin/orders?${query}`, { headers: headers() }).then(handleResponse);
  },

  updateOrder: (id: string, body: { orderStatus?: string; paymentStatus?: string }) =>
    fetch(`${BASE_URL}/admin/orders/${id}`, { method: 'PUT', headers: headers(), body: JSON.stringify(body) }).then(handleResponse),

  getProducts: () =>
    fetch(`${BASE_URL}/admin/products`, { headers: headers() }).then(handleResponse),
};
