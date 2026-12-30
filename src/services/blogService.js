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

export async function getPublicAuthorProfile(slug) {
  const response = await fetch(
    `${API_BASE_URL}/public/authors/${encodeURIComponent(slug)}`,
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
    throw new Error(data.message || `Failed to fetch author profile (${response.status})`);
  }

  return data.data?.author || data.data || data;
}

export async function getPublicAuthorBlogs(slug, params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });
  const qs = query.toString();

  const response = await fetch(
    `${API_BASE_URL}/public/authors/${encodeURIComponent(slug)}/blogs${qs ? `?${qs}` : ''}`,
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
    throw new Error(data.message || `Failed to fetch author blogs (${response.status})`);
  }

  return data.data?.blogs || data.data || data;
}

export async function getLatestBlogs(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });

  const qs = query.toString();
  const response = await fetch(
    `${API_BASE_URL}/blogs/public/latest${qs ? `?${qs}` : ''}`,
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
    throw new Error(data.message || `Failed to fetch latest blogs (${response.status})`);
  }

  return data.data?.blogs || data.data?.blog || data.data || data;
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

function getRoleAuthToken() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '';
  if (path.startsWith('/supper-admin')) {
    return localStorage.getItem('superAdminAccessToken') || '';
  }
  if (path.startsWith('/admin')) {
    return localStorage.getItem('adminAccessToken') || '';
  }
  if (path.startsWith('/seo-manager')) {
    return localStorage.getItem('seoManagerAccessToken') || '';
  }
  if (path.startsWith('/author')) {
    return localStorage.getItem('authorAccessToken') || '';
  }
  return (
    localStorage.getItem('superAdminAccessToken') ||
    localStorage.getItem('adminAccessToken') ||
    localStorage.getItem('seoManagerAccessToken') ||
    localStorage.getItem('authorAccessToken') ||
    ''
  );
}

export async function listAdminBlogs(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });
  const qs = query.toString();
  const token = getRoleAuthToken();
  const response = await fetch(
    `${API_BASE_URL}/blogs/list${qs ? `?${qs}` : ''}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: 'include',
    }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch blogs (${response.status})`);
  }
  return data.data || data;
}

export async function createAdminBlog(formData) {
  const token = getRoleAuthToken();
  const response = await fetch(`${API_BASE_URL}/blogs/create`, {
    method: 'POST',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
    body: formData,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to create blog (${response.status})`);
  }
  return data.data || data;
}

export async function getAdminBlogDetails(idOrSlug) {
  const token = getRoleAuthToken();
  const response = await fetch(
    `${API_BASE_URL}/blogs/details/${encodeURIComponent(idOrSlug)}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: 'include',
    }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch blog details (${response.status})`);
  }
  return data.data?.blog || data.data || data;
}

export async function updateAdminBlog(id, formData) {
  const token = getRoleAuthToken();
  const response = await fetch(`${API_BASE_URL}/blogs/update/${id}`, {
    method: 'PATCH',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
    body: formData,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to update blog (${response.status})`);
  }
  return data.data || data;
}

export async function softDeleteBlog(id) {
  const token = getRoleAuthToken();
  const response = await fetch(`${API_BASE_URL}/blogs/soft-delete/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to delete blog (${response.status})`);
  }
  return data.data || data;
}
