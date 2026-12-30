import { FaCheck } from 'react-icons/fa';
import HeroBanner from '../components/home/HeroBanner';
import BlogForm from '../components/submit-blog/BlogForm';
import Container from '../components/ui/Container';

const TOPICS = [
  'Digital Marketing Strategy',
  'Digital Marketing Trends',
  'Search Engine Optimization (SEO)',
  'Local SEO',
  'Google Ads / PPC',
  'Bing / Microsoft Ads',
  'Social Media Marketing',
  'Social Media Strategy',
  'Instagram Marketing',
  'Facebook Marketing',
  'LinkedIn Marketing',
  'Twitter Optimization',
  'Pinterest Marketing',
  'Influencer Marketing',
  'Content Marketing',
  'Email Marketing',
  'Marketing Automation',
  'App Store Optimization (ASO)',
  'Affiliate Marketing',
  'Conversion Rate Optimization (CRO)',
  'Sales Funnels',
  'Growth Hacking',
  'Website Designing & Web Development',
  'UI / UX Design',
  'Graphic Design',
  'Video Marketing',
  'YouTube Optimization',
  'Google Analytics',
  'Web Analytics',
  'Google Tag Manager',
  'Ecommerce Marketing',
  'Website Security',
  'Online Reputation Management',
  'Freelancing & Career Guides',
  'Digital Marketing Courses & Training',
  'Expert Opinions & Case Studies',
];

export default function WriteForUs() {
  return (
    <div className="bg-background">
      <HeroBanner />

      <section className="bg-white py-14">
        <Container>
          <h2 className="text-2xl font-bold text-dark-navy sm:text-3xl">
            Topics You Can Write About
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map((topic) => (
              <div key={topic} className="flex items-start gap-2.5 text-sm text-dark-navy">
                <FaCheck className="mt-1 shrink-0 text-xs text-primary" aria-hidden="true" />
                <span>{topic}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <BlogForm />
        </Container>
      </section>
    </div>
  );
}
