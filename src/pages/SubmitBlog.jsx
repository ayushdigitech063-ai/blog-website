import BlogForm from '../components/submit-blog/BlogForm';
import ContactStrip from '../components/submit-blog/ContactStrip';
import Guidelines from '../components/submit-blog/Guidelines';
import SubmitBanner from '../components/submit-blog/SubmitBanner';
import WhyWrite from '../components/submit-blog/WhyWrite';
import Container from '../components/ui/Container';

export default function SubmitBlog() {
  return (
    <div className="bg-background pb-16">
      <SubmitBanner />
      <Container className="mt-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BlogForm />
          </div>
          <aside className="space-y-6 lg:col-span-4">
            <WhyWrite />
             <Guidelines />
            <ContactStrip />
          </aside>
        </div>
      </Container>
    </div>
  );
}
