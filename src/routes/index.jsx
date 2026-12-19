import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import SuperAdminLayout from '../layouts/SuperAdminLayout';
import RoleLayout from '../layouts/RoleLayout';
import Home from '../pages/Home';
import AboutUs from '../pages/AboutUs';
import SubmitBlog from '../pages/SubmitBlog';
import BlogDetail from '../pages/BlogDetail';
import NotFound from '../pages/NotFound';
import SuperAdminDashboard from '../pages/admin/SuperAdminDashboard';
import UserManagement from '../pages/admin/UserManagement';
import BlogManagement from '../pages/admin/BlogManagement';
import AdminCategories from '../pages/admin/AdminCategories';
import AdminBlogEnquiry from '../pages/admin/AdminBlogEnquiry';
import AdminUserEnquiry from '../pages/admin/AdminUserEnquiry';
import ProfilePage from '../pages/admin/ProfilePage';
import RoleLogin from '../pages/role/RoleLogin';
import AuthorLogin from '../pages/role/AuthorLogin';
import RoleDashboard from '../pages/role/RoleDashboard';
import EditorBlogs from '../pages/role/EditorBlogs';
import EditorMetadata from '../pages/role/EditorMetadata';
import AuthorBlogs from '../pages/role/AuthorBlogs';
import BlogForm from '../components/submit-blog/BlogForm';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/submit-blog" element={<SubmitBlog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/login" element={<RoleLogin />} />
        <Route path="/supper-admin/login" element={<RoleLogin />} />
        <Route path="/admin/login" element={<RoleLogin />} />
        <Route path="/seo-manager/login" element={<RoleLogin />} />
        <Route path="/author/login" element={<AuthorLogin />} />

        <Route path="/supper-admin" element={<SuperAdminLayout />}>
          <Route index element={<Navigate to="/supper-admin/dashboard" replace />} />
          <Route path="dashboard" element={<SuperAdminDashboard />} />
          <Route path="users" element={<UserManagement isSuperAdmin />} />
          <Route path="blogs" element={<BlogManagement canDelete />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="blog-enquiry" element={<AdminBlogEnquiry />} />
          <Route path="user-enquiry" element={<AdminUserEnquiry />} />
          <Route path="profile" element={<ProfilePage role="super_admin" />} />
        </Route>

        <Route path="/admin" element={<RoleLayout role="admin" />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route
            path="dashboard"
            element={
              <RoleDashboard
                role="admin"
                roleTitle="Admin"
                description="Manage users, categories, blogs, and enquiries."
              />
            }
          />
          <Route path="users" element={<UserManagement />} />
          <Route path="blogs" element={<BlogManagement canDelete />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="blog-enquiry" element={<AdminBlogEnquiry />} />
          <Route path="user-enquiry" element={<AdminUserEnquiry />} />
          <Route path="profile" element={<ProfilePage role="super_admin" />} />
        </Route>

        <Route path="/seo-manager" element={<RoleLayout role="seo_manager" />}>
          <Route index element={<Navigate to="/seo-manager/dashboard" replace />} />
          <Route
            path="dashboard"
            element={
              <RoleDashboard
                role="seo_manager"
                roleTitle="Editor (SEO)"
                description="Post blogs, update others' blogs, and manage page metadata."
              />
            }
          />
          <Route path="blogs" element={<BlogManagement canDelete={false} />} />
          <Route path="post-blog" element={<BlogForm />} />
          <Route path="metadata" element={<EditorMetadata />} />
          <Route path="profile" element={<ProfilePage role="seo_manager" />} />
        </Route>

        <Route path="/author" element={<RoleLayout role="author" />}>
          <Route index element={<Navigate to="/author/dashboard" replace />} />
          <Route
            path="dashboard"
            element={
              <RoleDashboard
                role="author"
                roleTitle="Author"
                description="Submit new blogs and edit your own submissions."
              />
            }
          />
          <Route path="blogs" element={<BlogManagement canDelete={false} />} />
          <Route path="submit-blog" element={<BlogForm />} />
          <Route path="profile" element={<ProfilePage role="author" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
