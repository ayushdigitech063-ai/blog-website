import { useEffect, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { useSearchParams } from 'react-router-dom';
import { useCategories } from '../../hooks/useCategories';
import { listPublicBlogs } from '../../services/blogService';
import Button from '../ui/Button';
import Container from '../ui/Container';
import Loader from '../ui/Loader';
import BlogCard from './BlogCard';

export default function CategoryBlogs() {
  const [searchParams] = useSearchParams();
  const { categories, loading: catsLoading } = useCategories();
  const activeCategorySlug = searchParams.get('category') || '';
  const activeSubcategory = searchParams.get('subcategory') || '';

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadBlogs() {
      try {
        setLoading(true);
        setError('');
        const data = await listPublicBlogs({
          ...(activeCategorySlug ? { category: activeCategorySlug } : {}),
          ...(activeSubcategory ? { subcategory: activeSubcategory } : {}),
        });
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
  }, [activeCategorySlug, activeSubcategory]);

  if (loading || catsLoading) {
    if (activeCategorySlug) {
      return (
        <section id="category-blogs" className="bg-background">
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

    return (
      <section id="category-blogs" className="bg-background py-14">
        <Container className="flex justify-center py-12">
          <Loader text="Loading blogs..." />
        </Container>
      </section>
    );
  }

  if (error) {
    return (
      <section id="category-blogs" className="bg-background py-14">
        <Container>
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-[length:var(--text-small)] text-red-600">
            {error}
          </div>
        </Container>
      </section>
    );
  }

  if (activeCategorySlug) {
    const activeCat = categories.find((c) => c.slug === activeCategorySlug);
    const categoryName = activeCat?.name || activeCategorySlug;
    const categoryDescription =
      activeCat?.description ||
      `Explore expert guides, practical tips, and curated articles in ${categoryName}.`;

    return (
      <section id="category-blogs" className="bg-background">
        <div className="border-b border-border bg-light-blue py-14 text-center">
          <Container>
            <span className="inline-block rounded-full bg-white px-4 py-1 text-[length:var(--text-small)] font-semibold text-primary shadow-xs">
              {categoryName}
            </span>
            <h1 className="mt-4 text-[length:var(--text-hero-mobile)] font-bold leading-tight text-navy md:text-[length:var(--text-hero)]">
              {categoryName}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-[length:var(--text-body)] text-muted">
              {categoryDescription}
            </p>
          </Container>
        </div>

        <Container className="py-14">
          {blogs.length === 0 ? (
            <div className="rounded-2xl border border-border bg-white p-12 text-center text-[length:var(--text-body)] text-muted">
              No blogs available in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <BlogCard
                  key={blog._id}
                  blog={blog}
                  fallbackCategory={categoryName}
                />
              ))}
            </div>
          )}
        </Container>
      </section>
    );
  }

  const displayCategories = categories.slice(0, 4);

  return (
    <div id="category-blogs">
      {displayCategories.map((cat, index) => {
        const catBlogs = blogs
          .filter((b) =>
            b.categories?.some(
              (c) =>
                c.category?._id === cat._id ||
                c.category?.slug === cat.slug ||
                c.category === cat._id ||
                c.category === cat.slug
            )
          )
          .slice(0, 3);

        const isEven = index % 2 === 0;
        const showViewMore = index >= 2;

        return (
          <section
            key={cat._id || cat.slug}
            className={`border-t border-border py-14 ${isEven ? 'bg-background' : 'bg-white'}`}
          >
            <Container>
              <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <h2 className="text-[length:var(--text-page-mobile)] font-bold text-navy md:text-[length:var(--text-page)]">
                    {cat.name}
                  </h2>
                  <p className="mt-1 text-[length:var(--text-body)] text-muted">
                    {cat.description || `Explore the latest insights and guides in ${cat.name}.`}
                  </p>
                </div>

                {showViewMore && (
                  <Button
                    to={`/?category=${cat.slug}#category-blogs`}
                    variant="outline-primary"
                    className="shrink-0 rounded-lg bg-white"
                  >
                    <span>View More</span>
                    <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                )}
              </div>

              {catBlogs.length === 0 ? (
                <div className="rounded-xl border border-border bg-white p-8 text-center text-[length:var(--text-small)] text-muted">
                  No blogs published in {cat.name} yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {catBlogs.map((blog) => (
                    <BlogCard
                      key={blog._id}
                      blog={blog}
                      fallbackCategory={cat.name}
                    />
                  ))}
                </div>
              )}
            </Container>
          </section>
        );
      })}
    </div>
  );
}
