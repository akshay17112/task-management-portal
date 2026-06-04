const BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const config = {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  };
  if (options.body && typeof options.body === 'object') {
    config.body = JSON.stringify(options.body);
  }

  const res = await fetch(`${BASE_URL}${path}`, config);
  const data = await res.json();

  if (!res.ok) {
    const err = new Error(data.message || 'Request failed');
    err.errors = data.errors || [];
    throw err;
  }
  return data;
}

function toQuery(params) {
  const q = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') q.append(k, v);
  });
  return q.toString();
}
export const taskService = {
  getTasks(params = {}) {
    return request(`/tasks?${toQuery(params)}`);
  },
  getTask(id) {
    return request(`/tasks/${id}`);
  },
  createTask(data) {
    return request('/tasks', { method: 'POST', body: data });
  },
  updateTask(id, data) {
    return request(`/tasks/${id}`, { method: 'PUT', body: data });
  },
  deleteTask(id) {
    return request(`/tasks/${id}`, { method: 'DELETE' });
  },
  bulkDelete(ids) {
    return request('/tasks/bulk', { method: 'DELETE', body: { ids } });
  },
  getStats() {
    return request('/tasks/stats');
  },
  exportCSV(params = {}) {
    const base = import.meta.env.VITE_API_URL || `${window.location.origin}/api`;
    window.location.href = `${base}/tasks/export?${toQuery(params)}`;
  },
};
