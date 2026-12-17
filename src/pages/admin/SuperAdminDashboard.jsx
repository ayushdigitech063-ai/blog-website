import { useEffect, useState } from 'react';
import { FaEnvelopeOpenText, FaFolderOpen, FaUsers } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { getAdminCategories } from '../../services/categoryService';

export default function SuperAdminDashboard() {
  const [totalCategories, setTotalCategories] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadStats() {
      try {
        const categories = await getAdminCategories();
        if (active) {
          setTotalCategories(Array.isArray(categories) ? categories.length : 0);
        }
      } catch {
        // Keep 0 if request fails
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    loadStats();
    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      label: 'Total Categories',
      value: loading ? '...' : totalCategories,
      icon: FaFolderOpen,
      to: '/admin/categories',
      linkText: 'Manage Categories',
    },
    {
      label: 'Total Blogs',
      value: 0,
      icon: FaEnvelopeOpenText,
      to: '/admin/blog-enquiry',
      linkText: 'View Blog Enquiries',
    },
    {
      label: 'Total Users',
      value: 0,
      icon: FaUsers,
      to: '/admin/user-enquiry',
      linkText: 'View User Enquiries',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <h2 className="text-[length:var(--text-section)] font-bold text-navy">
          Overview
        </h2>
        <p className="mt-1 text-[length:var(--text-small)] text-muted">
          Quick summary of categories, blogs, and users across BlogSphere.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex flex-col justify-between rounded-xl border border-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[length:var(--text-small)] font-medium text-muted">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-[length:var(--text-page-mobile)] font-bold text-navy sm:text-[length:var(--text-page)]">
                    {stat.value}
                  </p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-5 border-t border-border pt-4">
                <Link
                  to={stat.to}
                  className="text-[length:var(--text-small)] font-semibold text-primary transition-colors hover:text-primary-light"
                >
                  {stat.linkText} →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
