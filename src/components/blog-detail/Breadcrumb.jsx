import { FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Breadcrumb({ categoryName, categorySlug, title }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 flex flex-wrap items-center gap-1.5 text-[length:var(--text-small)] font-medium text-muted"
    >
      <Link to="/" className="transition-colors hover:text-primary">
        Home
      </Link>
      {categoryName && (
        <>
          <FaChevronRight className="h-3 w-3 shrink-0" aria-hidden="true" />
          <Link
            to={categorySlug ? `/?category=${categorySlug}#category-blogs` : '/#category-blogs'}
            className="transition-colors hover:text-primary"
          >
            {categoryName}
          </Link>
        </>
      )}
      <FaChevronRight className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span className="line-clamp-1 text-navy">{title}</span>
    </nav>
  );
}
