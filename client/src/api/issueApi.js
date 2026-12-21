const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || `Request failed with status ${response.status}`);
  }

  return payload;
}

export const fetchIssues = (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.status && filters.status !== 'All') params.set('status', filters.status);
  if (filters.priority && filters.priority !== 'All') params.set('priority', filters.priority);
  if (filters.search && filters.search.trim()) params.set('search', filters.search.trim());

  const query = params.toString();
  return request(`/issues${query ? `?${query}` : ''}`);
};

export const fetchIssueStats = () => request('/issues/stats');

export const createIssue = (data) =>
  request('/issues', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const updateIssue = (id, data) =>
  request(`/issues/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });

export const deleteIssue = (id) =>
  request(`/issues/${id}`, {
    method: 'DELETE',
  });
