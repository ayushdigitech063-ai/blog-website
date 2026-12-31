import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ArticleHeader from '../components/blog-detail/ArticleHeader';
import AuthorCard from '../components/blog-detail/AuthorCard';
import Breadcrumb from '../components/blog-detail/Breadcrumb';
import KeyTakeaways from '../components/blog-detail/KeyTakeaways';
import Newsletter from '../components/blog-detail/Newsletter';
import RelatedPosts from '../components/blog-detail/RelatedPosts';
import TableOfContents from '../components/blog-detail/TableOfContents';
import NewsletterSection from '../components/home/NewsletterSection';
import Button from '../components/ui/Button';
import Container from '../components/ui/Container';
import { getBlogDetails, listPublicBlogs } from '../services/blogService';
import { processBlogHtml } from '../utils/blogContent';
import { fetchAndApplyBlogSeoMeta } from '../utils/seoMeta';

export default function BlogDetail() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadBlog() {
      if (!slug) return;
      try {
        setLoading(true);
        setError('');
        setNotFound(false);

        const data = await getBlogDetails(slug);
        if (!active) return;
        setBlog(data);

        const catSlug = data?.categories?.[0]?.category?.slug || '';
        try {
          const listData = await listPublicBlogs(catSlug ? { category: catSlug } : {});
          const list = Array.isArray(listData)
            ? listData
            : listData.blogs || listData.items || [];
          if (active) {
            setRelatedBlogs(list.filter((item) => item._id !== data._id));
          }
        } catch {
          // Non-blocking if related blogs fail
        }
      } catch (err) {
        if (!active) return;
        if (err?.status === 404) {
          setNotFound(true);
        } else {
          setError(err instanceof Error ? err.message : 'Unable to load blog details');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBlog();
    window.scrollTo(0, 0);

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!slug) return;
    fetchAndApplyBlogSeoMeta(slug).catch(() => {});
  }, [slug]);

  const { sanitizedHtml, headings } = useMemo(
    () => processBlogHtml(blog?.content || ''),
    [blog?.content]
  );

  if (loading) {
    return (
      <div className="bg-background py-12">
        <Container>
          <div className="animate-pulse space-y-6">
            <div className="h-4 w-48 rounded bg-border" />
            <div className="h-10 w-3/4 rounded bg-border" />
            <div className="h-5 w-1/2 rounded bg-border" />
            <div className="h-80 w-full rounded-2xl bg-border" />
          </div>
        </Container>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="bg-background py-20">
        <Container className="max-w-xl text-center">
          <h1 className="text-[length:var(--text-page)] font-bold text-navy">
            Blog Not Found
          </h1>
          <p className="mt-2 text-[length:var(--text-body)] text-muted">
            The article you are looking for does not exist or may have been removed.
          </p>
          <div className="mt-6">
            <Button to="/" variant="primary" className="rounded-full px-6">
              Back to Home
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="bg-background py-20">
        <Container className="max-w-xl text-center">
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-[length:var(--text-body)] text-red-600">
            {error || 'Unable to load this article.'}
          </div>
          <div className="mt-6">
            <Button to="/" variant="primary" className="rounded-full px-6">
              Back to Home
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  const categoryObj = blog.categories?.[0]?.category;
  const categoryName = categoryObj?.name || '';
  const categorySlug = categoryObj?.slug || '';
  const coverImage = blog.featuredImage?.url || blog.featuredImageUrl || blog.image || '';
  const coverAlt = blog.featuredImage?.altText || blog.featuredImageAlt || blog.title || 'Blog cover image';
  const tags = Array.isArray(blog.tags) ? blog.tags : [];
  const faqs = Array.isArray(blog.faqs) ? blog.faqs : [];

  return (
    <>
      <section className="border-b border-border bg-white pb-14 pt-8">
        <Container>
          <Breadcrumb
            categoryName={categoryName}
            categorySlug={categorySlug}
            title={blog.title || blog.seoTitle || 'Article'}
          />

          <ArticleHeader blog={blog} categoryName={categoryName} />

          {coverImage && (
            <div className="overflow-hidden rounded-xl border border-border bg-background shadow-sm sm:rounded-2xl">
              <img
                src={coverImage}
                alt={coverAlt}
                className="aspect-video w-full object-cover sm:aspect-auto sm:h-96 lg:h-[460px]"
              />
            </div>
          )}
        </Container>
      </section>

      <section className="bg-background py-12">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <article className="min-w-0 flex flex-col gap-6 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6 md:gap-8 md:p-10 lg:col-span-8">
              <KeyTakeaways summary={blog.keyTakeaway || blog.summary} />

              <div
                className="min-w-0 space-y-4 text-[16px] leading-[1.7] text-navy [overflow-wrap:anywhere] [&_a]:break-words [&_a]:text-primary [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:mt-6 [&_h2]:text-[length:var(--text-section)] [&_h2]:font-bold [&_h2]:text-navy [&_h3]:mt-4 [&_h3]:text-[length:var(--text-card)] [&_h3]:font-bold [&_h3]:text-navy [&_iframe]:max-w-full [&_img]:my-4 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl [&_ol]:list-decimal [&_ol]:pl-6 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-background [&_pre]:p-3 [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_ul]:list-disc [&_ul]:pl-6 [&_video]:max-w-full"
                dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
              />

              {faqs.length > 0 && (
                <div className="space-y-4 border-t border-border pt-6">
                  <h2 className="text-[length:var(--text-section)] font-bold text-navy">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-3">
                    {faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-border bg-background p-4"
                      >
                        <h3 className="text-[length:var(--text-card)] font-semibold text-navy">
                          {faq.question}
                        </h3>
                        <p className="mt-1.5 text-[length:var(--text-small)] text-muted">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 border-t border-border pt-6">
                  <span className="mr-1 text-[length:var(--text-small)] font-semibold text-muted">
                    Topics:
                  </span>
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-background px-3 py-1 text-[length:var(--text-small)] font-medium text-navy"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <AuthorCard blog={blog} />
            </article>

            <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4">
              <TableOfContents headings={headings} />
              {/* <Newsletter /> */}

              {relatedBlogs.length > 0 && (
                <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-[length:var(--text-card)] font-bold text-navy">
                    Popular in {categoryName || 'BlogSphere'}
                  </h3>
                  <div className="flex flex-col divide-y divide-border">
                    {relatedBlogs.slice(0, 3).map((item) => (
                      <Link
                        key={item._id}
                        to={`/blog/${item.slug || item.suggestedSlug || item._id}`}
                        className="group flex flex-col gap-1 py-3 first:pt-0 last:pb-0"
                      >
                        <span className="line-clamp-2 text-[length:var(--text-small)] font-semibold text-navy transition-colors group-hover:text-primary">
                          {item.title || item.seoTitle}
                        </span>
                        <span className="text-[length:var(--text-small)] text-muted">
                          {item.createdAt
                            ? new Date(item.createdAt).toLocaleDateString()
                            : 'Recent'}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </Container>
      </section>

      <RelatedPosts
        blogs={relatedBlogs}
        categoryName={categoryName}
        categorySlug={categorySlug}
      />

      <NewsletterSection />
    </>
  );
}
