import { useEffect, useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import CreateCategoryModal from '../../components/admin/CreateCategoryModal';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import { getAdminCategories } from '../../services/categoryService';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const parentOptions = categories.filter((cat) => !cat.parentCategory);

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
            onClick={() => setIsModalOpen(true)}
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
                  <th className="px-4 py-3 font-semibold">Description</th>
                  {/* <th className="px-4 py-3 font-semibold">Parent</th> */}
                  <th className="px-4 py-3 font-semibold">Navbar</th>
                  <th className="px-4 py-3 font-semibold">Order</th>
                  <th className="px-4 py-3 font-semibold">Subcategories</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {categories.map((cat) => (
                  <tr key={cat._id} className="hover:bg-background/60">
                    <td className="px-4 py-3 font-semibold text-navy">{cat.name}</td>
                    <td className="px-4 py-3 text-muted">{cat.slug}</td>
                    <td className="max-w-xs truncate px-4 py-3 text-muted" title={cat.description}>
                      {cat.description || '—'}
                    </td>
                    {/* <td className="px-4 py-3 text-muted">
                      {cat.parentCategory ? String(cat.parentCategory) : '—'}
                    </td> */}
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
                    <td className="px-4 py-3 text-navy">{cat.navbarOrder ?? '—'}</td>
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
                    <td className="px-4 py-3 text-muted">
                      {cat.createdAt ? new Date(cat.createdAt).toLocaleDateString() : '—'}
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
        parentOptions={parentOptions}
        onCreated={loadCategories}
      />
    </>
  );
}
