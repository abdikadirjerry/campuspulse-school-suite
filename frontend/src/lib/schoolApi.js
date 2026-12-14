const API_BASE = process.env.NEXT_PUBLIC_SCHOOL_API_URL || 'http://127.0.0.1:4135';

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

export const schoolApi = {
  getHealth: () => request('/api/school/health'),
  login: (email, password) => request('/api/school/auth/login', { method: 'POST', body: { email, password } }),
  getStudents: () => request('/api/school/students'),
  createStudent: (payload, token) => request('/api/school/students', { method: 'POST', body: payload, token }),
  getClasses: () => request('/api/school/classes'),
  createClass: (payload, token) => request('/api/school/classes', { method: 'POST', body: payload, token }),
};
