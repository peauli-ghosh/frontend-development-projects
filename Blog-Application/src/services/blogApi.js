import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export const blogApi = {
  getAll: async () => (await api.get('/blogs?_sort=createdAt&_order=desc')).data,
  create: async (blog) => (await api.post('/blogs', blog)).data,
  update: async (id, blog) => (await api.put(`/blogs/${id}`, blog)).data,
  remove: async (id) => api.delete(`/blogs/${id}`),
};
