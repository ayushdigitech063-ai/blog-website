import BlogCard from '../home/BlogCard';
import Button from '../ui/Button';
import Container from '../ui/Container';

export default function RelatedPosts({ blogs = [], categoryName, categorySlug }) {
  if (!blogs.length) return null;

  return (
    <section className="border-t border-border bg-white py-14">
      <Container>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[length:var(--text-page-mobile)] font-bold text-navy md:text-[length:var(--text-page)]">
              Related Articles
            </h2>
            <p className="mt-1 text-[length:var(--text-body)] text-muted">
              Continue exploring insights and guides in {categoryName || 'this topic'}.
            </p>
          </div>
          <Button
            to={categorySlug ? `/${categorySlug}` : '/#category-blogs'}
            variant="outline-primary"
            className="w-full shrink-0 justify-center rounded-lg bg-white sm:w-auto"
          >
            Back to All Blogs
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.slice(0, 3).map((blog) => (
            <BlogCard
              key={blog._id}
              blog={blog}
              fallbackCategory={categoryName || 'Article'}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
