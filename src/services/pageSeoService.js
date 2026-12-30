import { API_BASE_URL } from './apiClient';

function getAuthToken() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '';
  if (path.startsWith('/seo-manager')) {
    return localStorage.getItem('seoManagerAccessToken') || '';
  }
  if (path.startsWith('/supper-admin')) {
    return localStorage.getItem('superAdminAccessToken') || '';
  }
  if (path.startsWith('/admin')) {
    return localStorage.getItem('adminAccessToken') || '';
  }
  return (
    localStorage.getItem('seoManagerAccessToken') ||
    localStorage.getItem('superAdminAccessToken') ||
    localStorage.getItem('adminAccessToken') ||
    ''
  );
}

export async function getPublicPageSeo(slug) {
  const response = await fetch(
    `${API_BASE_URL}/page-seo/public/${encodeURIComponent(slug)}`,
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
    throw new Error(data.message || `Failed to fetch page SEO (${response.status})`);
  }

  return data.data?.page || data.data?.pageSeo || data.data || data;
}

export async function listAllPageSeo() {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/page-seo/admin/list`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch page metadata (${response.status})`);
  }

  return data.data?.pages || data.data?.seoList || data.data || data;
}

export async function upsertPageSeo(payload) {
  const token = getAuthToken();
  const slug = String(payload.pageName || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const response = await fetch(
    `${API_BASE_URL}/page-seo/admin/${encodeURIComponent(slug)}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: 'include',
      body: JSON.stringify(payload),
    }
  );

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      data.message ||
      (Array.isArray(data.errors) && data.errors[0]?.message) ||
      `Failed to save page metadata (${response.status})`;
    throw new Error(message);
  }

  return data.data?.pageSeo || data.data || data;
}
