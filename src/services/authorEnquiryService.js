import { API_BASE_URL } from './apiClient';

export async function submitAuthorEnquiry(formData) {
  const response = await fetch(`${API_BASE_URL}/author-enquiries/submit`, {
    method: 'POST',
    body: formData,
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      data.message ||
      (Array.isArray(data.errors) && data.errors[0]?.message) ||
      `Submission failed (${response.status})`;
    throw new Error(message);
  }

  return data.data || data;
}

export async function listAuthorEnquiries(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });
  const qs = query.toString();

  const response = await fetch(
    `${API_BASE_URL}/author-enquiries/admin/list${qs ? `?${qs}` : ''}`,
    {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to load enquiries (${response.status})`);
  }
  return data.data || data;
}

export async function getAuthorEnquiryDetails(id) {
  const response = await fetch(
    `${API_BASE_URL}/author-enquiries/admin/details/${encodeURIComponent(id)}`,
    {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to load details (${response.status})`);
  }
  return data.data?.enquiry || data.data || data;
}

export async function approveAuthorEnquiry(id, password) {
  const response = await fetch(
    `${API_BASE_URL}/author-enquiries/admin/approve/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ password }),
    }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to approve enquiry (${response.status})`);
  }
  return data.data || data;
}

export async function rejectAuthorEnquiry(id, rejectionReason) {
  const response = await fetch(
    `${API_BASE_URL}/author-enquiries/admin/reject/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ rejectionReason }),
    }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to reject enquiry (${response.status})`);
  }
  return data.data || data;
}
