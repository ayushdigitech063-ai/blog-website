import { mockCategories } from '../data/categories';

export function useCategories() {
  return {
    categories: mockCategories,
    loading: false,
    error: null,
  };
}
