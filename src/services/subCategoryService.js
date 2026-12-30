import { API_BASE_URL } from './apiClient';

function getAuthToken() {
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
  return (
    localStorage.getItem('superAdminAccessToken') ||
    localStorage.getItem('adminAccessToken') ||
    localStorage.getItem('seoManagerAccessToken') ||
    ''
  );
}

export async function getAdminSubCategories(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });
  const qs = query.toString();
  const token = getAuthToken();

  const response = await fetch(
    `${API_BASE_URL}/admin/subcategories/all${qs ? `?${qs}` : ''}`,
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
    throw new Error(data.message || `Failed to fetch subcategories (${response.status})`);
  }
  return data.data?.subCategories || data.data || data;
}

export async function createSubCategory(payload) {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/admin/subcategories/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to create subcategory (${response.status})`);
  }
  return data.data?.subCategory || data.data || data;
}

export async function updateSubCategory(id, payload) {
  const token = getAuthToken();
  const response = await fetch(
    `${API_BASE_URL}/admin/subcategories/update/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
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
    throw new Error(data.message || `Failed to update subcategory (${response.status})`);
  }
  return data.data?.subCategory || data.data || data;
}

export async function toggleSubCategoryStatus(id, isActive) {
  const token = getAuthToken();
  const response = await fetch(
    `${API_BASE_URL}/admin/subcategories/status/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: 'include',
      body: JSON.stringify({ isActive }),
    }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to update status (${response.status})`);
  }
  return data.data?.subCategory || data.data || data;
}

export async function deleteSubCategory(id) {
  const token = getAuthToken();
  const response = await fetch(
    `${API_BASE_URL}/admin/subcategories/delete/${encodeURIComponent(id)}`,
    {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: 'include',
    }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to delete subcategory (${response.status})`);
  }
  return data.data || data;
}
