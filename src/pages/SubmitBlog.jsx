import { useState } from 'react';
import BlogForm from '../components/submit-blog/BlogForm';
import ContactStrip from '../components/submit-blog/ContactStrip';
import Guidelines from '../components/submit-blog/Guidelines';
import SeoScorePanel from '../components/submit-blog/SeoScorePanel';
import SubmitBanner from '../components/submit-blog/SubmitBanner';
import WhyWrite from '../components/submit-blog/WhyWrite';
import Container from '../components/ui/Container';

export default function SubmitBlog() {
  const [seoResult, setSeoResult] = useState(null);

  return (
    <div className="bg-background pb-20 lg:pb-16">
      <SubmitBanner />
      <Container className="mt-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-8">
            <BlogForm onSeoChange={setSeoResult} />
          </div>
          <aside className="flex flex-col gap-4 sm:grid sm:grid-cols-2 lg:sticky lg:top-24 lg:col-span-4 lg:flex lg:flex-col lg:gap-6">
            <div className="sm:col-span-2">
              <SeoScorePanel seoResult={seoResult} />
            </div>
            <Guidelines />
            <WhyWrite />
            <div className="sm:col-span-2">
              <ContactStrip />
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
