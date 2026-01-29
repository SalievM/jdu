import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL
});

export const projectAPI = {
  getAll: (params) => api.get('/projects', { params }),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`)
};

export const categoryAPI = {
  getAll: () => api.get('/categories'),
  getById: (id) => api.get(`/categories/${id}`),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  delete: (id) => api.delete(`/categories/${id}`)
};

export const questionAPI = {
  getByProject: (projectId) => api.get(`/questions/project/${projectId}`),
  getById: (id) => api.get(`/questions/${id}`),
  create: (data) => api.post('/questions', data),
  addReply: (id, data) => api.post(`/questions/${id}/reply`, data),
  updateStatus: (id, data) => api.put(`/questions/${id}/status`, data),
  delete: (id) => api.delete(`/questions/${id}`)
};

export const postAPI = {
  getByProject: (projectId) => api.get(`/posts/project/${projectId}`),
  getById: (id) => api.get(`/posts/${id}`),
  create: (data) => api.post('/posts', data),
  addComment: (id, data) => api.post(`/posts/${id}/comment`, data),
  togglePin: (id) => api.put(`/posts/${id}/pin`),
  delete: (id) => api.delete(`/posts/${id}`)
};

export default api;
