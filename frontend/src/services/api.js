import axios from 'axios';

// Base URL — use environment variable or fallback to proxy
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
});

// ── Request interceptor ───────────────────────────────────────────────────────
// Attach JWT token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Response interceptor ──────────────────────────────────────────────────────
// If the server responds with 401 (token expired / invalid), fire a custom
// browser event. AuthContext listens for this event and handles logout +
// redirect — keeping this module decoupled from React.
API.interceptors.response.use(
  (response) => response, // pass through successful responses unchanged
  (error) => {
    if (error.response?.status === 401) {
      // Only fire if it's not a login/register attempt (those return their own
      // 401 messages and should be handled by the calling component)
      const url = error.config?.url || '';
      const isAuthEndpoint = url.includes('/auth/login') || url.includes('/auth/register');

      if (!isAuthEndpoint) {
        // Dispatch a global event — AuthContext will handle cleanup
        window.dispatchEvent(new Event('auth:unauthorized'));
      }
    }
    return Promise.reject(error);
  }
);

// ─── Auth ────────────────────────────────────────────────────────────────────

export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);

// ─── Profile ─────────────────────────────────────────────────────────────────

export const getProfile = () => API.get('/profile');
export const updateProfile = (data) => API.put('/profile', data);

// ─── Notes ───────────────────────────────────────────────────────────────────

/**
 * Fetch all notes for the logged-in user.
 * @param {object} params - Optional filters: { search, category, pinned }
 */
export const getNotes = (params = {}) => API.get('/notes', { params });

export const getNoteById = (id) => API.get(`/notes/${id}`);

export const createNote = (data) => API.post('/notes', data);

export const updateNote = (id, data) => API.put(`/notes/${id}`, data);

export const deleteNote = (id) => API.delete(`/notes/${id}`);

export const togglePin = (id) => API.put(`/notes/${id}/pin`);

// ─── Categories ──────────────────────────────────────────────────────────────

export const getCategories = () => API.get('/categories');

export const createCategory = (data) => API.post('/categories', data);

export const updateCategory = (id, data) => API.put(`/categories/${id}`, data);

export const deleteCategory = (id) => API.delete(`/categories/${id}`);

export default API;
