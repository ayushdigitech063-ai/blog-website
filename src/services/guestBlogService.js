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

  const response = await fetch(`${API_BASE_URL}/guest-blogs/editor-image`, {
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
