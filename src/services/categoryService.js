import { API_BASE_URL } from './apiClient';

export async function getPublicCategories() {
  const response = await fetch(`${API_BASE_URL}/public/categories`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch categories (${response.status})`);
  }

  return data.data || [];
}

export async function getNavbarCategories() {
  const response = await fetch(`${API_BASE_URL}/public/categories/navbar`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch navbar categories (${response.status})`);
  }

  return data.data || [];
}

export async function getAdminCategories() {
  const response = await fetch(`${API_BASE_URL}/admin/categories/all`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch categories (${response.status})`);
  }

  return data.data || [];
}

export async function createCategory(payload) {
  const response = await fetch(`${API_BASE_URL}/admin/categories/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Failed to create category (${response.status})`);
  }

  return data.data || data;
}

export async function updateCategory(id, payload) {
  const response = await fetch(`${API_BASE_URL}/admin/categories/update/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to update category (${response.status})`);
  }
  return data.data || data;
}

export async function deleteCategory(id) {
  const response = await fetch(`${API_BASE_URL}/admin/categories/delete/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to delete category (${response.status})`);
  }
  return data.data || data;
}

export async function reorderNavbarCategories(items) {
  const response = await fetch(`${API_BASE_URL}/admin/categories/navbar/reorder`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ items }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to reorder categories (${response.status})`);
  }
  return data.data || data;
}
