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

  const token =
    data?.data?.accessToken || data?.data?.tokens?.accessToken || data?.accessToken;
  if (token) {
    localStorage.setItem('accessToken', token);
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

export async function getCurrentAdminProfile() {
  const data = await authFetch('/admin/auth/me', {
    method: 'GET',
  });
  return data.data?.user || data.data || data;
}

export function logoutSuperAdmin(role = 'super_admin') {
  localStorage.removeItem('accessToken');
  return authFetch('/admin/auth/logout', {
    method: 'POST',
    body: JSON.stringify({ role }),
  });
}

const REFRESH_ENDPOINTS = {
  super_admin: '/admin/auth/super-admin/refresh-token',
  admin: '/admin/auth/admin/refresh-token',
  seo_manager: '/admin/auth/seo-manager/refresh-token',
};

export function refreshAdminSession(role = 'super_admin') {
  const endpoint = REFRESH_ENDPOINTS[role] || REFRESH_ENDPOINTS.super_admin;
  return authFetch(endpoint, {
    method: 'POST',
    body: JSON.stringify({ role }),
  });
}
