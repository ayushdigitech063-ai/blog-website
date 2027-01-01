import { useEffect, useState } from 'react';
import {
  FaArrowRight,
  FaEnvelopeOpenText,
  FaFileAlt,
  FaFolderOpen,
  FaSearch,
  FaUsers,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Loader from '../../components/ui/Loader';
import { listAdminBlogs } from '../../services/blogService';
import { getAdminCategories } from '../../services/categoryService';
import { listGuestBlogEnquiries } from '../../services/guestBlogService';
import { listUsers } from '../../services/userService';

export default function RoleDashboard({ role = 'author', roleTitle, description }) {
  const [counts, setCounts] = useState({
    blogs: 0,
    published: 0,
    draft: 0,
    categories: 0,
    users: 0,
    enquiries: 0,
  });
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadRoleStats() {
      setLoading(true);
      const requests = [listAdminBlogs({ limit: 5 })];
      if (role === 'admin') {
        requests.push(
          getAdminCategories(),
          listUsers({ limit: 1 }),
          listGuestBlogEnquiries({ limit: 1 })
        );
      }

      const results = await Promise.allSettled(requests);
      if (!active) return;

      const blogsData = results[0]?.status === 'fulfilled' ? results[0].value : [];
      const blogsList = Array.isArray(blogsData)
        ? blogsData
        : blogsData?.blogs || blogsData?.items || [];

      const publishedCount = blogsList.filter((b) => b.status === 'published').length;
      const draftCount = blogsList.filter((b) => b.status !== 'published').length;

      let categoriesCount = 0;
      let usersCount = 0;
      let enquiriesCount = 0;

      if (role === 'admin') {
        const cats = results[1]?.status === 'fulfilled' && Array.isArray(results[1].value) ? results[1].value : [];
        const usersData = results[2]?.status === 'fulfilled' ? results[2].value : [];
        const usersList = Array.isArray(usersData) ? usersData : usersData?.users || usersData?.items || [];
        const enqData = results[3]?.status === 'fulfilled' ? results[3].value : [];
        const enqList = Array.isArray(enqData) ? enqData : enqData?.enquiries || enqData?.items || [];

        categoriesCount = cats.length;
        usersCount = usersData?.total ?? usersList.length;
        enquiriesCount = enqData?.total ?? enqList.length;
      }

      setCounts({
        blogs: blogsData?.total ?? blogsList.length,
        published: publishedCount,
        draft: draftCount,
        categories: categoriesCount,
        users: usersCount,
        enquiries: enquiriesCount,
      });
      setRecentBlogs(blogsList.slice(0, 5));
      setLoading(false);
    }

    loadRoleStats();
    return () => {
      active = false;
    };
  }, [role]);

  const cardsByRole = {
    admin: [
      { label: 'Total Users', value: counts.users, icon: FaUsers, to: '/admin/users', linkText: 'Manage Users' },
      { label: 'Categories', value: counts.categories, icon: FaFolderOpen, to: '/admin/categories', linkText: 'Manage Categories' },
      { label: 'Total Blogs', value: counts.blogs, icon: FaFileAlt, to: '/admin/blogs', linkText: 'Manage Blogs' },
      { label: 'Blog Enquiries', value: counts.enquiries, icon: FaEnvelopeOpenText, to: '/admin/blog-enquiry', linkText: 'Review Enquiries' },
    ],
    seo_manager: [
      { label: 'Total Blogs', value: counts.blogs, icon: FaFileAlt, to: '/seo-manager/blogs', linkText: 'View All Blogs' },
      { label: 'Published', value: counts.published, icon: FaSearch, to: '/seo-manager/blogs', linkText: 'SEO & Blogs' },
      { label: 'Drafts', value: counts.draft, icon: FaEnvelopeOpenText, to: '/seo-manager/metadata', linkText: 'Page Metadata' },
    ],
    author: [
      { label: 'My Blogs', value: counts.blogs, icon: FaFileAlt, to: '/author/blogs', linkText: 'Manage My Blogs' },
      { label: 'Published', value: counts.published, icon: FaFileAlt, to: '/author/blogs', linkText: 'View Published' },
      { label: 'Drafts', value: counts.draft, icon: FaEnvelopeOpenText, to: '/author/submit-blog', linkText: 'Submit New Blog' },
    ],
  };

  const cards = cardsByRole[role] || cardsByRole.author;
  const blogsPath =
    role === 'admin'
      ? '/admin/blogs'
      : role === 'seo_manager'
        ? '/seo-manager/blogs'
        : '/author/blogs';

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
        <h2 className="text-[length:var(--text-section)] font-bold text-navy">
          {roleTitle} Overview
        </h2>
        <p className="mt-1 text-[length:var(--text-small)] text-muted">
          {description}
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center rounded-2xl border border-border bg-white py-12 shadow-sm">
          <Loader text="Loading dashboard..." />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cards.map((stat) => {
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
                to={blogsPath}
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
