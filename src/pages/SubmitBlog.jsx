import SubmitBanner from '../components/submit-blog/SubmitBanner';
import BlogForm from '../components/submit-blog/BlogForm';
import Guidelines from '../components/submit-blog/Guidelines';
import WhyWrite from '../components/submit-blog/WhyWrite';
import ContactStrip from '../components/submit-blog/ContactStrip';

export default function SubmitBlog() {
  return (
    <div>
      <h1>SubmitBlog</h1>
      <SubmitBanner />
      <BlogForm />
      <Guidelines />
      <WhyWrite />
      <ContactStrip />
    </div>
  );
}
