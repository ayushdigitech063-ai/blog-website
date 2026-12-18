import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import bannerImg from '../../assets/banner.jpeg';

export default function BlogCard({ blog, fallbackCategory = 'Article' }) {
  const imageUrl =
    blog.featuredImage?.url || blog.featuredImageUrl || blog.image || bannerImg;
  const categoryLabel =
    blog.categories?.[0]?.category?.name || fallbackCategory;
  const blogTitle = blog.title || blog.seoTitle || 'Untitled Blog Post';
  const blogSlug = blog.slug || blog.suggestedSlug || blog._id;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <Link
        to={`/blog/${blogSlug}`}
        className="block aspect-video overflow-hidden bg-background"
      >
        <img
          src={imageUrl}
          alt={blogTitle}
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-light-blue px-3 py-1 text-[length:var(--text-small)] font-semibold text-primary">
            {categoryLabel}
          </span>
          <span className="text-[length:var(--text-small)] text-muted">
            {blog.readTime || '5 min read'}
          </span>
        </div>

        <h3 className="line-clamp-2 text-[length:var(--text-card)] font-bold leading-snug text-navy">
          <Link
            to={`/blog/${blogSlug}`}
            className="transition-colors hover:text-primary"
          >
            {blogTitle}
          </Link>
        </h3>

        <p className="line-clamp-2 flex-1 text-[length:var(--text-small)] text-muted">
          {blog.shortDescription}
        </p>

        <footer className="mt-2 flex items-center justify-between border-t border-border pt-3">
          <span className="text-[length:var(--text-small)] font-medium text-muted">
            {blog.createdAt
              ? new Date(blog.createdAt).toLocaleDateString()
              : 'Recent'}
          </span>
          <Link
            to={`/blog/${blogSlug}`}
            className="inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-semibold text-primary transition-colors hover:text-navy"
          >
            <span>Read More</span>
            <FaArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </article>
  );
}
