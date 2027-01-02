import { useEffect, useState } from 'react';
import {
  FaArrowRight,
  FaEnvelopeOpenText,
  FaFileAlt,
  FaFolderOpen,
  FaUsers,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Loader from '../../components/ui/Loader';
import { listAdminBlogs } from '../../services/blogService';
import { getAdminCategories } from '../../services/categoryService';
import { listGuestBlogEnquiries } from '../../services/guestBlogService';
import { listUsers } from '../../services/userService';

export default function SuperAdminDashboard() {
  const [counts, setCounts] = useState({
    categories: 0,
    blogs: 0,
    users: 0,
    enquiries: 0,
  });
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadStats() {
      const [catsRes, blogsRes, usersRes, enquiriesRes] = await Promise.allSettled([
        getAdminCategories(),
        listAdminBlogs({ limit: 5 }),
        listUsers({ limit: 1 }),
        listGuestBlogEnquiries({ limit: 1 }),
      ]);

      if (!active) return;

      const cats = catsRes.status === 'fulfilled' && Array.isArray(catsRes.value) ? catsRes.value : [];
      const blogsData = blogsRes.status === 'fulfilled' ? blogsRes.value : [];
      const blogsList = Array.isArray(blogsData)
        ? blogsData
        : blogsData?.blogs || blogsData?.items || [];
      const usersData = usersRes.status === 'fulfilled' ? usersRes.value : [];
      const usersList = Array.isArray(usersData)
        ? usersData
        : usersData?.users || usersData?.items || [];
      const enqData = enquiriesRes.status === 'fulfilled' ? enquiriesRes.value : [];
      const enqList = Array.isArray(enqData)
        ? enqData
        : enqData?.enquiries || enqData?.items || [];

      setCounts({
        categories: cats.length,
        blogs: blogsData?.total ?? blogsList.length,
        users: usersData?.total ?? usersList.length,
        enquiries: enqData?.total ?? enqList.length,
      });
      setRecentBlogs(blogsList.slice(0, 5));
      setLoading(false);
    }

    loadStats();
    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      label: 'Total Categories',
      value: counts.categories,
      icon: FaFolderOpen,
      to: '/supper-admin/categories',
      linkText: 'Manage Categories',
    },
    {
      label: 'Total Blogs',
      value: counts.blogs,
      icon: FaFileAlt,
      to: '/supper-admin/blogs',
      linkText: 'Manage Blogs',
    },
    {
      label: 'Total Users',
      value: counts.users,
      icon: FaUsers,
      to: '/supper-admin/users',
      linkText: 'Manage Users',
    },
    {
      label: 'Blog Enquiries',
      value: counts.enquiries,
      icon: FaEnvelopeOpenText,
      to: '/supper-admin/blog-enquiry',
      linkText: 'Review Enquiries',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
        <h2 className="text-[length:var(--text-section)] font-bold text-navy">
          Super Admin Overview
        </h2>
        <p className="mt-1 text-[length:var(--text-small)] text-muted">
          Complete platform summary across categories, blogs, users, and guest enquiries.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center rounded-2xl border border-border bg-white py-12 shadow-sm">
          <Loader text="Loading dashboard..." />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[length:var(--text-small)] font-medium text-muted">
                        {stat.label}
                      </p>
                      <p className="mt-2 text-[length:var(--text-page-mobile)] font-bold text-navy">
                        {stat.value}
                      </p>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-5 border-t border-border pt-3">
                    <Link
                      to={stat.to}
                      className="inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-semibold text-primary transition-colors hover:text-navy"
                    >
                      <span>{stat.linkText}</span>
                      <FaArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[length:var(--text-card)] font-bold text-navy">
                Recent Blogs
              </h3>
              <Link
                to="/supper-admin/blogs"
                className="text-[length:var(--text-small)] font-semibold text-primary hover:underline"
              >
                View All →
              </Link>
            </div>
            {recentBlogs.length === 0 ? (
              <p className="py-4 text-[length:var(--text-small)] text-muted">
                No blogs found yet.
              </p>
            ) : (
              <div className="divide-y divide-border">
                {recentBlogs.map((blog) => (
                  <Link
                    key={blog._id}
                    to={`/blog/${blog.slug || blog._id}`}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-[length:var(--text-small)] transition-colors hover:bg-background/60"
                  >
                    <span className="font-semibold text-navy hover:text-primary">
                      {blog.title || blog.seoTitle || 'Untitled'}
                    </span>
                    <span className="rounded-full bg-light-blue px-2.5 py-0.5 font-medium capitalize text-primary">
                      {blog.status || 'draft'}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
