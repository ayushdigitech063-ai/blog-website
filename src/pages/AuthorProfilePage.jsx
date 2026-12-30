import { useEffect, useState } from 'react';
import {
  FaFacebookF,
  FaGlobe,
  FaInstagram,
  FaLinkedinIn,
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

  const socialLinks = author.socialLinks || {};
  const activeSocials = SOCIAL_ITEMS.filter((item) => socialLinks[item.key]);

  return (
    <div className="bg-background">
      <div className="bg-[#EAF1FC] py-14">
        <Container>
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            {author.avatar ? (
              <img
                src={author.avatar}
                alt={author.name}
                className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-md"
              />
            ) : (
              <FaUserCircle className="h-24 w-24 text-primary" aria-hidden="true" />
            )}

            <h1 className="mt-4 text-3xl font-bold text-dark-navy">
              {author.name}
            </h1>
            {author.role && (
              <span className="mt-2 inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold capitalize text-primary shadow-sm">
                {String(author.role).replace('_', ' ')}
              </span>
            )}
            {author.bio && (
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
                {author.bio}
              </p>
            )}

            {activeSocials.length > 0 && (
              <div className="mt-5 flex items-center gap-3">
                {activeSocials.map(({ key, label, Icon }) => (
                  <a
                    key={key}
                    href={socialLinks[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary shadow-sm transition-colors hover:bg-primary hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </Container>
      </div>

      <Container className="py-14">
        <h2 className="mb-8 text-2xl font-bold text-dark-navy">
          Articles by {author.name} ({blogs.length})
        </h2>

        {blogs.length === 0 ? (
          <div className="rounded-xl border border-border bg-white p-10 text-center text-sm text-text-secondary">
            No published articles yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard key={blog._id || blog.slug} blog={blog} />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
