import { FaUserCircle } from 'react-icons/fa';

export default function AuthorCard({ blog }) {
  const authorName = blog.author?.name || blog.name || 'Editorial Team';
  const authorBio =
    blog.author?.bio ||
    'Contributing writer sharing practical insights, research, and guides on BlogSphere.';
  const authorAvatar = blog.author?.avatar || '';
  const isVerified = Boolean(blog.author?.isVerified);

  return (
    <div className="flex flex-col items-start gap-5 rounded-xl border border-border bg-background p-6 sm:flex-row sm:items-center">
      {authorAvatar ? (
        <img
          src={authorAvatar}
          alt={authorName}
          className="h-16 w-16 shrink-0 rounded-full border border-border object-cover"
        />
      ) : (
        <FaUserCircle className="h-16 w-16 shrink-0 text-primary" aria-hidden="true" />
      )}

      <div className="flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[length:var(--text-card)] font-bold text-navy">
            Written by {authorName}
          </h3>
          {isVerified && (
            <span className="inline-flex items-center rounded-full bg-light-blue px-2.5 py-0.5 text-[length:var(--text-small)] font-semibold text-primary">
              Verified Author
            </span>
          )}
        </div>
        <p className="text-[length:var(--text-small)] text-muted">{authorBio}</p>
      </div>
    </div>
  );
}
