const BASE = '/api/issues';

// Thin wrapper over fetch that normalises errors into Error objects with `.details`.
async function request(path = '', options = {}) {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.details = data.details;
    err.status = res.status;
    throw err;
  }
  return data;
}

export const STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed'];
export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

// Mirrors the backend workflow so the UI only offers valid next steps.
export const TRANSITIONS = {
  Open: ['In Progress'],
  'In Progress': ['Open', 'Resolved'],
  Resolved: ['Open', 'Closed'],
  Closed: [],
};

export const listIssues = (params) => {
  const qs = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== '' && v != null)
  ).toString();
  return request(qs ? `?${qs}` : '');
};
export const getStats = () => request('/stats');
export const createIssue = (body) => request('', { method: 'POST', body: JSON.stringify(body) });
export const updateIssue = (id, body) =>
  request(`/${id}`, { method: 'PATCH', body: JSON.stringify(body) });
export const deleteIssue = (id) => request(`/${id}`, { method: 'DELETE' });
