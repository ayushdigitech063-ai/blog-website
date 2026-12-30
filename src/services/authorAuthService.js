import { API_BASE_URL } from './apiClient';

async function authorFetch(path, options = {}) {
  const token = localStorage.getItem('authorAccessToken');
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  const newToken =
    data?.data?.accessToken || data?.data?.tokens?.accessToken || data?.accessToken;
  if (newToken) {
    localStorage.setItem('authorAccessToken', newToken);
  }

  return data;
}

export function loginAuthor({ email, password }) {
  return authorFetch('/author/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, role: 'author' }),
  });
}

export function refreshAuthorSession() {
  return authorFetch('/author/auth/refresh-token', {
    method: 'POST',
  });
}

export async function getAuthorProfile() {
  const data = await authorFetch('/author/auth/me', {
    method: 'GET',
  });
  return data.data?.user || data.data || data;
}

export function logoutAuthor() {
  localStorage.removeItem('authorAccessToken');
  return authorFetch('/author/auth/logout', {
    method: 'POST',
  });
}
