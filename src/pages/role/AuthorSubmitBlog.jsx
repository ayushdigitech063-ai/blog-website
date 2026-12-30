import { Editor } from '@tinymce/tinymce-react';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash } from 'react-icons/fa';
import SeoScorePanel from '../../components/submit-blog/SeoScorePanel';
import {
  createAdminBlog,
  getAdminBlogDetails,
  updateAdminBlog,
} from '../../services/blogService';
import { getPublicCategories } from '../../services/categoryService';
import { uploadEditorImage } from '../../services/guestBlogService';
import { calculateSeoScore } from '../../utils/seoScore';
import { validateAdminBlog } from '../../validations/blogManagementSchema';

const INITIAL_FORM = {
  title: '',
  slug: '',
  category: '',
  subcategory: '',
  shortDescription: '',
  content: '',
  metaTitle: '',
  focusKeyword: '',
  secondaryKeywords: '',
  metaDescription: '',
  featuredImageUrl: '',
  featuredImageAlt: '',
  featuredImageSize: 'original',
  status: 'draft',
};

export default function AuthorSubmitBlog({
  blogId = null,
  onSaved,
  onCancel,
}) {
  const isEdit = Boolean(blogId);
  const [categories, setCategories] = useState([]);
  const [catsLoading, setCatsLoading] = useState(true);
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    let active = true;
    setCatsLoading(true);
    getPublicCategories()
      .then((list) => {
        if (active) setCategories(Array.isArray(list) ? list : []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setCatsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  const [featuredImage, setFeaturedImage] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!blogId) {
      setForm(INITIAL_FORM);
      setFaqs([]);
      setFeaturedImage(null);
      return;
    }
    let active = true;
    getAdminBlogDetails(blogId)
      .then((b) => {
        if (!active || !b) return;
        const firstCat = b.categories?.[0];
        setForm({
          title: b.title || '',
          slug: b.slug || '',
          category: firstCat?.category?._id || firstCat?.category || '',
          subcategory:
            firstCat?.subcategories?.[0]?._id ||
            firstCat?.subcategories?.[0] ||
            '',
          shortDescription: b.shortDescription || '',
          content: b.content || '',
          metaTitle: b.metaTitle || b.seoTitle || '',
          focusKeyword: b.focusKeyword || '',
          secondaryKeywords: Array.isArray(b.secondaryKeywords)
            ? b.secondaryKeywords.join(', ')
            : '',
          metaDescription: b.metaDescription || '',
          featuredImageUrl: b.featuredImage?.url || '',
          featuredImageAlt: b.featuredImage?.altText || '',
          featuredImageSize: b.featuredImage?.sizeOption || 'original',
          status: b.status || 'draft',
        });
        setFaqs(Array.isArray(b.faqs) ? b.faqs : []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [blogId]);

  const selectedCat = categories.find((c) => c._id === form.category);
  const subcategories = selectedCat?.subCategories || [];

  const seoResult = useMemo(
    () =>
      calculateSeoScore({
        title: form.title || form.metaTitle,
        seoTitle: form.metaTitle,
        metaDescription: form.metaDescription,
        suggestedSlug: form.slug,
        focusKeyword: form.focusKeyword,
        shortDescription: form.shortDescription,
        content: form.content,
        hasFeaturedImage: Boolean(featuredImage || form.featuredImageUrl),
        featuredImageAlt: form.featuredImageAlt,
      }),
    [
      form.title,
      form.metaTitle,
      form.metaDescription,
      form.slug,
      form.focusKeyword,
      form.shortDescription,
      form.content,
      featuredImage,
      form.featuredImageUrl,
      form.featuredImageAlt,
    ]
  );

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'category' ? { subcategory: '' } : {}),
    }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleAddFaq = () => {
    if (!faqQuestion.trim() || !faqAnswer.trim()) return;
    setFaqs((prev) => [
      ...prev,
      { question: faqQuestion.trim(), answer: faqAnswer.trim() },
    ]);
    setFaqQuestion('');
    setFaqAnswer('');
  };

  const handleRemoveFaq = (idx) => {
    setFaqs((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateAdminBlog({ ...form, faqs });
    if (!validation.success) {
      setErrors(validation.errors);
      toast.error('Please fix the highlighted fields');
      return;
    }

    try {
      setSubmitting(true);
      const fd = new FormData();
      fd.append('title', form.title.trim());
      if (form.slug.trim()) fd.append('slug', form.slug.trim());
      fd.append(
        'categories',
        JSON.stringify([
          {
            category: form.category,
            subcategories: form.subcategory ? [form.subcategory] : [],
          },
        ])
      );
      fd.append('shortDescription', form.shortDescription.trim());
      fd.append('content', form.content);
      fd.append('metaTitle', form.metaTitle.trim());
      fd.append('focusKeyword', form.focusKeyword.trim());
      const secKeywords = form.secondaryKeywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean);
      fd.append('secondaryKeywords', JSON.stringify(secKeywords));
      fd.append('metaDescription', form.metaDescription.trim());
      if (form.featuredImageUrl.trim()) {
        fd.append('featuredImageUrl', form.featuredImageUrl.trim());
      }
      fd.append('featuredImageAlt', form.featuredImageAlt.trim());
      fd.append('featuredImageSize', form.featuredImageSize);
      fd.append('faqs', JSON.stringify(faqs));
      fd.append('authorType', 'user');
      fd.append('status', form.status);
      if (featuredImage instanceof File) {
        fd.append('featuredImage', featuredImage);
      }

      if (isEdit) {
        await updateAdminBlog(blogId, fd);
        toast.success('Blog updated successfully');
      } else {
        await createAdminBlog(fd);
        toast.success('Blog submitted successfully');
        setForm(INITIAL_FORM);
        setFeaturedImage(null);
        setFaqs([]);
      }
      setErrors({});
      onSaved?.();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to submit blog');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-navy">
            {isEdit ? 'Edit Blog' : 'Submit Blog'}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {isEdit
              ? 'Update blog details and content.'
              : 'Create and publish or save a draft blog post.'}
          </p>
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-lg border border-border bg-white px-4 py-2 text-sm font-semibold text-dark-navy hover:bg-background"
          >
            Back to Blogs
          </button>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Blog Title *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={handleChange('title')}
              placeholder="Enter blog title"
              className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-600">{errors.title}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Slug (Optional)
            </label>
            <input
              type="text"
              value={form.slug}
              onChange={handleChange('slug')}
              placeholder="e.g. my-blog-slug"
              className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Category *
            </label>
            <select
              value={form.category}
              onChange={handleChange('category')}
              disabled={catsLoading}
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs text-red-600">{errors.category}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Subcategory
            </label>
            <select
              value={form.subcategory}
              onChange={handleChange('subcategory')}
              disabled={!subcategories.length}
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            >
              <option value="">Select subcategory</option>
              {subcategories.map((sub) => (
                <option key={sub._id} value={sub._id}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-dark-navy">
            Short Description *
          </label>
          <textarea
            rows={2}
            value={form.shortDescription}
            onChange={handleChange('shortDescription')}
            placeholder="Write a brief summary (min 10 characters)"
            className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
          />
          {errors.shortDescription && (
            <p className="mt-1 text-xs text-red-600">{errors.shortDescription}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-dark-navy">
            Blog Content *
          </label>
          <Editor
            tinymceScriptSrc="/tinymce/tinymce.min.js"
            licenseKey="gpl"
            value={form.content}
            onEditorChange={(val) => {
              setForm((prev) => ({ ...prev, content: val }));
              setErrors((prev) => ({ ...prev, content: '' }));
            }}
            init={{
              height: 360,
              menubar: false,
              branding: false,
              plugins: ['lists', 'link', 'image', 'code', 'wordcount'],
              toolbar:
                'undo redo | blocks | bold italic underline | alignleft aligncenter alignright | bullist numlist | link image | removeformat',
              images_upload_handler: async (blobInfo) => {
                const file = blobInfo.blob();
                const res = await uploadEditorImage(file);
                return res.url;
              },
            }}
          />
          {errors.content && (
            <p className="mt-1 text-xs text-red-600">{errors.content}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Meta Title (max 70 chars)
            </label>
            <input
              type="text"
              maxLength={70}
              value={form.metaTitle}
              onChange={handleChange('metaTitle')}
              placeholder="Enter meta title"
              className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
            {errors.metaTitle && (
              <p className="mt-1 text-xs text-red-600">{errors.metaTitle}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Focus Keyword
            </label>
            <input
              type="text"
              value={form.focusKeyword}
              onChange={handleChange('focusKeyword')}
              placeholder="e.g. react hooks"
              className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-dark-navy">
            Secondary Keywords (comma-separated)
          </label>
          <input
            type="text"
            value={form.secondaryKeywords}
            onChange={handleChange('secondaryKeywords')}
            placeholder="e.g. useEffect, useState"
            className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-dark-navy">
            Meta Description (max 160 chars)
          </label>
          <textarea
            rows={2}
            maxLength={160}
            value={form.metaDescription}
            onChange={handleChange('metaDescription')}
            placeholder="Enter meta description"
            className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
          />
          {errors.metaDescription && (
            <p className="mt-1 text-xs text-red-600">{errors.metaDescription}</p>
          )}
        </div>

        <SeoScorePanel seoResult={seoResult} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Featured Image File
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setFeaturedImage(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-border px-3 py-1.5 text-sm text-dark-navy"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Or Featured Image URL
            </label>
            <input
              type="url"
              value={form.featuredImageUrl}
              onChange={handleChange('featuredImageUrl')}
              placeholder="https://..."
              className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
            {errors.featuredImageUrl && (
              <p className="mt-1 text-xs text-red-600">{errors.featuredImageUrl}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Featured Image Alt Text
            </label>
            <input
              type="text"
              value={form.featuredImageAlt}
              onChange={handleChange('featuredImageAlt')}
              placeholder="Describe the image"
              className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Featured Image Size
            </label>
            <select
              value={form.featuredImageSize}
              onChange={handleChange('featuredImageSize')}
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            >
              <option value="original">Original</option>
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-border bg-background p-4">
          <p className="text-xs font-semibold text-dark-navy">FAQs (Optional)</p>
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="flex items-start justify-between gap-2 rounded-lg border border-border bg-white p-3 text-xs"
            >
              <div>
                <p className="font-semibold text-dark-navy">{faq.question}</p>
                <p className="mt-1 text-text-secondary">{faq.answer}</p>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveFaq(idx)}
                className="cursor-pointer text-red-600 hover:text-red-700"
              >
                <FaTrash />
              </button>
            </div>
          ))}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <input
              type="text"
              value={faqQuestion}
              onChange={(e) => setFaqQuestion(e.target.value)}
              placeholder="FAQ Question"
              className="rounded-lg border border-border bg-white px-3 py-2 text-xs text-dark-navy focus:border-primary focus:outline-none"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={faqAnswer}
                onChange={(e) => setFaqAnswer(e.target.value)}
                placeholder="FAQ Answer"
                className="flex-1 rounded-lg border border-border bg-white px-3 py-2 text-xs text-dark-navy focus:border-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddFaq}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-light-blue px-3 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-white"
              >
                <FaPlus className="text-[10px]" />
                Add
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-dark-navy">Status:</label>
            <select
              value={form.status}
              onChange={handleChange('status')}
              className="rounded-lg border border-border bg-white px-3 py-1.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="cursor-pointer rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {submitting ? 'Submitting...' : 'Submit Blog'}
          </button>
        </div>
      </form>
    </div>
  );
}
