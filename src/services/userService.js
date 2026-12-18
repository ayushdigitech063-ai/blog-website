import { API_BASE_URL } from './apiClient';

async function userFetch(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
}

export async function listUsers(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });
  const qs = query.toString();
  const data = await userFetch(`/admin/users/list${qs ? `?${qs}` : ''}`, {
    method: 'GET',
  });
  return data.data || data;
}

export async function createUser(payload) {
  const data = await userFetch('/admin/users/create', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return data.data || data;
}

export async function getUserById(id) {
  const data = await userFetch(`/admin/users/details/${id}`, {
    method: 'GET',
  });
  return data.data || data;
}

export async function updateUser(id, payload) {
  const data = await userFetch(`/admin/users/update/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
  return data.data || data;
}

export async function toggleUserStatus(id, isActive) {
  const data = await userFetch(`/admin/users/status/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ isActive }),
  });
  return data.data || data;
}

export async function softDeleteUser(id) {
  const data = await userFetch(`/admin/users/soft-delete/${id}`, {
    method: 'DELETE',
  });
  return data.data || data;
}

export async function hardDeleteUser(id) {
  const data = await userFetch(`/admin/users/permanent-delete/${id}`, {
    method: 'DELETE',
  });
  return data.data || data;
}
