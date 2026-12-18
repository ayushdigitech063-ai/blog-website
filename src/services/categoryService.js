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
