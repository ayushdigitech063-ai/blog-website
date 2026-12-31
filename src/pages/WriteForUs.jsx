import { useEffect, useState } from 'react';
import { FaCheck } from 'react-icons/fa';
import HeroBanner from '../components/home/HeroBanner';
import BlogForm from '../components/submit-blog/BlogForm';
import ContactStrip from '../components/submit-blog/ContactStrip';
import Guidelines from '../components/submit-blog/Guidelines';
import SeoScorePanel from '../components/submit-blog/SeoScorePanel';
import WhyWrite from '../components/submit-blog/WhyWrite';
import Container from '../components/ui/Container';
import { getPublicWriteForUs } from '../services/writeForUsService';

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
  const [section, setSection] = useState(null);
  const [keywords, setKeywords] = useState([]);
  const [seoResult, setSeoResult] = useState(null);

  useEffect(() => {
    let active = true;
    getPublicWriteForUs()
      .then((data) => {
        if (!active) return;
        if (data?.section) setSection(data.section);
        const list = Array.isArray(data?.keywords) ? data.keywords : [];
        setKeywords(list.filter((k) => k.isActive !== false));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const searchExamples = keywords.flatMap((kw) =>
    (kw.phrases || []).map((phrase) => `${kw.keyword} + "${phrase}"`)
  );

  return (
    <div className="bg-background">
      <HeroBanner />

      

      {section && searchExamples.length > 0 && (
        <section className="bg-background py-14">
          <Container>
            <h2 className="text-2xl font-bold text-dark-navy sm:text-3xl">
              {section.heading}
            </h2>
            {section.subHeading && (
              <p className="mt-2 text-sm font-medium text-dark-navy">
                {section.subHeading}
              </p>
            )}
            {section.description && (
              <p className="mt-4 text-sm font-semibold text-dark-navy">
                {section.description}
              </p>
            )}

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {searchExamples.map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="flex items-start gap-2.5 text-sm text-dark-navy"
                >
                  <FaCheck
                    className="mt-1 shrink-0 text-xs text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-12">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <BlogForm onSeoChange={setSeoResult} />
            </div>
            <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <SeoScorePanel seoResult={seoResult} />
              <Guidelines />
              <WhyWrite />
              <ContactStrip />
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
