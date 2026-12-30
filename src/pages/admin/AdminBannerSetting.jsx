import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaEdit, FaImage, FaPlus } from 'react-icons/fa';
import BannerModal from '../../components/admin/BannerModal';
import Loader from '../../components/ui/Loader';
import { listAdminBanners } from '../../services/bannerService';

export default function AdminBannerSetting() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);

  const loadBanners = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await listAdminBanners();
      const list = Array.isArray(data)
        ? data
        : data?.banners || data?.items || [];
      setBanners(list);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load banners';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBanners();
  }, [loadBanners]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-dark-navy">
            <FaImage className="text-primary" />
            Banner Setting
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage hero banners across website pages.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingBanner(null);
            setModalOpen(true);
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90"
        >
          <FaPlus className="text-xs" />
          Add / Update Banner
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader text="Loading banners..." />
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      ) : banners.length === 0 ? (
        <div className="rounded-xl border border-border bg-white p-10 text-center text-sm text-text-secondary">
          No banners configured yet.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-background text-xs font-semibold uppercase tracking-wider text-text-secondary">
                <tr>
                  <th className="px-6 py-3.5">Page</th>
                  <th className="px-6 py-3.5">Title</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {banners.map((item) => (
                  <tr key={item._id || item.page} className="hover:bg-background/60">
                    <td className="px-6 py-4 font-semibold capitalize text-dark-navy">
                      {String(item.page || '').replace(/_/g, ' ')}
                    </td>
                    <td className="px-6 py-4 text-dark-navy">
                      <p className="font-medium">{item.title || '-'}</p>
                      {item.subtitle && (
                        <p className="mt-0.5 line-clamp-1 max-w-md text-xs text-text-secondary">
                          {item.subtitle}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.isActive !== false
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.isActive !== false ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingBanner(item);
                          setModalOpen(true);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-semibold text-dark-navy hover:border-primary hover:text-primary"
                      >
                        <FaEdit />
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <BannerModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        banner={editingBanner}
        onSaved={loadBanners}
      />
    </div>
  );
}
