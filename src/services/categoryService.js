import { mockCategories } from '../data/categories';

export async function fetchCategories() {
  const apiUrl = import.meta.env.VITE_API_URL?.trim();

  if (!apiUrl) {
    return mockCategories;
  }

  const baseUrl = apiUrl.replace(/\/+$/, '');
  const response = await fetch(`${baseUrl}/categories`);

  if (!response.ok) {
    throw new Error(`Failed to fetch categories (${response.status})`);
  }

  const data = await response.json();
  return Array.isArray(data) ? data : [];
}
