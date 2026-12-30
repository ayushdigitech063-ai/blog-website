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

export async function getPublicPackages() {
  const response = await fetch(`${API_BASE_URL}/packages/public`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch packages (${response.status})`);
  }

  return data.data || data;
}

export async function createPackage(payload) {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/packages/create`, {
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
    const message =
      data.message ||
      (Array.isArray(data.errors) && data.errors[0]?.message) ||
      `Failed to create package (${response.status})`;
    throw new Error(message);
  }

  return data.data?.package || data.data || data;
}

export async function listAdminPackages() {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/packages/admin/list`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch packages (${response.status})`);
  }

  return data.data?.packages || data.data || data;
}

export async function updatePackage(id, payload) {
  const token = getAuthToken();
  const response = await fetch(
    `${API_BASE_URL}/packages/update/${encodeURIComponent(id)}`,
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
    const message =
      data.message ||
      (Array.isArray(data.errors) && data.errors[0]?.message) ||
      `Failed to update package (${response.status})`;
    throw new Error(message);
  }

  return data.data?.package || data.data || data;
}

export async function deletePackage(id) {
  const token = getAuthToken();
  const response = await fetch(
    `${API_BASE_URL}/packages/delete/${encodeURIComponent(id)}`,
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
    throw new Error(data.message || `Failed to delete package (${response.status})`);
  }

  return data.data || data;
}

export async function togglePackageStatus(id, isActive) {
  const token = getAuthToken();
  const response = await fetch(
    `${API_BASE_URL}/packages/status/${encodeURIComponent(id)}`,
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

  return data.data?.package || data.data || data;
}

export async function assignPackageToAuthor(payload) {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/packages/assign`, {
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
    const message =
      data.message ||
      (Array.isArray(data.errors) && data.errors[0]?.message) ||
      `Failed to assign package (${response.status})`;
    throw new Error(message);
  }

  return data.data || data;
}
