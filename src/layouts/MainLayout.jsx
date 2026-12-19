import { Outlet, useLocation } from 'react-router-dom';
import TopBar from '../components/layout/TopBar';
import Header from '../components/layout/Header';
import CategoryNav from '../components/layout/CategoryNav';
import Footer from '../components/layout/Footer';

export default function MainLayout() {
  const { pathname } = useLocation();
  const showCategoryNav = pathname !== '/about-us';

  return (
    <div>
      <TopBar />
      <Header />
      {showCategoryNav && <CategoryNav />}
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
