export const ROLE_CONFIG = {
  admin: {
    title: 'Admin',
    basePath: '/role/admin',
    navItems: [
      { label: 'Dashboard', to: '/role/admin/dashboard', icon: 'dashboard' },
      { label: 'Assign Editors', to: '/role/admin/assign-editors', icon: 'users' },
      { label: 'Categories', to: '/role/admin/categories', icon: 'category' },
      { label: 'Blog Enquiry', to: '/role/admin/blog-enquiry', icon: 'blog' },
      { label: 'User Enquiry', to: '/role/admin/user-enquiry', icon: 'enquiry' },
    ],
  },
  editor: {
    title: 'Editor',
    basePath: '/role/editor',
    navItems: [
      { label: 'Dashboard', to: '/role/editor/dashboard', icon: 'dashboard' },
      { label: 'All Blogs', to: '/role/editor/blogs', icon: 'blog' },
      { label: 'Post Blog', to: '/role/editor/post-blog', icon: 'edit' },
      { label: 'Page Metadata', to: '/role/editor/metadata', icon: 'meta' },
    ],
  },
  author: {
    title: 'Author',
    basePath: '/role/author',
    navItems: [
      { label: 'Dashboard', to: '/role/author/dashboard', icon: 'dashboard' },
      { label: 'My Blogs', to: '/role/author/blogs', icon: 'blog' },
      { label: 'Submit Blog', to: '/role/author/submit-blog', icon: 'edit' },
    ],
  },
};
