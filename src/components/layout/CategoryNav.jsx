import { useEffect, useRef, useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useCategories } from '../../hooks/useCategories';
import Container from '../ui/Container';

export default function CategoryNav() {
  const { categories, loading, error } = useCategories();
  const [openId, setOpenId] = useState(null);
  const navRef = useRef(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const clearTimers = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        clearTimers();
        setOpenId(null);
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        clearTimers();
        setOpenId(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      clearTimers();
    };
  }, []);

  const handleMouseEnter = (id) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (openId && openId !== id) {
      setOpenId(id);
      return;
    }
    openTimerRef.current = setTimeout(() => {
      setOpenId(id);
    }, 100);
  };

  const handleMouseLeave = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    closeTimerRef.current = setTimeout(() => {
      setOpenId(null);
    }, 350);
  };

  const toggleCategory = (id) => {
    clearTimers();
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <nav
      ref={navRef}
      className="relative z-30 bg-primary text-white"
      aria-label="Blog categories"
    >
      <Container>
        <div className="no-scrollbar flex min-h-[56px] items-center justify-start overflow-x-auto py-2 lg:justify-center lg:overflow-visible">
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
                const catId = category._id || category.id;
                const subcategories = Array.isArray(category.subCategories)
                  ? category.subCategories
                  : Array.isArray(category.subcategories)
                    ? category.subcategories
                    : [];
                const hasSubcategories = subcategories.length > 0;
                const isOpen = openId === catId;

                return (
                  <div
                    key={catId}
                    className="relative shrink-0"
                    onMouseEnter={() => hasSubcategories && handleMouseEnter(catId)}
                    onMouseLeave={() => hasSubcategories && handleMouseLeave()}
                  >
                    {hasSubcategories ? (
                      <button
                        type="button"
                        onClick={() => toggleCategory(catId)}
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-4 py-1 text-[length:var(--text-small)] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                          isOpen
                            ? 'bg-white/15 text-white'
                            : 'text-white/95 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span>{category.name}</span>
                        <FaChevronDown
                          className={`h-3 w-3 text-white/80 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <Link
                        to={`/${category.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-md px-4 py-1 text-[length:var(--text-small)] font-medium text-white/95 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <span>{category.name}</span>
                      </Link>
                    )}

                    {hasSubcategories && (
                      <div
                        className={`hidden md:block absolute left-0 top-full z-40 pt-2 transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${
                          isOpen
                            ? 'visible translate-y-0 opacity-100'
                            : 'pointer-events-none invisible -translate-y-2 opacity-0'
                        }`}
                      >
                        <div className="w-60 rounded-b-xl border border-t-0 border-border bg-white py-2 text-navy shadow-xl">
                          <Link
                            to={`/${category.slug}`}
                            onClick={() => setOpenId(null)}
                            className="block border-b border-border px-4 py-2 text-[length:var(--text-small)] font-semibold text-primary transition-colors hover:bg-background"
                          >
                            All {category.name}
                          </Link>
                          {subcategories.map((sub) => (
                            <Link
                              key={sub._id || sub.slug || sub.name}
                              to={`/${category.slug}/${
                                sub.slug || encodeURIComponent(sub.name)
                              }`}
                              onClick={() => setOpenId(null)}
                              className="block px-4 py-2 text-[length:var(--text-small)] text-navy transition-colors hover:bg-background hover:text-primary"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Container>

      {openId && (() => {
        const activeCat = categories.find((c) => (c._id || c.id) === openId);
        const subs = Array.isArray(activeCat?.subCategories)
          ? activeCat.subCategories
          : Array.isArray(activeCat?.subcategories)
            ? activeCat.subcategories
            : [];
        if (!activeCat || subs.length === 0) return null;
        return (
          <div
            className="border-t border-white/15 bg-white text-navy shadow-lg md:hidden"
            onMouseEnter={() => {
              if (closeTimerRef.current) {
                clearTimeout(closeTimerRef.current);
                closeTimerRef.current = null;
              }
            }}
            onMouseLeave={handleMouseLeave}
          >
            <Container className="py-2">
              <Link
                to={`/${activeCat.slug}`}
                onClick={() => setOpenId(null)}
                className="block border-b border-border px-2 py-2.5 text-[length:var(--text-small)] font-semibold text-primary"
              >
                All {activeCat.name}
              </Link>
              <div className="divide-y divide-border/60">
                {subs.map((sub) => (
                  <Link
                    key={sub._id || sub.slug || sub.name}
                    to={`/${activeCat.slug}/${sub.slug || encodeURIComponent(sub.name)}`}
                    onClick={() => setOpenId(null)}
                    className="block px-2 py-2.5 text-[length:var(--text-small)] text-navy hover:text-primary"
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            </Container>
          </div>
        );
      })()}
    </nav>
  );
}
