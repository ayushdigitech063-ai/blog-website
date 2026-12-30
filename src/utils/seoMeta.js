import { getBlogDetails } from '../services/blogService';
import { getPublicPageSeo } from '../services/pageSeoService';

function upsertMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href) {
  if (!href) return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyBlogSeoMeta(blog) {
  if (!blog) return;

  const title = blog.metaTitle;
  const description = blog.metaDescription;
  const keyword = blog.focusKeyword || '';
  const image = blog.featuredImage?.url || '';
  const canonicalUrl = `${window.location.origin}/blog/${blog.slug || blog._id}`;

  document.title = `${title}`;

  upsertCanonicalLink(canonicalUrl);
  upsertMetaTag('name', 'robots', 'index, follow');
  upsertMetaTag('name', 'description', description);
  upsertMetaTag('name', 'keywords', keyword);

  upsertMetaTag('property', 'og:type', 'article');
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:image', image);
  upsertMetaTag('property', 'og:url', canonicalUrl);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:image', image);
}

export async function fetchAndApplyBlogSeoMeta(idOrSlug) {
  if (!idOrSlug) return;
  const blog = await getBlogDetails(idOrSlug);
  applyBlogSeoMeta(blog);
  return blog;
}

export function applyPageSeoMeta(pageData, slug) {
  if (!pageData) return;

  const seo = pageData.seoMeta || pageData;
  const title = seo.metaTitle || pageData.pageName || 'BlogSphere';
  const description = seo.metaDescription || '';
  const keywordsList = [
    ...(seo.focusKeyword ? [seo.focusKeyword] : []),
    ...(Array.isArray(seo.secondaryKeywords) ? seo.secondaryKeywords : []),
  ].filter(Boolean);
  const keywords = keywordsList.join(', ');
  const path = slug === 'home' ? '/' : `/${slug}`;
  const canonicalUrl = `${window.location.origin}${path}`;

  document.title = `${title}`;

  upsertCanonicalLink(canonicalUrl);
  upsertMetaTag('name', 'robots', 'index, follow');
  upsertMetaTag('name', 'description', description);
  upsertMetaTag('name', 'keywords', keywords);

  upsertMetaTag('property', 'og:type', 'website');
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', canonicalUrl);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
}

export async function fetchAndApplyPageSeoMeta(slug) {
  if (!slug) return;
  const pageData = await getPublicPageSeo(slug);
  applyPageSeoMeta(pageData, slug);
  return pageData;
}
