import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCategories } from '../hooks/useCategories';
import { listPublicBlogs } from '../services/blogService';
import { applyPageSeoMeta } from '../utils/seoMeta';
import Container from '../components/ui/Container';
import BlogCard from '../components/home/BlogCard';

export default function CategoryPage() {
  const { categorySlug } = useParams();
  const { categories, loading: catsLoading } = useCategories();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const activeCat = categories.find((c) => c.slug === categorySlug);
  const categoryName = activeCat?.name || categorySlug;
  const categoryDescription =
    activeCat?.description ||
    'Explore expert articles, practical guides, and actionable insights in this category.';

  useEffect(() => {
    window.scrollTo(0, 0);
    applyPageSeoMeta(
      {
        pageName: categoryName,
        seoMeta: activeCat?.seoMeta || {
          metaTitle: categoryName,
          metaDescription: categoryDescription,
        },
      },
      categorySlug
    );
    let active = true;

    async function loadBlogs() {
      try {
        setLoading(true);
        setError('');
        const data = await listPublicBlogs({ category: categorySlug });
        const list = Array.isArray(data) ? data : data.blogs || data.items || [];
        if (active) {
          setBlogs(list);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load blogs');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadBlogs();
    return () => {
      active = false;
    };
  }, [categorySlug]);

  if (loading || catsLoading) {
    return (
      <section className="bg-background">
        <div className="bg-light-blue py-14 text-center">
          <Container>
            <div className="mx-auto h-6 w-36 animate-pulse rounded-full bg-white/70" />
            <div className="mx-auto mt-4 h-10 w-72 animate-pulse rounded bg-white/70" />
            <div className="mx-auto mt-3 h-5 w-96 max-w-full animate-pulse rounded bg-white/70" />
          </Container>
        </div>
        <Container className="py-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-96 animate-pulse rounded-xl border border-border bg-white"
              />
            ))}
          </div>
        </Container>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-background py-14">
        <Container>
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-600">
            {error}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-background">
      <div className="bg-[#EAF1FC] py-14 text-center">
        <Container>
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-primary shadow-sm">
            {categoryName}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-dark-navy md:text-4xl">
            {categoryName}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary md:text-base">
            {categoryDescription}
          </p>

          {activeCat?.subCategories?.length > 0 && (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {activeCat.subCategories.map((sub) => (
                <Link
                  key={sub._id || sub.slug}
                  to={`/${categorySlug}/${sub.slug}`}
                  className="rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          )}
        </Container>
      </div>

      <Container className="py-14">
        {blogs.length === 0 ? (
          <div className="rounded-xl border border-border bg-white p-10 text-center">
            <p className="text-sm text-text-secondary">
              No blogs found in {categoryName} yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard key={blog._id || blog.slug} blog={blog} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
