import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaEdit, FaGlobe, FaPlus } from 'react-icons/fa';
import AddPageMetaModal from '../../components/role/AddPageMetaModal';
import Loader from '../../components/ui/Loader';
import { listAllPageSeo, upsertPageSeo } from '../../services/pageSeoService';

export default function EditorMetadata() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [editingPage, setEditingPage] = useState(null);

  const loadPageSeo = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await listAllPageSeo();
      const list = Array.isArray(data)
        ? data
        : data.pages || data.items || data.seoList || [];
      setPages(list);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load page metadata';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPageSeo();
  }, [loadPageSeo]);

  const handleAddPageMeta = async (payload) => {
    try {
      await upsertPageSeo(payload);
      toast.success('Page metadata saved successfully');
      setAddOpen(false);
      setEditingPage(null);
      await loadPageSeo();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save metadata');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-dark-navy">
            <FaGlobe className="text-primary" />
            Page Metadata
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            View SEO metadata configured across public pages.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary/90"
        >
          <FaPlus className="text-xs" />
          Add Page Meta
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader text="Loading page metadata..." />
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      ) : pages.length === 0 ? (
        <div className="rounded-xl border border-border bg-white p-10 text-center text-sm text-text-secondary">
          No page metadata found.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-background text-xs font-semibold uppercase tracking-wider text-text-secondary">
                <tr>
                  <th className="px-6 py-3.5">Page</th>
                  <th className="px-6 py-3.5">Meta Title</th>
                  <th className="px-6 py-3.5">Meta Description</th>
                  <th className="px-6 py-3.5">Focus Keyword</th>
                  <th className="px-6 py-3.5">Secondary Keywords</th>
                  <th className="px-6 py-3.5">Updated</th>
                  <th className="px-6 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pages.map((item) => {
                  const seo = item.seoMeta || {};
                  return (
                    <tr key={item._id || item.slug || item.pageName} className="hover:bg-background/60">
                      <td className="px-6 py-4 font-semibold capitalize text-dark-navy">
                        {item.pageName || item.slug || '-'}
                      </td>
                      <td className="px-6 py-4 text-dark-navy">
                        {seo.metaTitle || '-'}
                      </td>
                      <td className="max-w-md px-6 py-4 text-text-secondary">
                        <p className="line-clamp-2">{seo.metaDescription || '-'}</p>
                      </td>
                      <td className="px-6 py-4 text-text-secondary">
                        {seo.focusKeyword || '-'}
                      </td>
                      <td className="px-6 py-4 text-text-secondary">
                        {Array.isArray(seo.secondaryKeywords) &&
                        seo.secondaryKeywords.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {seo.secondaryKeywords.map((kw, idx) => (
                              <span
                                key={idx}
                                className="rounded-full bg-light-blue px-2 py-0.5 text-xs font-medium text-primary"
                              >
                                {kw}
                              </span>
                            ))}
                          </div>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="px-6 py-4 text-text-secondary">
                        {item.updatedAt
                          ? new Date(item.updatedAt).toLocaleDateString()
                          : '-'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setEditingPage(item)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-semibold text-dark-navy transition-colors hover:border-primary hover:text-primary"
                        >
                          <FaEdit />
                          Edit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(addOpen || editingPage) && (
        <AddPageMetaModal
          initialData={editingPage}
          onClose={() => {
            setAddOpen(false);
            setEditingPage(null);
          }}
          onSave={handleAddPageMeta}
        />
      )}
    </div>
  );
}
