import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaEdit, FaPlus, FaSearch, FaTrashAlt } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthorSubmitBlog from '../role/AuthorSubmitBlog';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import { listAdminBlogs, softDeleteBlog } from '../../services/blogService';

export default function BlogManagement({ canDelete = false, onlyDrafts = false }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState(onlyDrafts ? 'draft' : '');
  const [deletingId, setDeletingId] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editBlogId, setEditBlogId] = useState(null);

  const loadBlogs = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const activeStatus = onlyDrafts ? 'draft' : statusFilter;
      const data = await listAdminBlogs({
        ...(activeStatus ? { status: activeStatus } : {}),
        ...(search.trim() ? { search: search.trim() } : {}),
      });
      const list = Array.isArray(data) ? data : data.blogs || data.items || [];
      setBlogs(list);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load blogs';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [onlyDrafts, statusFilter, search]);

  useEffect(() => {
    loadBlogs();
  }, [loadBlogs]);

  const handleSoftDelete = async (blog) => {
    try {
      setDeletingId(blog._id);
      await softDeleteBlog(blog._id);
      toast.success('Blog soft deleted successfully');
      await loadBlogs();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete blog');
    } finally {
      setDeletingId(null);
    }
  };

  if (modalOpen) {
    return (
      <AuthorSubmitBlog
        blogId={editBlogId}
        onCancel={() => {
          setModalOpen(false);
          setEditBlogId(null);
        }}
        onSaved={() => {
          setModalOpen(false);
          setEditBlogId(null);
          loadBlogs();
        }}
      />
    );
  }

  return (
    <>
      <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[length:var(--text-section)] font-bold text-navy">
              Blog Management
            </h2>
            <p className="mt-1 text-[length:var(--text-small)] text-muted">
              Create, update, and manage published or draft blogs ({blogs.length})
            </p>
          </div>

          <Button
            type="button"
            variant="primary"
            onClick={() => {
              if (pathname.startsWith('/author')) {
                navigate('/author/submit-blog');
                return;
              }
              if (pathname.startsWith('/seo-manager')) {
                navigate('/seo-manager/post-blog');
                return;
              }
              setEditBlogId(null);
              setModalOpen(true);
            }}
            className="rounded-full"
          >
            <FaPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Post Blog</span>
          </Button>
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
              placeholder="Search by title..."
              className="w-full rounded-lg border border-border bg-background py-2 pl-10 pr-4 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:bg-white focus:outline-none"
            />
          </div>

          {!onlyDrafts && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-border bg-background px-3.5 py-2 text-[length:var(--text-small)] text-navy focus:border-primary focus:bg-white focus:outline-none"
            >
              <option value="">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          )}
        </div>

        {loading && (
          <div className="flex justify-center py-8">
            <Loader text="Loading blogs..." />
          </div>
        )}

        {!loading && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[length:var(--text-small)] text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && blogs.length === 0 && (
          <p className="py-8 text-center text-[length:var(--text-small)] text-muted">
            No blogs found.
          </p>
        )}

        {!loading && !error && blogs.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[length:var(--text-small)]">
              <thead>
                <tr className="border-b border-border bg-background text-navy">
                  <th className="px-4 py-3 font-semibold">Title</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {blogs.map((blog) => (
                  <tr
                    key={blog._id}
                    className={`hover:bg-background/60 ${
                      blog.isDeleted ? 'opacity-50 blur-[1px]' : ''
                    }`}
                  >
                    <td className="max-w-xs truncate px-4 py-3 font-semibold text-navy">
                      {blog.title || blog.seoTitle || 'Untitled'}
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {blog.categories?.[0]?.category?.name || '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 font-medium capitalize ${
                          blog.status === 'published'
                            ? 'bg-primary/10 text-primary'
                            : 'bg-background text-muted'
                        }`}
                      >
                        {blog.status || 'draft'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {blog.createdAt
                        ? new Date(blog.createdAt).toLocaleDateString()
                        : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditBlogId(blog._id);
                            setModalOpen(true);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-navy transition-colors hover:border-primary hover:text-primary"
                        >
                          <FaEdit className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                        {canDelete && (
                          <button
                            type="button"
                            disabled={deletingId === blog._id}
                            onClick={() => handleSoftDelete(blog)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-red-600 transition-colors hover:bg-red-100 disabled:opacity-60"
                          >
                            {deletingId === blog._id ? (
                              <Loader size="sm" />
                            ) : (
                              <FaTrashAlt className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>Soft Delete</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </>
  );
}
