import { Link } from 'react-router-dom';
import { useCategories } from '../../hooks/useCategories';
import { getCategoryIcon } from '../../utils/categoryIcons';
import Container from '../ui/Container';

export default function CategoryNav() {
  const { categories, loading, error } = useCategories();

  return (
    <nav className="bg-primary text-white" aria-label="Blog categories">
      <Container>
        <div className="no-scrollbar flex min-h-[56px] items-center justify-start overflow-x-auto py-2 lg:justify-center">
          {loading && (
            <span className="py-1 text-[length:var(--text-small)] text-white/80">
              Loading categories...
            </span>
          )}

          {!loading && error && (
            <span className="py-1 text-[length:var(--text-small)] text-white/90">
              Unable to load categories.
            </span>
          )}

          {!loading && !error && categories.length === 0 && (
            <span className="py-1 text-[length:var(--text-small)] text-white/80">
              No categories available.
            </span>
          )}

          {!loading && !error && categories.length > 0 && (
            <div className="flex items-center divide-x divide-white/25">
              {categories.map((category) => {
                const Icon = getCategoryIcon(category.icon);
                return (
                  <Link
                    key={category.id}
                    to={`/?category=${category.slug}`}
                    className="inline-flex shrink-0 items-center gap-2 px-4 py-1 text-[length:var(--text-small)] font-medium text-white/95 transition-colors hover:text-white"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{category.name}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </Container>
    </nav>
  );
}
