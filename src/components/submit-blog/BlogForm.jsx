import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Editor } from '@tinymce/tinymce-react';
import {
  FaCloudUploadAlt,
  FaEdit,
  FaEnvelope,
  FaFileAlt,
  FaPaperPlane,
  FaPhoneAlt,
  FaPlus,
  FaQuestionCircle,
  FaThLarge,
  FaTrash,
  FaUser,
} from 'react-icons/fa';
import { getPublicCategories } from '../../services/categoryService';
import { submitGuestBlog, uploadEditorImage } from '../../services/guestBlogService';
import { validateBlogSubmission } from '../../validations/blogSubmissionSchema';
import { calculateSeoScore } from '../../utils/seoScore';
import Button from '../ui/Button';
import Loader from '../ui/Loader';
import SubmissionSuccessModal from './SubmissionSuccessModal';

export default function BlogForm({ onSeoChange }) {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    subcategory: '',
    shortDescription: '',
    content: '',
    title: '',
    metaTitle: '',
    focusKeyword: '',
    secondaryKeywords: '',
    metaDescription: '',
    suggestedSlug: '',
    faqs: [{ question: '', answer: '' }],
    image: null,
    imageSize: 'original',
    agreed: false,
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadCategories() {
      try {
        const data = await getPublicCategories();
        if (active) {
          setCategories(Array.isArray(data) ? data : []);
        }
      } catch {
        // Keep empty if fetch fails
      }
    }
    loadCategories();
    return () => {
      active = false;
    };
  }, []);

  const seoResult = useMemo(
    () =>
      calculateSeoScore({
        title: form.title || form.metaTitle,
        seoTitle: form.metaTitle,
        metaDescription: form.metaDescription,
        suggestedSlug: form.suggestedSlug,
        focusKeyword: form.focusKeyword,
        shortDescription: form.shortDescription,
        content: form.content,
        hasFeaturedImage: Boolean(form.image),
      }),
    [
      form.title,
      form.metaTitle,
      form.metaDescription,
      form.suggestedSlug,
      form.focusKeyword,
      form.shortDescription,
      form.content,
      form.image,
    ]
  );

  useEffect(() => {
    onSeoChange?.(seoResult);
  }, [seoResult, onSeoChange]);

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

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setForm((prev) => ({ ...prev, image: file }));
    setErrors((prev) => ({ ...prev, image: undefined }));
  };

  const handleFaqChange = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      faqs: prev.faqs.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleAddFaq = () => {
    setForm((prev) => ({
      ...prev,
      faqs: [...prev.faqs, { question: '', answer: '' }],
    }));
  };

  const handleRemoveFaq = (index) => {
    setForm((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, idx) => idx !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateBlogSubmission(form);
    if (!validation.success) {
      setErrors(validation.errors);
      setSubmitted(false);
      toast.error('Please fix the highlighted form errors');
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('name', form.name.trim());
      formData.append('email', form.email.trim());
      formData.append('phone', form.phone.trim());
      formData.append(
        'categories',
        JSON.stringify([
          {
            category: form.category,
            subcategories: form.subcategory ? [form.subcategory] : [],
          },
        ])
      );
      formData.append('shortDescription', form.shortDescription.trim());
      formData.append('content', form.content);
      formData.append('title', form.title.trim());
      formData.append('metaTitle', form.metaTitle.trim());
      formData.append('focusKeyword', form.focusKeyword.trim());
      const secKeywords = form.secondaryKeywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean);
      formData.append('secondaryKeywords', JSON.stringify(secKeywords));
      formData.append('suggestedSlug', form.suggestedSlug.trim());
      formData.append('metaDescription', form.metaDescription.trim());
      formData.append('featuredImageSize', form.imageSize);
      formData.append('agreedToTerms', String(form.agreed));

      const validFaqs = form.faqs.filter(
        (f) => f.question.trim() || f.answer.trim()
      );
      formData.append('faqs', JSON.stringify(validFaqs));

      if (form.image) {
        formData.append('featuredImage', form.image);
      }

      await submitGuestBlog(formData);
      toast.success('Guest blog submitted successfully!');
      setSubmitted(true);
      setForm({
        name: '',
        email: '',
        phone: '',
        category: '',
        subcategory: '',
        shortDescription: '',
        content: '',
        title: '',
        metaTitle: '',
        focusKeyword: '',
        secondaryKeywords: '',
        metaDescription: '',
        suggestedSlug: '',
        faqs: [{ question: '', answer: '' }],
        image: null,
        imageSize: 'original',
        agreed: false,
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to submit blog');
    } finally {
      setSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full rounded-lg border border-border bg-white py-2.5 pl-10 pr-4 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none';

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex items-start gap-4 border-b border-border pb-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
          <FaEdit className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-[length:var(--text-section)] font-bold text-navy">
            Blog Submission Form
          </h2>
          <p className="mt-0.5 text-[length:var(--text-small)] text-muted">
            Fill out the form below to submit your blog. Our team will review it and get back to you soon.
          </p>
        </div>
      </div>

      {submitted && (
        <div className="mb-6 rounded-xl border border-primary/30 bg-primary/5 p-4 text-[length:var(--text-small)] font-medium text-primary">
          Thank you! Your guest blog submission has been received for editorial review.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="guest-name"
              className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Your Name <span className="text-primary">*</span>
            </label>
            <div className="relative">
              <FaUser
                className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="guest-name"
                type="text"
                required
                value={form.name}
                onChange={handleChange('name')}
                placeholder="Enter your name"
                className={inputBaseClass}
              />
            </div>
            {errors.name && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="guest-email"
              className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Your Email <span className="text-primary">*</span>
            </label>
            <div className="relative">
              <FaEnvelope
                className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="guest-email"
                type="email"
                required
                value={form.email}
                onChange={handleChange('email')}
                placeholder="Enter your email address"
                className={inputBaseClass}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">{errors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="guest-phone"
            className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
          >
            Phone Number <span className="text-primary">*</span>
          </label>
          <div className="relative">
            <FaPhoneAlt
              className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="guest-phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange('phone')}
              placeholder="Enter your phone number"
              className={inputBaseClass}
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-[length:var(--text-small)] text-red-600">{errors.phone}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="guest-category"
              className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Category <span className="text-primary">*</span>
            </label>
            <div className="relative">
              <FaThLarge
                className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <select
                id="guest-category"
                required
                value={form.category}
                onChange={handleChange('category')}
                className={inputBaseClass}
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            {errors.category && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">{errors.category}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="guest-subcategory"
              className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Subcategory <span className="text-primary">*</span>
            </label>
            <div className="relative">
              <FaThLarge
                className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <select
                id="guest-subcategory"
                required
                disabled={!form.category}
                value={form.subcategory}
                onChange={handleChange('subcategory')}
                className={`${inputBaseClass} disabled:cursor-not-allowed disabled:bg-background disabled:text-muted`}
              >
                <option value="">
                  {form.category ? 'Select subcategory' : 'Select category first'}
                </option>
                {subcategories.map((sub) => (
                  <option key={sub._id} value={sub._id}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </div>
            {errors.subcategory && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">{errors.subcategory}</p>
            )}
          </div>
        </div>
            <div>
            <label
              htmlFor="guest-blog-title"
              className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Blog Title
            </label>
            <input
              id="guest-blog-title"
              type="text"
              value={form.title}
              onChange={handleChange('title')}
              placeholder="Enter blog title"
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
            />
            {errors.title && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                {errors.title}
              </p>
            )}
          </div>

        <div>
          <label
            htmlFor="guest-short-desc"
            className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
          >
            Short Description <span className="text-primary">*</span>
          </label>
          <div className="relative">
            <FaFileAlt
              className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="guest-short-desc"
              type="text"
              required
              value={form.shortDescription}
              onChange={handleChange('shortDescription')}
              placeholder="Write a short summary of your blog..."
              className={inputBaseClass}
            />
          </div>
          <p className="mt-1 text-[length:var(--text-small)] text-muted">
            {form.shortDescription.length} characters / Recommended 150–200
          </p>
          {errors.shortDescription && (
            <p className="mt-1 text-[length:var(--text-small)] text-red-600">
              {errors.shortDescription}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="guest-content"
            className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
          >
            Blog Content <span className="text-primary">*</span>
          </label>
          <div className="overflow-hidden rounded-lg border border-border bg-white focus-within:border-primary">
            <Editor
              id="guest-content"
              tinymceScriptSrc="/tinymce/tinymce.min.js"
              licenseKey="gpl"
              value={form.content}
              onEditorChange={(newContent) => {
                setForm((prev) => ({ ...prev, content: newContent }));
                setErrors((prev) => ({ ...prev, content: undefined }));
              }}
              init={{
                height: 320,
                menubar: false,
                branding: false,
                plugins: ['lists', 'link', 'image', 'code', 'table', 'wordcount'],
                toolbar:
                  'undo redo | blocks | bold italic underline | alignleft aligncenter alignright | bullist numlist | link image | removeformat',
                placeholder: 'Write your blog content here...',
                images_upload_handler: async (blobInfo) => {
                  return uploadEditorImage(blobInfo.blob(), blobInfo.filename());
                },
                content_style:
                  'body { font-family: Figtree, sans-serif; font-size: 14px; color: #0f172a; }',
              }}
            />
          </div>
          {errors.content && (
            <p className="mt-1 text-[length:var(--text-small)] text-red-600">{errors.content}</p>
          )}
        </div>

        <div className="space-y-4 rounded-xl border border-border bg-background p-4">
          <h3 className="text-[length:var(--text-card)] font-bold text-navy">
            SEO Details (Optional)
          </h3>


          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="guest-meta-title"
                className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
              >
                Meta Title
              </label>
              <input
                id="guest-meta-title"
                type="text"
                maxLength={70}
                value={form.metaTitle}
                onChange={handleChange('metaTitle')}
                placeholder="Enter meta title (max 70 chars)"
                className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
              />
              <p className="mt-1 text-[length:var(--text-small)] text-muted">
                {form.metaTitle.length} characters / Recommended 30–60
              </p>
              {errors.metaTitle && (
                <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                  {errors.metaTitle}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="guest-focus-keyword"
                className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
              >
                Focus Keyword
              </label>
              <input
                id="guest-focus-keyword"
                type="text"
                value={form.focusKeyword}
                onChange={handleChange('focusKeyword')}
                placeholder="e.g. technical seo"
                className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
              />
              {errors.focusKeyword && (
                <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                  {errors.focusKeyword}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="guest-secondary-keywords"
              className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Secondary Keywords
            </label>
            <input
              id="guest-secondary-keywords"
              type="text"
              value={form.secondaryKeywords}
              onChange={handleChange('secondaryKeywords')}
              placeholder="Comma-separated keywords (e.g. on-page seo, core web vitals)"
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
            />
            {errors.secondaryKeywords && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                {errors.secondaryKeywords}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="guest-suggested-slug"
              className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Suggested Slug
            </label>
            <input
              id="guest-suggested-slug"
              type="text"
              value={form.suggestedSlug}
              onChange={handleChange('suggestedSlug')}
              placeholder="e.g. technical-seo-guide"
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
            />
            {errors.suggestedSlug && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                {errors.suggestedSlug}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="guest-meta-description"
              className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Meta Description
            </label>
            <textarea
              id="guest-meta-description"
              rows={2}
              maxLength={160}
              value={form.metaDescription}
              onChange={handleChange('metaDescription')}
              placeholder="Enter meta description (max 160 chars)"
              className="w-full resize-y rounded-lg border border-border bg-white px-3.5 py-2.5 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
            />
            <p className="mt-1 text-[length:var(--text-small)] text-muted">
              {form.metaDescription.length} characters / Recommended 120–160
            </p>
            {errors.metaDescription && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                {errors.metaDescription}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label
              htmlFor="guest-image"
              className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Upload Image <span className="text-primary">*</span>
            </label>
            <label
              htmlFor="guest-image"
              className="flex h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-background px-4 text-center transition-colors hover:border-primary"
            >
              <FaCloudUploadAlt className="mb-2 h-6 w-6 text-primary" aria-hidden="true" />
              <span className="text-[length:var(--text-small)] font-medium text-navy">
                {form.image ? form.image.name : 'Click to upload or drag and drop'}
              </span>
              <span className="mt-0.5 text-[length:var(--text-small)] text-muted">
                JPG, PNG (Max 2MB)
              </span>
              <input
                id="guest-image"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                required
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            {errors.image && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">{errors.image}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="guest-image-size"
              className="mb-1.5 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Image Size
            </label>
            <select
              id="guest-image-size"
              value={form.imageSize}
              onChange={handleChange('imageSize')}
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-[length:var(--text-small)] text-navy focus:border-primary focus:outline-none"
            >
              <option value="original">Original</option>
              <option value="small">Small (400px)</option>
              <option value="medium">Medium (800px)</option>
              <option value="large">Large (1200px)</option>
            </select>
            {errors.imageSize && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                {errors.imageSize}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-semibold text-navy">
              <FaQuestionCircle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>FAQ (Optional)</span>
            </span>
            <Button
              type="button"
              variant="outline-primary"
              onClick={handleAddFaq}
              className="rounded-full px-3.5 py-1.5"
            >
              <FaPlus className="h-3 w-3" aria-hidden="true" />
              <span>Add FAQ</span>
            </Button>
          </div>

          <div className="space-y-3">
            {form.faqs.map((faq, index) => (
              <div
                key={index}
                className="space-y-3 rounded-xl border border-border bg-background p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[length:var(--text-small)] font-semibold text-navy">
                    FAQ #{index + 1}
                  </span>
                  {form.faqs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveFaq(index)}
                      className="inline-flex items-center gap-1 text-[length:var(--text-small)] font-medium text-muted hover:text-red-600"
                      aria-label={`Remove FAQ ${index + 1}`}
                    >
                      <FaTrash className="h-3 w-3" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                  placeholder="Enter question"
                  className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
                />

                <textarea
                  rows={2}
                  value={faq.answer}
                  onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                  placeholder="Enter answer"
                  className="w-full resize-y rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="flex items-center gap-2.5 text-[length:var(--text-small)] text-navy">
            <input
              type="checkbox"
              required
              checked={form.agreed}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, agreed: e.target.checked }));
                setErrors((prev) => ({ ...prev, agreed: undefined }));
              }}
              className="h-4 w-4 rounded border-border accent-primary"
            />
            <span>
              I agree to the{' '}
              <a href="#terms" className="font-medium text-primary hover:underline">
                Terms &amp; Conditions
              </a>{' '}
              and{' '}
              <a href="#guidelines" className="font-medium text-primary hover:underline">
                Content Guidelines
              </a>{' '}
              <span className="text-primary">*</span>
            </span>
          </label>
          {errors.agreed && (
            <p className="mt-1 text-[length:var(--text-small)] text-red-600">{errors.agreed}</p>
          )}
        </div>

        <div>
          <Button
            type="submit"
            disabled={submitting}
            variant="primary"
            className="rounded-full px-7 py-3 disabled:opacity-60"
          >
            {submitting ? (
              <Loader size="sm" />
            ) : (
              <FaPaperPlane className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{submitting ? 'Submitting...' : 'Submit Blog'}</span>
          </Button>
        </div>
      </form>

      <SubmissionSuccessModal
        isOpen={submitted}
        onClose={() => setSubmitted(false)}
      />
    </div>
  );
}
