import { API_BASE_URL } from './apiClient';

const ROLE_TOKEN_KEYS = {
  super_admin: 'superAdminAccessToken',
  admin: 'adminAccessToken',
  seo_manager: 'seoManagerAccessToken',
};

function getTokenKey(role) {
  if (role && ROLE_TOKEN_KEYS[role]) {
    return ROLE_TOKEN_KEYS[role];
  }
  const path = typeof window !== 'undefined' ? window.location.pathname : '';
  if (path.startsWith('/supper-admin')) return ROLE_TOKEN_KEYS.super_admin;
  if (path.startsWith('/admin')) return ROLE_TOKEN_KEYS.admin;
  if (path.startsWith('/seo-manager')) return ROLE_TOKEN_KEYS.seo_manager;
  return ROLE_TOKEN_KEYS.super_admin;
}

async function authFetch(path, options = {}, role) {
  const tokenKey = getTokenKey(role);
  const existingToken = localStorage.getItem(tokenKey);

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(existingToken ? { Authorization: `Bearer ${existingToken}` } : {}),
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
    localStorage.setItem(tokenKey, token);
  }

  return data;
}

export function loginAdminService({ email, password, role }) {
  return authFetch(
    '/admin/auth/login',
    {
      method: 'POST',
      body: JSON.stringify({ email, password, role }),
    },
    role
  );
}

export const loginSuperAdmin = loginAdminService;

export async function getCurrentAdminProfile(role) {
  const data = await authFetch(
    '/admin/auth/me',
    {
      method: 'GET',
    },
    role
  );
  return data.data?.user || data.data || data;
}

export async function logoutSuperAdmin(role = 'super_admin') {
  const tokenKey = getTokenKey(role);
  try {
    return await authFetch(
      '/admin/auth/logout',
      {
        method: 'POST',
        body: JSON.stringify({ role }),
      },
      role
    );
  } finally {
    localStorage.removeItem(tokenKey);
  }
}

const REFRESH_ENDPOINTS = {
  super_admin: '/admin/auth/super-admin/refresh-token',
  admin: '/admin/auth/admin/refresh-token',
  seo_manager: '/admin/auth/seo-manager/refresh-token',
};

export function refreshAdminSession(role = 'super_admin') {
  const endpoint = REFRESH_ENDPOINTS[role] || REFRESH_ENDPOINTS.super_admin;
  return authFetch(
    endpoint,
    {
      method: 'POST',
      body: JSON.stringify({ role }),
    },
    role
  );
}
