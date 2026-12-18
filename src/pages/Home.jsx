import { useSearchParams } from 'react-router-dom';
import AboutDomain from '../components/home/AboutDomain';
import CategoryBlogs from '../components/home/CategoryBlogs';
import HeroBanner from '../components/home/HeroBanner';
import HeroStats from '../components/home/HeroStats';
import NewsletterSection from '../components/home/NewsletterSection';

export default function Home() {
  const [searchParams] = useSearchParams();
  const hasCategoryFilter = Boolean(searchParams.get('category'));

  return (
    <>
      {!hasCategoryFilter && (
        <>
          <HeroBanner />
          <HeroStats />
          <AboutDomain />
        </>
      )}
      <CategoryBlogs />
      <NewsletterSection />
    </>
  );
}
