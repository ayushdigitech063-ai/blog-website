import { useEffect, useState } from 'react';
import { getLatestBlogs } from '../../services/blogService';
import Container from '../ui/Container';
import Loader from '../ui/Loader';
import BlogCard from './BlogCard';

export default function LatestBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadLatest() {
      try {
        setLoading(true);
        setError('');
        const data = await getLatestBlogs({ limit: 3 });
        const list = Array.isArray(data) ? data : data.blogs || data.items || [];
        if (active) {
          setBlogs(list);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load latest blogs');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadLatest();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="bg-background py-14">
        <Container className="flex justify-center py-8">
          <Loader text="Loading latest blogs..." />
        </Container>
      </section>
    );
  }

  if (error || blogs.length === 0) {
    return null;
  }

  return (
    <section className="bg-background py-14">
      <Container>
        <div className="mb-10 text-left">
          {/* <span className="inline-block rounded-full bg-light-blue px-3.5 py-1 text-xs font-semibold text-primary">
            Fresh Off the Press
          </span> */}
          <h2 className="mt-3 text-2xl font-bold text-dark-navy sm:text-3xl">
            Latest Blogs
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-text-secondary text-left">
            Explore our most recently published articles and insights.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.slice(0, 3).map((blog) => (
            <BlogCard key={blog._id || blog.slug} blog={blog} />
          ))}
        </div>
      </Container>
    </section>
  );
}
