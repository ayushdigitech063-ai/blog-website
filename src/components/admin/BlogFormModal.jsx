import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Editor } from '@tinymce/tinymce-react';
import { FaPlus, FaTimes, FaTrash } from 'react-icons/fa';
import {
  createAdminBlog,
  getAdminBlogDetails,
  updateAdminBlog,
} from '../../services/blogService';
import { getPublicCategories } from '../../services/categoryService';
import { uploadEditorImage } from '../../services/guestBlogService';
import { calculateSeoScore } from '../../utils/seoScore';
import { validateAdminBlog } from '../../validations/blogManagementSchema';
import SeoScorePanel from '../submit-blog/SeoScorePanel';
import Button from '../ui/Button';
import Loader from '../ui/Loader';

const INITIAL_FORM = {
  title: '',
  slug: '',
  category: '',
  subcategory: '',
  shortDescription: '',
  content: '',
  seoTitle: '',
  focusKeyword: '',
  metaDescription: '',
  featuredImageAlt: '',
  featuredImageSize: 'original',
  status: 'draft',
  faqs: [{ question: '', answer: '' }],
  image: null,
};

export default function BlogFormModal({ isOpen, onClose, blogId = null, onSaved }) {
  const isEdit = Boolean(blogId);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;

    getPublicCategories()
      .then((data) => {
        if (active) setCategories(Array.isArray(data) ? data : []);
      })
      .catch(() => {});

    if (!blogId) {
      setForm(INITIAL_FORM);
      setErrors({});
      return () => {
        active = false;
      };
    }

    async function loadDetails() {
      try {
        setLoadingDetails(true);
        const blog = await getAdminBlogDetails(blogId);
        if (active && blog) {
          const firstCat = blog.categories?.[0];
          setForm({
            title: blog.title || '',
            slug: blog.slug || '',
            category: firstCat?.category?._id || firstCat?.category || '',
            subcategory:
              firstCat?.subcategories?.[0]?._id || firstCat?.subcategories?.[0] || '',
            shortDescription: blog.shortDescription || '',
            content: blog.content || '',
            seoTitle: blog.seoTitle || '',
            focusKeyword: blog.focusKeyword || '',
            metaDescription: blog.metaDescription || '',
            featuredImageAlt: blog.featuredImage?.altText || '',
            featuredImageSize: blog.featuredImage?.sizeOption || 'original',
            status: blog.status || 'draft',
            faqs: blog.faqs?.length ? blog.faqs : [{ question: '', answer: '' }],
            image: null,
          });
          setErrors({});
        }
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to load blog details');
        onClose();
      } finally {
        if (active) setLoadingDetails(false);
      }
    }

    loadDetails();
    return () => {
      active = false;
    };
  }, [isOpen, blogId, onClose]);

  const seoResult = useMemo(
    () =>
      calculateSeoScore({
        title: form.title,
        seoTitle: form.seoTitle,
        metaDescription: form.metaDescription,
        suggestedSlug: form.slug,
        focusKeyword: form.focusKeyword,
        shortDescription: form.shortDescription,
        content: form.content,
        hasFeaturedImage: Boolean(form.image),
        featuredImageAlt: form.featuredImageAlt,
      }),
    [
      form.title,
      form.seoTitle,
      form.metaDescription,
      form.slug,
      form.focusKeyword,
      form.shortDescription,
      form.content,
      form.image,
      form.featuredImageAlt,
    ]
  );

  if (!isOpen) return null;

  const selectedCategoryObj = categories.find((c) => c._id === form.category);
  const subcategories = Array.isArray(selectedCategoryObj?.subCategories)
    ? selectedCategoryObj.subCategories
    : [];

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'category' ? { subcategory: '' } : {}),
    }));
    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
      ...(field === 'category' ? { subcategory: undefined } : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateAdminBlog(form, isEdit);
    if (!validation.success) {
      setErrors(validation.errors);
      toast.error('Please fix the highlighted form errors');
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('title', form.title.trim());
      formData.append('slug', form.slug.trim());
      if (form.category) {
        formData.append(
          'categories',
          JSON.stringify([
            {
              category: form.category,
              subcategories: form.subcategory ? [form.subcategory] : [],
            },
          ])
        );
      }
      formData.append('shortDescription', form.shortDescription.trim());
      formData.append('content', form.content);
      formData.append('seoTitle', form.seoTitle.trim());
      formData.append('focusKeyword', form.focusKeyword.trim());
      formData.append('metaDescription', form.metaDescription.trim());
      formData.append('featuredImageAlt', form.featuredImageAlt.trim());
      formData.append('featuredImageSize', form.featuredImageSize);
      formData.append('status', form.status);

      const validFaqs = form.faqs.filter(
        (f) => f.question.trim() || f.answer.trim()
      );
      formData.append('faqs', JSON.stringify(validFaqs));

      if (form.image) {
        formData.append('featuredImage', form.image);
      }

      if (isEdit) {
        await updateAdminBlog(blogId, formData);
        toast.success('Blog updated successfully');
      } else {
        await createAdminBlog(formData);
        toast.success('Blog created successfully');
      }
      onSaved?.();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save blog');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
    >
      <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
          <h3
            id="blog-modal-title"
            className="text-[length:var(--text-section)] font-bold text-navy"
          >
            {isEdit ? 'Update Blog' : 'Post New Blog'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-white hover:text-navy"
            aria-label="Close modal"
          >
            <FaTimes className="h-4 w-4" />
          </button>
        </div>

        {loadingDetails ? (
          <div className="flex justify-center py-12">
            <Loader text="Loading blog details..." />
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-2xl border border-border bg-white p-6 lg:col-span-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                    Blog Title
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={handleChange('title')}
                    placeholder="Enter blog title"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={handleChange('slug')}
                    placeholder="e.g. scalable-rest-apis"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                    Category {!isEdit && <span className="text-primary">*</span>}
                  </label>
                  <select
                    value={form.category}
                    onChange={handleChange('category')}
                    className={inputClass}
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                      {errors.category}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                    Subcategory
                  </label>
                  <select
                    disabled={!form.category}
                    value={form.subcategory}
                    onChange={handleChange('subcategory')}
                    className={`${inputClass} disabled:bg-background`}
                  >
                    <option value="">Select subcategory</option>
                    {subcategories.map((sub) => (
                      <option key={sub._id} value={sub._id}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={handleChange('status')}
                    className={inputClass}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                  Short Description <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  value={form.shortDescription}
                  onChange={handleChange('shortDescription')}
                  placeholder="Write a short summary..."
                  className={inputClass}
                />
                {errors.shortDescription && (
                  <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                    {errors.shortDescription}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                  Blog Content <span className="text-primary">*</span>
                </label>
                <div className="overflow-hidden rounded-lg border border-border">
                  <Editor
                    tinymceScriptSrc="/tinymce/tinymce.min.js"
                    licenseKey="gpl"
                    value={form.content}
                    onEditorChange={(newContent) => {
                      setForm((prev) => ({ ...prev, content: newContent }));
                      setErrors((prev) => ({ ...prev, content: undefined }));
                    }}
                    init={{
                      height: 260,
                      menubar: false,
                      branding: false,
                      plugins: ['lists', 'link', 'image', 'code', 'table', 'wordcount'],
                      toolbar:
                        'undo redo | blocks | bold italic underline | bullist numlist | link image | removeformat',
                      images_upload_handler: async (blobInfo) =>
                        uploadEditorImage(blobInfo.blob(), blobInfo.filename()),
                    }}
                  />
                </div>
                {errors.content && (
                  <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                    {errors.content}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 rounded-xl border border-border bg-background p-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                    SEO Title
                  </label>
                  <input
                    type="text"
                    maxLength={70}
                    value={form.seoTitle}
                    onChange={handleChange('seoTitle')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                    Focus Keyword
                  </label>
                  <input
                    type="text"
                    value={form.focusKeyword}
                    onChange={handleChange('focusKeyword')}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                    Meta Description
                  </label>
                  <textarea
                    rows={2}
                    maxLength={160}
                    value={form.metaDescription}
                    onChange={handleChange('metaDescription')}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                    Featured Image
                  </label>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, image: e.target.files?.[0] || null }))
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                    Image Alt Text
                  </label>
                  <input
                    type="text"
                    value={form.featuredImageAlt}
                    onChange={handleChange('featuredImageAlt')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                    Image Size
                  </label>
                  <select
                    value={form.featuredImageSize}
                    onChange={handleChange('featuredImageSize')}
                    className={inputClass}
                  >
                    <option value="original">Original</option>
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[length:var(--text-small)] font-semibold text-navy">
                    FAQs (Optional)
                  </span>
                  <Button
                    type="button"
                    variant="outline-primary"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        faqs: [...prev.faqs, { question: '', answer: '' }],
                      }))
                    }
                    className="px-3 py-1"
                  >
                    <FaPlus className="h-3 w-3" />
                    <span>Add FAQ</span>
                  </Button>
                </div>
                {form.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-2 rounded-lg border border-border bg-background p-3 sm:grid-cols-2"
                  >
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          faqs: prev.faqs.map((f, i) =>
                            i === idx ? { ...f, question: e.target.value } : f
                          ),
                        }))
                      }
                      placeholder="Question"
                      className={inputClass}
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={faq.answer}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            faqs: prev.faqs.map((f, i) =>
                              i === idx ? { ...f, answer: e.target.value } : f
                            ),
                          }))
                        }
                        placeholder="Answer"
                        className={inputClass}
                      />
                      {form.faqs.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              faqs: prev.faqs.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-muted hover:text-red-600"
                        >
                          <FaTrash className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
                <Button type="button" variant="outline-primary" onClick={onClose}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={submitting}
                  variant="primary"
                  className="rounded-full px-6 disabled:opacity-60"
                >
                  {submitting ? <Loader size="sm" /> : null}
                  <span>
                    {submitting
                      ? isEdit
                        ? 'Updating...'
                        : 'Creating...'
                      : isEdit
                        ? 'Update Blog'
                        : 'Create Blog'}
                  </span>
                </Button>
              </div>
            </form>

            <div className="lg:sticky lg:top-4 lg:col-span-4">
              <SeoScorePanel seoResult={seoResult} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
