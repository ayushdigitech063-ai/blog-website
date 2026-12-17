import { API_BASE_URL } from './apiClient';

async function authFetch(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
}

export function loginAdminService({ email, password, role }) {
  return authFetch('/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, role }),
  });
}

export const loginSuperAdmin = loginAdminService;

export function logoutSuperAdmin(role = 'super_admin') {
  return authFetch('/admin/auth/logout', {
    method: 'POST',
    body: JSON.stringify({ role }),
  });
}

export function refreshAdminSession(role = 'super_admin') {
  return authFetch('/admin/auth/refresh-token', {
    method: 'POST',
    body: JSON.stringify({ role }),
  });
}
