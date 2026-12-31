export const ROLE_CONFIG = {
  admin: {
    title: 'Admin',
    basePath: '/admin',
    loginPath: '/admin/login',
    navItems: [
      { label: 'Dashboard', to: '/admin/dashboard', icon: 'dashboard' },
      { label: 'User Management', to: '/admin/users', icon: 'users' },
      { label: 'Inactive Users', to: '/admin/inactive-users', icon: 'users' },
      { label: 'Categories', to: '/admin/categories', icon: 'category' },
      { label: 'Subcategories', to: '/admin/subcategories', icon: 'category' },
      { label: 'Blogs', to: '/admin/blogs', icon: 'blog' },
      { label: 'Draft Blogs', to: '/admin/draft-blogs', icon: 'blog' },
      { label: 'Blog Enquiry', to: '/admin/blog-enquiry', icon: 'blog' },
      { label: 'Author Management', to: '/admin/user-enquiry', icon: 'enquiry' },
    ],
  },
  seo_manager: {
    title: 'Editor (SEO)',
    basePath: '/seo-manager',
    loginPath: '/seo-manager/login',
    navItems: [
      { label: 'Dashboard', to: '/seo-manager/dashboard', icon: 'dashboard' },
      { label: 'All Blogs', to: '/seo-manager/blogs', icon: 'blog' },
      { label: 'Draft Blogs', to: '/seo-manager/draft-blogs', icon: 'blog' },
      { label: 'Post Blog', to: '/seo-manager/post-blog', icon: 'edit' },
      { label: 'Page Metadata', to: '/seo-manager/metadata', icon: 'meta' },
    ],
  },
  author: {
    title: 'Author',
    basePath: '/author',
    loginPath: '/author/login',
    navItems: [
      { label: 'Dashboard', to: '/author/dashboard', icon: 'dashboard' },
      { label: 'My Blogs', to: '/author/blogs', icon: 'blog' },
      { label: 'Draft Blogs', to: '/author/draft-blogs', icon: 'blog' },
      { label: 'Submit Blog', to: '/author/submit-blog', icon: 'edit' },
    ],
  },
};
