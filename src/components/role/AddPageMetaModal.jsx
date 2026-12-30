import { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { upsertPageSeoSchema } from '../../validations/pageSeoSchema';

const STATIC_PAGES = [
  'Home',
  'About Us',
  'Become an Author',
  'Offers',
  'Write for Us',
];

export default function AddPageMetaModal({ initialData = null, onClose, onSave }) {
  const isEdit = Boolean(initialData);
  const seo = initialData?.seoMeta || {};
  const [pageName, setPageName] = useState(
    initialData?.pageName || STATIC_PAGES[0]
  );
  const [metaTitle, setMetaTitle] = useState(seo.metaTitle || '');
  const [metaDescription, setMetaDescription] = useState(seo.metaDescription || '');
  const [focusKeyword, setFocusKeyword] = useState(seo.focusKeyword || '');
  const [secondaryKeywords, setSecondaryKeywords] = useState(
    Array.isArray(seo.secondaryKeywords)
      ? seo.secondaryKeywords.join(', ')
      : ''
  );
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsed = upsertPageSeoSchema.safeParse({
      pageName,
      seoMeta: {
        metaTitle,
        metaDescription,
        focusKeyword,
        secondaryKeywords,
      },
    });

    if (!parsed.success) {
      const nextErrors = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path.join('.');
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      });
      setErrors(nextErrors);
      return;
    }

    try {
      setSubmitting(true);
      await onSave(parsed.data);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-bold text-dark-navy">
            {isEdit ? 'Edit Page Meta' : 'Add Page Meta'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1.5 text-text-secondary hover:bg-background hover:text-dark-navy"
            aria-label="Close modal"
          >
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Page Name *
            </label>
            <select
              value={pageName}
              onChange={(e) => {
                setPageName(e.target.value);
                setErrors((prev) => ({ ...prev, pageName: '' }));
              }}
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            >
              {STATIC_PAGES.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            {errors.pageName && (
              <p className="mt-1 text-xs text-red-600">{errors.pageName}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Meta Title (max 70 chars)
            </label>
            <input
              type="text"
              maxLength={70}
              value={metaTitle}
              onChange={(e) => {
                setMetaTitle(e.target.value);
                setErrors((prev) => ({ ...prev, 'seoMeta.metaTitle': '' }));
              }}
              placeholder="Enter meta title"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
            {errors['seoMeta.metaTitle'] && (
              <p className="mt-1 text-xs text-red-600">
                {errors['seoMeta.metaTitle']}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Meta Description (max 160 chars)
            </label>
            <textarea
              rows={3}
              maxLength={160}
              value={metaDescription}
              onChange={(e) => {
                setMetaDescription(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  'seoMeta.metaDescription': '',
                }));
              }}
              placeholder="Enter meta description"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
            {errors['seoMeta.metaDescription'] && (
              <p className="mt-1 text-xs text-red-600">
                {errors['seoMeta.metaDescription']}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Focus Keyword
            </label>
            <input
              type="text"
              value={focusKeyword}
              onChange={(e) => setFocusKeyword(e.target.value)}
              placeholder="e.g. guest blogging platform"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Secondary Keywords (comma-separated)
            </label>
            <input
              type="text"
              value={secondaryKeywords}
              onChange={(e) => setSecondaryKeywords(e.target.value)}
              placeholder="e.g. seo blogs, guest posting"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm font-semibold text-text-secondary hover:bg-background"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="cursor-pointer rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-60"
            >
              {submitting ? 'Saving...' : 'Save Page Meta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
