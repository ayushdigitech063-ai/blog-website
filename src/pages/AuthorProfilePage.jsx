import { useEffect, useMemo, useState } from 'react';
import {
  FaBookOpen,
  FaCheckCircle,
  FaFacebookF,
  FaFileAlt,
  FaGlobe,
  FaInstagram,
  FaLinkedinIn,
  FaPenNib,
  FaShieldAlt,
  FaUserCircle,
  FaYoutube,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { useParams } from 'react-router-dom';
import BlogCard from '../components/home/BlogCard';
import Container from '../components/ui/Container';
import Loader from '../components/ui/Loader';
import {
  getPublicAuthorBlogs,
  getPublicAuthorProfile,
} from '../services/blogService';

const SOCIAL_ITEMS = [
  { key: 'linkedin', label: 'LinkedIn', Icon: FaLinkedinIn },
  { key: 'twitter', label: 'Twitter', Icon: FaXTwitter },
  { key: 'facebook', label: 'Facebook', Icon: FaFacebookF },
  { key: 'instagram', label: 'Instagram', Icon: FaInstagram },
  { key: 'youtube', label: 'YouTube', Icon: FaYoutube },
  { key: 'website', label: 'Website', Icon: FaGlobe },
];

export default function AuthorProfilePage() {
  const { slug } = useParams();
  const [author, setAuthor] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadAuthorData() {
      if (!slug) return;
      try {
        setLoading(true);
        setError('');
        const [profileData, blogsData] = await Promise.all([
          getPublicAuthorProfile(slug),
          getPublicAuthorBlogs(slug),
        ]);
        if (!active) return;
        setAuthor(profileData);
        const list = Array.isArray(blogsData)
          ? blogsData
          : blogsData?.blogs || blogsData?.items || [];
        setBlogs(list);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load author profile');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadAuthorData();
    window.scrollTo(0, 0);
    return () => {
      active = false;
    };
  }, [slug]);

  const socialLinks = author?.socialLinks || {};
  const activeSocials = SOCIAL_ITEMS.filter((item) => socialLinks[item.key]);

  const uniqueCategories = useMemo(() => {
    const set = new Set();
    blogs.forEach((b) => {
      const cat =
        b.category?.name ||
        (Array.isArray(b.categories) ? b.categories[0]?.category?.name || b.categories[0]?.name : '') ||
        '';
      if (cat) set.add(cat);
    });
    return Array.from(set);
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    if (selectedCategory === 'All') return blogs;
    return blogs.filter((b) => {
      const cat =
        b.category?.name ||
        (Array.isArray(b.categories) ? b.categories[0]?.category?.name || b.categories[0]?.name : '') ||
        '';
      return cat === selectedCategory;
    });
  }, [blogs, selectedCategory]);

  if (loading) {
    return (
      <div className="bg-background py-16">
        <Container className="flex justify-center py-12">
          <Loader text="Loading author profile..." />
        </Container>
      </div>
    );
  }

  if (error || !author) {
    return (
      <div className="bg-background py-16">
        <Container>
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-600">
            {error || 'Author not found'}
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-navy">
      {/* Hero Banner */}
      <section
        aria-label="Author Profile Hero"
        className="relative overflow-hidden bg-navy text-white"
      >
        {/* <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          viewBox="0 0 1440 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <circle cx="1220" cy="60" r="240" stroke="#8FD8FF" strokeWidth="1.2" strokeOpacity="0.45" />
          <circle cx="1220" cy="60" r="160" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.25" />
          <circle cx="180" cy="360" r="190" stroke="#8FD8FF" strokeWidth="1.2" strokeOpacity="0.3" />
          <path
            d="M0 320C320 260 560 390 920 310C1140 260 1300 290 1440 240"
            stroke="#8FD8FF"
            strokeWidth="1"
            strokeOpacity="0.25"
          />
        </svg> */}

        <Container className="relative pb-12 pt-12 sm:pb-16 sm:pt-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Avatar + Author Identity */}
            <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:text-left sm:gap-8 lg:col-span-8">
              <div className="relative shrink-0">
                {author.avatar ? (
                  <img
                    src={author.avatar}
                    alt={author.name}
                    className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-xl sm:h-32 sm:w-32"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-white shadow-xl sm:h-32 sm:w-32">
                    <FaUserCircle className="h-24 w-24 text-primary sm:h-28 sm:w-28" aria-hidden="true" />
                  </div>
                )}
                {author.isVerified && (
                  <span
                    title="Verified Author"
                    className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-[#8FD8FF] text-navy shadow-md"
                  >
                    <FaCheckCircle className="h-4 w-4 text-navy" aria-hidden="true" />
                  </span>
                )}
              </div>

              <div className="max-w-2xl space-y-3.5">
                {author.role && (
                  <div className="flex justify-center md:justify-start">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8FD8FF]" />
                      <span>Author</span>
                    </span>
                  </div>
                )}

                <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {author.name}
                </h1>

                {author.bio && (
                  <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                    {author.bio}
                  </p>
                )}

                {activeSocials.length > 0 && (
                  <div className="flex items-center justify-center gap-3 pt-1 md:justify-start">
                    {activeSocials.map(({ key, label, Icon }) => (
                      <a
                        key={key}
                        href={socialLinks[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-primary"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}

                {uniqueCategories.length > 0 && (
                  <div className="pt-2">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#8FD8FF]">
                      Writing Interests
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                      {uniqueCategories.map((cat) => (
                        <span
                          key={cat}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#8FD8FF]/40 bg-[#8FD8FF]/15 px-3.5 py-1 text-xs font-semibold text-white shadow-sm"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#8FD8FF]" />
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Statistics Card */}
            <div className="mx-auto w-full max-w-md lg:col-span-4 lg:max-w-none">
              <div className="rounded-2xl border border-white/60 bg-white p-6 text-navy shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <FaFileAlt className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold tracking-tight text-navy tabular-nums">
                      {blogs.length}
                    </p>
                    <p className="text-sm font-semibold text-navy/70">
                      {blogs.length === 1 ? 'Published Article' : 'Published Articles'}
                    </p>
                  </div>
                </div>

                <div className="my-4 border-t border-slate-200/80" />

                <div className="flex items-center justify-between text-xs font-semibold text-navy/75">
                  <span className="inline-flex items-center gap-1.5">
                    <FaShieldAlt className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>{author.isVerified ? 'Verified Contributor' : 'Author Profile'}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Published Articles Section */}
      <Container className="space-y-8 py-12 sm:py-16">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Published Articles
            </h2>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary tabular-nums">
              {filteredBlogs.length} {filteredBlogs.length === 1 ? 'Article' : 'Articles'}
            </span>
          </div>

          {uniqueCategories.length > 0 && (
            <div role="tablist" aria-label="Filter articles by category" className="flex flex-wrap items-center gap-2">
              {['All', ...uniqueCategories].map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs transition-colors ${
                      active
                        ? 'bg-[linear-gradient(135deg,#2457B8_0%,#1C4BA6_100%)] font-bold text-white shadow-sm'
                        : 'border border-slate-200 bg-white font-semibold text-navy/75 hover:border-primary hover:text-primary'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {filteredBlogs.length === 0 ? (
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FaBookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-navy">No articles in this category yet</h3>
            <p className="mx-auto max-w-md text-sm text-navy/65">
              {author.name} has {blogs.length} published {blogs.length === 1 ? 'article' : 'articles'}.
            </p>
            {selectedCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[linear-gradient(135deg,#2457B8_0%,#1C4BA6_100%)] px-4 py-2 text-xs font-bold text-white shadow-sm"
              >
                <span>Show All Articles</span>
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog._id || blog.slug} blog={blog} />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
