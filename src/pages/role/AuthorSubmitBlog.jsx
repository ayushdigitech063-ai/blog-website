import { Editor } from '@tinymce/tinymce-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { FaChevronDown } from 'react-icons/fa';
import { FaPlus, FaTrash } from 'react-icons/fa';
import Guidelines from '../../components/submit-blog/Guidelines';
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
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [subDropdownOpen, setSubDropdownOpen] = useState(false);
  const catDropdownRef = useRef(null);
  const subDropdownRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (catDropdownRef.current && !catDropdownRef.current.contains(e.target)) {
        setCatDropdownOpen(false);
      }
      if (subDropdownRef.current && !subDropdownRef.current.contains(e.target)) {
        setSubDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);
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

  const availableSubcategories = selectedCategories.flatMap((sel) => {
    const catObj = categories.find((c) => c._id === sel.category);
    const subs = Array.isArray(catObj?.subCategories) ? catObj.subCategories : [];
    return subs.map((s) => ({ ...s, parentCategoryId: sel.category, parentCategoryName: catObj?.name }));
  });

  const toggleCategorySelection = (catId) => {
    setSelectedCategories((prev) => {
      const exists = prev.some((item) => item.category === catId);
      const next = exists
        ? prev.filter((item) => item.category !== catId)
        : [...prev, { category: catId, subcategories: [] }];
      setForm((f) => ({
        ...f,
        category: next[0]?.category || '',
        subcategory: next[0]?.subcategories?.[0] || '',
      }));
      return next;
    });
    setErrors((prev) => ({ ...prev, category: undefined }));
  };

  const toggleSubcategorySelection = (parentCatId, subId) => {
    setSelectedCategories((prev) => {
      const next = prev.map((item) => {
        if (item.category !== parentCatId) return item;
        const hasSub = item.subcategories.includes(subId);
        return {
          ...item,
          subcategories: hasSub
            ? item.subcategories.filter((id) => id !== subId)
            : [...item.subcategories, subId],
        };
      });
      const firstSub = next.flatMap((i) => i.subcategories)[0] || '';
      setForm((f) => ({ ...f, subcategory: firstSub }));
      return next;
    });
  };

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
      fd.append('categories', JSON.stringify(selectedCategories));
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

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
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
          <div ref={catDropdownRef} className="relative">
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Category *
            </label>
            <button
              type="button"
              disabled={catsLoading}
              onClick={() => {
                setCatDropdownOpen((p) => !p);
                setSubDropdownOpen(false);
              }}
              className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-border bg-white px-3.5 py-2 text-left text-sm text-dark-navy transition-colors hover:border-primary/60 focus:border-primary focus:outline-none"
            >
              <span className="truncate">
                {selectedCategories.length > 0
                  ? categories
                      .filter((c) => selectedCategories.some((s) => s.category === c._id))
                      .map((c) => c.name)
                      .join(', ')
                  : 'Select category'}
              </span>
              <FaChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-200 ${
                  catDropdownOpen ? 'rotate-180 text-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {catDropdownOpen && (
              <div className="absolute z-20 mt-1.5 max-h-60 w-full overflow-y-auto rounded-xl border border-border bg-white p-1.5 shadow-xl ring-1 ring-black/5">
                {categories.map((cat) => {
                  const isSelected = selectedCategories.some((c) => c.category === cat._id);
                  return (
                    <label
                      key={cat._id}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                        isSelected
                          ? 'bg-primary/5 font-semibold text-primary'
                          : 'text-dark-navy hover:bg-background'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleCategorySelection(cat._id)}
                        className="h-4 w-4 rounded border-border accent-primary"
                      />
                      <span className="truncate">{cat.name}</span>
                    </label>
                  );
                })}
              </div>
            )}
            {errors.category && (
              <p className="mt-1 text-xs text-red-600">{errors.category}</p>
            )}
          </div>

          <div ref={subDropdownRef} className="relative">
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Subcategory
            </label>
            <button
              type="button"
              disabled={!availableSubcategories.length}
              onClick={() => {
                setSubDropdownOpen((p) => !p);
                setCatDropdownOpen(false);
              }}
              className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-border bg-white px-3.5 py-2 text-left text-sm text-dark-navy transition-colors hover:border-primary/60 focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:bg-background disabled:text-muted"
            >
              <span className="truncate">
                {selectedCategories.some((s) => s.subcategories.length > 0)
                  ? availableSubcategories
                      .filter((sub) =>
                        selectedCategories
                          .find((c) => c.category === sub.parentCategoryId)
                          ?.subcategories.includes(sub._id)
                      )
                      .map((sub) => sub.name)
                      .join(', ')
                  : 'Select subcategory'}
              </span>
              <FaChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-200 ${
                  subDropdownOpen ? 'rotate-180 text-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {subDropdownOpen && availableSubcategories.length > 0 && (
              <div className="absolute z-20 mt-1.5 max-h-60 w-full overflow-y-auto rounded-xl border border-border bg-white p-1.5 shadow-xl ring-1 ring-black/5">
                {availableSubcategories.map((sub) => {
                  const parentSel = selectedCategories.find(
                    (c) => c.category === sub.parentCategoryId
                  );
                  const isSelected = parentSel?.subcategories.includes(sub._id);
                  return (
                    <label
                      key={`${sub.parentCategoryId}-${sub._id}`}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                        isSelected
                          ? 'bg-primary/5 font-semibold text-primary'
                          : 'text-dark-navy hover:bg-background'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(isSelected)}
                        onChange={() =>
                          toggleSubcategorySelection(sub.parentCategoryId, sub._id)
                        }
                        className="h-4 w-4 rounded border-border accent-primary"
                      />
                      <span className="truncate">{sub.name}</span>
                    </label>
                  );
                })}
              </div>
            )}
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
                return uploadEditorImage(blobInfo.blob(), blobInfo.filename());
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Featured Image File{' '}
              <span className="font-normal text-muted">
                (Recommended Size: 1200 × 630 px (1.91:1 ratio))
              </span>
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
        <aside className="space-y-6 lg:sticky lg:top-6 lg:col-span-4">
          <SeoScorePanel seoResult={seoResult} />
          <Guidelines />
        </aside>
      </div>
    </div>
  );
}
