import { API_BASE_URL } from './apiClient';

export async function listPublicBlogs(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });

  const qs = query.toString();
  const response = await fetch(
    `${API_BASE_URL}/blogs/public/list${qs ? `?${qs}` : ''}`,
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
    throw new Error(data.message || `Failed to fetch blogs (${response.status})`);
  }

  return data.data?.blog || data.data || data;
}

export async function getBlogDetails(idOrSlug) {
  const response = await fetch(
    `${API_BASE_URL}/blogs/public/${encodeURIComponent(idOrSlug)}`,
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
    const error = new Error(data.message || `Failed to fetch blog (${response.status})`);
    error.status = response.status;
    throw error;
  }

  return data.data?.blog || data.data || data;
}
