import { Outlet } from 'react-router-dom';
import TopBar from '../components/layout/TopBar';
import Header from '../components/layout/Header';
import CategoryNav from '../components/layout/CategoryNav';
import Footer from '../components/layout/Footer';

export default function MainLayout() {
  return (
    <div>
      <TopBar />
      <Header />
      <CategoryNav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
