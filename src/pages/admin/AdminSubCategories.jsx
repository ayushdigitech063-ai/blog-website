import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaEdit, FaFolderOpen, FaPlus, FaTrash } from 'react-icons/fa';
import SubCategoryModal from '../../components/admin/SubCategoryModal';
import Loader from '../../components/ui/Loader';
import { getAdminCategories } from '../../services/categoryService';
import {
  deleteSubCategory,
  getAdminSubCategories,
  toggleSubCategoryStatus,
} from '../../services/subCategoryService';
import { toggleSubCategoryStatusSchema } from '../../validations/subCategorySchema';

export default function AdminSubCategories({ isSuperAdmin = false }) {
  const [subCategories, setSubCategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const [subsData, catsData] = await Promise.all([
        getAdminSubCategories({
          ...(categoryFilter ? { category: categoryFilter } : {}),
          ...(statusFilter ? { isActive: statusFilter } : {}),
        }),
        getAdminCategories().catch(() => []),
      ]);
      const subsList = Array.isArray(subsData)
        ? subsData
        : subsData?.subCategories || subsData?.items || [];
      const catsList = Array.isArray(catsData)
        ? catsData
        : catsData?.categories || catsData?.items || [];
      setSubCategories(subsList);
      setCategories(catsList);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load subcategories';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, statusFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleToggleStatus = async (sub) => {
    const parsed = toggleSubCategoryStatusSchema.safeParse({
      isActive: !sub.isActive,
    });
    if (!parsed.success) return;

    try {
      await toggleSubCategoryStatus(sub._id, parsed.data.isActive);
      toast.success(
        `${sub.name} ${parsed.data.isActive ? 'activated' : 'deactivated'}`
      );
      await loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  const handleDelete = async (sub) => {
    if (!window.confirm(`Delete subcategory "${sub.name}"?`)) return;
    try {
      await deleteSubCategory(sub._id);
      toast.success(`${sub.name} deleted successfully`);
      await loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete subcategory');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-dark-navy">
            <FaFolderOpen className="text-primary" />
            Subcategories
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage blog subcategories ({subCategories.length})
          </p>
        </div>

        {isSuperAdmin && (
          <button
            type="button"
            onClick={() => {
              setEditingSub(null);
              setModalOpen(true);
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90"
          >
            <FaPlus className="text-xs" />
            Add Subcategory
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
        >
          <option value="">All Statuses</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader text="Loading subcategories..." />
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      ) : subCategories.length === 0 ? (
        <div className="rounded-xl border border-border bg-white p-10 text-center text-sm text-text-secondary">
          No subcategories found.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-background text-xs font-semibold uppercase tracking-wider text-text-secondary">
                <tr>
                  <th className="px-6 py-3.5">Subcategory</th>
                  <th className="px-6 py-3.5">Parent Category</th>
                  <th className="px-6 py-3.5">Status</th>
                  {isSuperAdmin && <th className="px-6 py-3.5 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {subCategories.map((sub) => (
                  <tr key={sub._id} className="hover:bg-background/60">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-dark-navy">{sub.name}</p>
                      {sub.description && (
                        <p className="mt-0.5 line-clamp-1 text-xs text-text-secondary">
                          {sub.description}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-text-secondary">
                      {sub.category?.name || '-'}
                    </td>
                    <td className="px-6 py-4">
                      {isSuperAdmin ? (
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(sub)}
                          className={`inline-flex cursor-pointer rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            sub.isActive !== false
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {sub.isActive !== false ? 'Active' : 'Inactive'}
                        </button>
                      ) : (
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            sub.isActive !== false
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {sub.isActive !== false ? 'Active' : 'Inactive'}
                        </span>
                      )}
                    </td>
                    {isSuperAdmin && (
                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingSub(sub);
                              setModalOpen(true);
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-dark-navy hover:border-primary hover:text-primary"
                          >
                            <FaEdit />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(sub)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                          >
                            <FaTrash />
                            Delete
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <SubCategoryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        subCategory={editingSub}
        categories={categories}
        onSaved={loadData}
      />
    </div>
  );
}
