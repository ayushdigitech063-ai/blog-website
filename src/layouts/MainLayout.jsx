import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import TopBar from '../components/layout/TopBar';
import Header from '../components/layout/Header';
import CategoryNav from '../components/layout/CategoryNav';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/ui/WhatsAppButton';
import { fetchAndApplyPageSeoMeta } from '../utils/seoMeta';

const STATIC_PAGE_SLUGS = {
  '/': 'home',
  '/about-us': 'about-us',
  '/become-an-author': 'become-an-author',
  '/offers': 'offers',
  '/write-for-us': 'write-for-us',
};

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const slug = STATIC_PAGE_SLUGS[pathname];
    if (!slug) return;
    fetchAndApplyPageSeoMeta(slug).catch(() => {});
  }, [pathname]);
  // const showCategoryNav =
  //   pathname !== '/about-us' &&
  //   pathname !== '/offers' &&
  //   pathname !== '/write-for-us';

  return (
    <div>
      <TopBar />
      <Header />
      <CategoryNav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
