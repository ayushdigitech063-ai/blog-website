import { API_BASE_URL } from './apiClient';

export async function submitGuestBlog(formData) {
  const response = await fetch(`${API_BASE_URL}/guest-blogs/submit`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Failed to submit blog (${response.status})`);
  }

  return data.data || data;
}

export async function uploadEditorImage(blob, filename = 'editor-image.png') {
  const formData = new FormData();
  formData.append('image', blob, filename);

  const response = await fetch(`${API_BASE_URL}/upload/editor-image`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Image upload failed (${response.status})`);
  }

  return data.data?.url || data.url;
}

export async function listGuestBlogEnquiries(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });
  const qs = query.toString();
  const response = await fetch(
    `${API_BASE_URL}/guest-blogs/admin/list${qs ? `?${qs}` : ''}`,
    {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch blog enquiries (${response.status})`);
  }
  return data.data || data;
}

export async function getGuestBlogEnquiryById(id) {
  const response = await fetch(`${API_BASE_URL}/guest-blogs/admin/details/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to fetch enquiry details (${response.status})`);
  }
  return data.data?.enquiry || data.data || data;
}

export async function approveGuestBlogEnquiry(id, formData) {
  const isFormData = formData instanceof FormData;
  const response = await fetch(`${API_BASE_URL}/guest-blogs/admin/approve/${id}`, {
    method: 'PATCH',
    credentials: 'include',
    ...(isFormData
      ? { body: formData }
      : {
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData || {}),
        }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to approve enquiry (${response.status})`);
  }
  return data.data || data;
}

export async function rejectGuestBlogEnquiry(id, payload = {}) {
  const response = await fetch(`${API_BASE_URL}/guest-blogs/admin/reject/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to reject enquiry (${response.status})`);
  }
  return data.data || data;
}
