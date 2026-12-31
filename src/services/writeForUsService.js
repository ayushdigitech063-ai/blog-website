import { API_BASE_URL } from './apiClient';

function getSuperAdminToken() {
  return localStorage.getItem('superAdminAccessToken') || '';
}

async function wfuFetch(path, options = {}) {
  const token = getSuperAdminToken();
  const response = await fetch(`${API_BASE_URL}/write-for-us${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      data.message ||
      (Array.isArray(data.errors) && data.errors[0]?.message) ||
      `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data.data || data;
}

export function getPublicWriteForUs() {
  return wfuFetch('/public', { method: 'GET' });
}

export function listKeywordsAdmin() {
  return wfuFetch('/admin/keywords', { method: 'GET' });
}

export function upsertSection(payload) {
  return wfuFetch('/admin/section', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function createKeyword(payload) {
  return wfuFetch('/admin/keywords', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateKeyword(id, payload) {
  return wfuFetch(`/admin/keywords/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function toggleKeywordStatus(id, isActive) {
  return wfuFetch(`/admin/keywords/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ isActive }),
  });
}

export function deleteKeyword(id) {
  return wfuFetch(`/admin/keywords/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export function addPhrasesToKeyword(id, phrases) {
  return wfuFetch(`/admin/keywords/${encodeURIComponent(id)}/phrases`, {
    method: 'POST',
    body: JSON.stringify({ phrases }),
  });
}

export function editPhraseInKeyword(id, oldPhrase, newPhrase) {
  return wfuFetch(`/admin/keywords/${encodeURIComponent(id)}/phrases`, {
    method: 'PATCH',
    body: JSON.stringify({ oldPhrase, newPhrase }),
  });
}

export function deletePhraseFromKeyword(id, phrase) {
  return wfuFetch(`/admin/keywords/${encodeURIComponent(id)}/phrases`, {
    method: 'DELETE',
    body: JSON.stringify({ phrase }),
  });
}
