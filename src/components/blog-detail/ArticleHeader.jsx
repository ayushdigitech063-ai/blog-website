import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaFacebookF,
  FaLink,
  FaLinkedinIn,
  FaShare,
  FaUserCircle,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export default function ArticleHeader({ blog, categoryName }) {
  const title = blog.title || blog.seoTitle || 'Untitled Blog Post';
  const isGuest = blog.authorType === 'guest' || !blog.author?.name;
  const authorName = isGuest
    ? blog.guestAuthor?.name?.trim() || 'Guest User'
    : blog.author?.name || blog.name || 'Editorial Team';
  const authorSlug = !isGuest
    ? blog.author?.slug ||
      authorName
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
    : '';
  const authorBio = blog.author?.bio || '';
  const authorAvatar = blog.author?.avatar || '';
  const isVerified = Boolean(blog.author?.isVerified);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      toast.success('Link copied to clipboard');
    } catch {
      toast.error('Failed to copy link');
    }
  };

  return (
    <div className="max-w-4xl">
      <div className="mb-4 flex flex-wrap items-center gap-4">
        {categoryName && (
          <span className="inline-flex items-center rounded-full bg-light-blue px-3.5 py-1 text-[length:var(--text-small)] font-semibold text-primary">
            {categoryName}
          </span>
        )}
        <span className="inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-medium text-muted">
          <FaCalendarAlt className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {blog.publishedAt || blog.createdAt
              ? new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()
              : 'Recent'}
          </span>
        </span>
        {blog.readTime && (
          <span className="inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-medium text-muted">
            <FaClock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{blog.readTime}</span>
          </span>
        )}
      </div>

      <h1 className="text-[28px] font-bold leading-tight tracking-tight text-navy [overflow-wrap:anywhere] sm:text-4xl md:text-[length:var(--text-hero)]">
        {title}
      </h1>

      {blog.shortDescription && (
        <p className="mt-4 max-w-prose text-[16px] leading-[1.7] text-muted [overflow-wrap:anywhere] md:text-[length:var(--text-body)]">
          {blog.shortDescription}
        </p>
      )}

      <div className="my-6 flex flex-col items-start justify-between gap-4 border-y border-border py-4 sm:flex-row sm:items-center">
        {authorSlug ? (
          <Link
            to={`/authors/${authorSlug}`}
            className="group flex min-w-0 flex-1 items-center gap-3"
          >
            {authorAvatar ? (
              <img
                src={authorAvatar}
                alt={authorName}
                className="h-12 w-12 shrink-0 rounded-full border border-border object-cover"
              />
            ) : (
              <FaUserCircle className="h-12 w-12 shrink-0 text-primary" aria-hidden="true" />
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[length:var(--text-body)] font-semibold text-navy transition-colors group-hover:text-primary group-hover:underline">
                  {authorName}
                </span>
                {isVerified && (
                  <FaCheckCircle className="h-4 w-4 shrink-0 text-primary" aria-label="Verified Author" />
                )}
              </div>
              {authorBio && (
                <p className="line-clamp-2 text-[length:var(--text-small)] text-muted">
                  {authorBio}
                </p>
              )}
            </div>
          </Link>
        ) : (
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {authorAvatar ? (
              <img
                src={authorAvatar}
                alt={authorName}
                className="h-12 w-12 shrink-0 rounded-full border border-border object-cover"
              />
            ) : (
              <FaUserCircle className="h-12 w-12 shrink-0 text-primary" aria-hidden="true" />
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[length:var(--text-body)] font-semibold text-navy">
                  {authorName}
                </span>
                {isVerified && (
                  <FaCheckCircle className="h-4 w-4 shrink-0 text-primary" aria-label="Verified Author" />
                )}
              </div>
              {authorBio && (
                <p className="line-clamp-2 text-[length:var(--text-small)] text-muted">
                  {authorBio}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="Copy Link"
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] font-semibold text-navy transition-colors hover:border-primary hover:bg-light-blue hover:text-primary"
          >
            <FaLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Copy Link</span>
          </button>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-navy transition-colors hover:border-primary hover:bg-light-blue hover:text-primary"
          >
            <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Facebook"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-navy transition-colors hover:border-primary hover:bg-light-blue hover:text-primary"
          >
            <FaFacebookF className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(title)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on X"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-navy transition-colors hover:border-primary hover:bg-light-blue hover:text-primary"
          >
            <FaXTwitter className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${title} ${currentUrl}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on WhatsApp"
            className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary bg-primary text-white shadow-lg transition-colors hover:border-primary-light hover:bg-primary-light sm:static sm:z-auto sm:h-11 sm:w-11 sm:rounded-lg sm:shadow-sm"
          >
            <FaShare className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
