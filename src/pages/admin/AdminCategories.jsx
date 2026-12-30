import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import CreateCategoryModal from '../../components/admin/CreateCategoryModal';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import {
  deleteCategory,
  getAdminCategories,
} from '../../services/categoryService';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  async function loadCategories() {
    try {
      setLoading(true);
      setError('');
      const data = await getAdminCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load categories');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  const handleDelete = async (cat) => {
    try {
      setDeletingId(cat._id);
      await deleteCategory(cat._id);
      toast.success('Category deleted successfully');
      await loadCategories();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete category');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[length:var(--text-section)] font-bold text-navy">
              Categories
            </h2>
            <p className="mt-1 text-[length:var(--text-small)] text-muted">
              All categories fetched from backend ({categories.length})
            </p>
          </div>

          <Button
            type="button"
            variant="primary"
            onClick={() => {
              setEditCategory(null);
              setIsModalOpen(true);
            }}
            className="rounded-full"
          >
            <FaPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Create Category</span>
          </Button>
        </div>

        {loading && (
          <div className="flex justify-center py-8">
            <Loader text="Loading categories..." />
          </div>
        )}

        {!loading && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[length:var(--text-small)] text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && categories.length === 0 && (
          <p className="py-8 text-center text-[length:var(--text-small)] text-muted">
            No categories found.
          </p>
        )}

        {!loading && !error && categories.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[length:var(--text-small)]">
              <thead>
                <tr className="border-b border-border bg-background text-navy">
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Slug</th>
                  <th className="px-4 py-3 font-semibold">Navbar</th>
                  <th className="px-4 py-3 font-semibold">Order</th>
                  <th className="px-4 py-3 font-semibold">Subcategories</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {categories.map((cat) => (
                    <tr key={cat._id} className="hover:bg-background/60">
                      <td className="px-4 py-3 font-semibold text-navy">{cat.name}</td>
                      <td className="px-4 py-3 text-muted">{cat.slug}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 font-medium ${
                            cat.showInNavbar
                              ? 'bg-primary/10 text-primary'
                              : 'bg-background text-muted'
                          }`}
                        >
                          {cat.showInNavbar ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-navy">
                        {cat.showInNavbar ? (cat.navbarOrder ?? '—') : '—'}
                      </td>
                      <td className="px-4 py-3 text-navy">
                        {cat.subCategories?.length ?? cat.subcategories?.length ?? 0}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 font-medium ${
                            cat.isActive
                              ? 'bg-primary/10 text-primary'
                              : 'bg-red-50 text-red-600'
                          }`}
                        >
                          {cat.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditCategory(cat);
                              setIsModalOpen(true);
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-navy transition-colors hover:border-primary hover:text-primary"
                          >
                            <FaEdit className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === cat._id}
                            onClick={() => handleDelete(cat)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-red-600 transition-colors hover:bg-red-100 disabled:opacity-60"
                          >
                            {deletingId === cat._id ? (
                              <Loader size="sm" />
                            ) : (
                              <FaTrash className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <CreateCategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        category={editCategory}
        onCreated={loadCategories}
      />
    </>
  );
}
