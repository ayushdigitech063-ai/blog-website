import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import Home from '../pages/Home';
import SubmitBlog from '../pages/SubmitBlog';
import BlogDetail from '../pages/BlogDetail';
import NotFound from '../pages/NotFound';
import AdminLogin from '../pages/admin/AdminLogin';
import AdminCategories from '../pages/admin/AdminCategories';
import AdminBlogEnquiry from '../pages/admin/AdminBlogEnquiry';
import AdminUserEnquiry from '../pages/admin/AdminUserEnquiry';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/submit-blog" element={<SubmitBlog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/categories" replace />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="blog-enquiry" element={<AdminBlogEnquiry />} />
          <Route path="user-enquiry" element={<AdminUserEnquiry />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
