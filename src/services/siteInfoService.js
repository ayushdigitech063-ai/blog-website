import { API_BASE_URL } from './apiClient';

function getSuperAdminToken() {
  return localStorage.getItem('superAdminAccessToken') || '';
}

export async function getPublicSiteInfo() {
  const response = await fetch(`${API_BASE_URL}/site-info/public`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch site info (${response.status})`);
  }

  return data.data?.siteInfo || data.data || data;
}

export async function getAdminSiteInfo() {
  const token = getSuperAdminToken();
  const response = await fetch(`${API_BASE_URL}/site-info/admin`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch site info (${response.status})`);
  }

  return data.data?.siteInfo || data.data || data;
}

export async function updateSiteInfo(payload) {
  const token = getSuperAdminToken();
  const response = await fetch(`${API_BASE_URL}/site-info/admin`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      data.message ||
      (Array.isArray(data.errors) && data.errors[0]?.message) ||
      `Failed to update site info (${response.status})`;
    throw new Error(message);
  }

  return data.data?.siteInfo || data.data || data;
}
