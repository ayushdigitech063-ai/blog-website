import { API_BASE_URL } from './apiClient';

function getAuthToken() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '';
  if (path.startsWith('/supper-admin')) {
    return localStorage.getItem('superAdminAccessToken') || '';
  }
  if (path.startsWith('/admin')) {
    return localStorage.getItem('adminAccessToken') || '';
  }
  return (
    localStorage.getItem('superAdminAccessToken') ||
    localStorage.getItem('adminAccessToken') ||
    ''
  );
}

export async function getPublicBannerByPage(page) {
  const response = await fetch(
    `${API_BASE_URL}/banners/public/${encodeURIComponent(page)}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    }
  );

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch banner (${response.status})`);
  }
  return data.data?.banner || data.data || data;
}

export async function listAdminBanners() {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/banners/admin/list`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch banners (${response.status})`);
  }
  return data.data?.banners || data.data || data;
}

export async function upsertBanner(page, formData) {
  const token = getAuthToken();
  const response = await fetch(
    `${API_BASE_URL}/banners/admin/${encodeURIComponent(page)}`,
    {
      method: 'PUT',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: 'include',
      body: formData,
    }
  );

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      data.message ||
      (Array.isArray(data.errors) && data.errors[0]?.message) ||
      `Failed to save banner (${response.status})`;
    throw new Error(message);
  }
  return data.data?.banner || data.data || data;
}
