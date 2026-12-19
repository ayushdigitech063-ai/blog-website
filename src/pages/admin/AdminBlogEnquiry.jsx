import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaEye, FaSearch } from 'react-icons/fa';
import BlogEnquiryModal from '../../components/admin/BlogEnquiryModal';
import Loader from '../../components/ui/Loader';
import { listGuestBlogEnquiries } from '../../services/guestBlogService';

export default function AdminBlogEnquiry() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const loadEnquiries = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await listGuestBlogEnquiries({
        ...(statusFilter ? { status: statusFilter } : {}),
        ...(search.trim() ? { search: search.trim() } : {}),
      });
      const list = Array.isArray(data)
        ? data
        : data.enquiries || data.blogs || data.items || [];
      setEnquiries(list);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load blog enquiries';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  return (
    <>
      <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[length:var(--text-section)] font-bold text-navy">
              Blog Enquiries
            </h2>
            <p className="mt-1 text-[length:var(--text-small)] text-muted">
              Review, approve, or reject guest blog submissions ({enquiries.length})
            </p>
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <FaSearch
              className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by author, email, or title..."
              className="w-full rounded-lg border border-border bg-background py-2 pl-10 pr-4 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-border bg-background px-3.5 py-2 text-[length:var(--text-small)] text-navy focus:border-primary focus:bg-white focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {loading && (
          <div className="flex justify-center py-8">
            <Loader text="Loading blog enquiries..." />
          </div>
        )}

        {!loading && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[length:var(--text-small)] text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && enquiries.length === 0 && (
          <p className="py-8 text-center text-[length:var(--text-small)] text-muted">
            No blog enquiries found.
          </p>
        )}

        {!loading && !error && enquiries.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[length:var(--text-small)]">
              <thead>
                <tr className="border-b border-border bg-background text-navy">
                  <th className="px-4 py-3 font-semibold">Author</th>
                  <th className="px-4 py-3 font-semibold">Email</th>
                  <th className="px-4 py-3 font-semibold">Title / Summary</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Submitted</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {enquiries.map((item) => (
                  <tr key={item._id} className="hover:bg-background/60">
                    <td className="px-4 py-3 font-semibold text-navy">{item.name}</td>
                    <td className="px-4 py-3 text-muted">{item.email}</td>
                    <td className="max-w-xs truncate px-4 py-3 text-navy">
                      {item.title || item.seoTitle || item.shortDescription || '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 font-medium capitalize ${
                          item.status === 'approved'
                            ? 'bg-primary/10 text-primary'
                            : item.status === 'rejected'
                              ? 'bg-red-50 text-red-600'
                              : 'bg-light-blue text-primary'
                        }`}
                      >
                        {item.status || 'pending'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSelectedId(item._id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 py-1 text-navy transition-colors hover:border-primary hover:text-primary"
                      >
                        <FaEye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Review</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <BlogEnquiryModal
        isOpen={Boolean(selectedId)}
        onClose={() => setSelectedId(null)}
        enquiryId={selectedId}
        onUpdated={loadEnquiries}
      />
    </>
  );
}
