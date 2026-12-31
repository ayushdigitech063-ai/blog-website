import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import SuperAdminLayout from '../layouts/SuperAdminLayout';
import RoleLayout from '../layouts/RoleLayout';
import Home from '../pages/Home';
import AboutUs from '../pages/AboutUs';
import WriteForUs from '../pages/WriteForUs';
import BecomeAnAuthor from '../pages/BecomeAnAuthor';
import OffersPage from '../pages/OffersPage';
import CategoryPage from '../pages/CategoryPage';
import SubcategoryPage from '../pages/SubcategoryPage';
import SubmitBlog from '../pages/SubmitBlog';
import BlogDetail from '../pages/BlogDetail';
import AuthorProfilePage from '../pages/AuthorProfilePage';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import TermsAndConditions from '../pages/TermsAndConditions';
import Disclaimer from '../pages/Disclaimer';
import NotFound from '../pages/NotFound';
import SuperAdminDashboard from '../pages/admin/SuperAdminDashboard';
import UserManagement from '../pages/admin/UserManagement';
import InactiveUsers from '../pages/admin/InactiveUsers';
import BlogManagement from '../pages/admin/BlogManagement';
import AdminCategories from '../pages/admin/AdminCategories';
import AdminSubCategories from '../pages/admin/AdminSubCategories';
import AdminBlogEnquiry from '../pages/admin/AdminBlogEnquiry';
import AdminUserEnquiry from '../pages/admin/AdminUserEnquiry';
import ManageOffers from '../pages/admin/ManageOffers';
import AdminSettings from '../pages/admin/AdminSettings';
import AdminBannerSetting from '../pages/admin/AdminBannerSetting';
import AdminWriteForUs from '../pages/admin/AdminWriteForUs';
import ProfilePage from '../pages/admin/ProfilePage';
import RoleLogin from '../pages/role/RoleLogin';
import AuthorLogin from '../pages/role/AuthorLogin';
import RoleDashboard from '../pages/role/RoleDashboard';
import EditorBlogs from '../pages/role/EditorBlogs';
import EditorMetadata from '../pages/role/EditorMetadata';
import AuthorBlogs from '../pages/role/AuthorBlogs';
import AuthorSubmitBlog from '../pages/role/AuthorSubmitBlog';
import BlogForm from '../components/submit-blog/BlogForm';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/write-for-us" element={<WriteForUs />} />
          <Route path="/become-an-author" element={<BecomeAnAuthor />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/submit-blog" element={<SubmitBlog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/authors/:slug" element={<AuthorProfilePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/:categorySlug" element={<CategoryPage />} />
          <Route path="/:categorySlug/:subcategorySlug" element={<SubcategoryPage />} />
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
          <Route path="inactive-users" element={<InactiveUsers isSuperAdmin />} />
          <Route path="blogs" element={<BlogManagement canDelete />} />
          <Route path="draft-blogs" element={<BlogManagement canDelete onlyDrafts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="subcategories" element={<AdminSubCategories isSuperAdmin />} />
          <Route path="blog-enquiry" element={<AdminBlogEnquiry />} />
          <Route path="user-enquiry" element={<AdminUserEnquiry />} />
          <Route path="offers" element={<ManageOffers />} />
          <Route path="banners" element={<AdminBannerSetting />} />
          <Route path="write-for-us" element={<AdminWriteForUs />} />
          <Route path="settings" element={<AdminSettings />} />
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
          <Route path="inactive-users" element={<InactiveUsers />} />
          <Route path="blogs" element={<BlogManagement canDelete />} />
          <Route path="draft-blogs" element={<BlogManagement canDelete onlyDrafts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="subcategories" element={<AdminSubCategories isSuperAdmin />} />
          <Route path="blog-enquiry" element={<AdminBlogEnquiry />} />
          <Route path="user-enquiry" element={<AdminUserEnquiry />} />
          <Route path="offers" element={<ManageOffers />} />
          <Route path="banners" element={<AdminBannerSetting />} />
          <Route path="write-for-us" element={<AdminWriteForUs />} />
          <Route path="settings" element={<AdminSettings />} />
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
          <Route path="draft-blogs" element={<BlogManagement canDelete={false} onlyDrafts />} />
          <Route path="post-blog" element={<AuthorSubmitBlog />} />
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
          <Route path="draft-blogs" element={<BlogManagement canDelete={false} onlyDrafts />} />
          <Route path="submit-blog" element={<AuthorSubmitBlog />} />
          <Route path="profile" element={<ProfilePage role="author" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
