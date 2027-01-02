import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaTimes, FaTrash } from 'react-icons/fa';
import { createCategory, updateCategory } from '../../services/categoryService';
import {
  validateCreateCategory,
  validateUpdateCategory,
} from '../../validations/categorySchema';
import Button from '../ui/Button';
import Loader from '../ui/Loader';

const INITIAL_FORM = {
  name: '',
  description: '',
  showInNavbar: false,
  navbarOrder: '',
  subCategories: [],
  seoMeta: {
    metaTitle: '',
    metaDescription: '',
  },
};

export default function CreateCategoryModal({
  isOpen,
  onClose,
  category = null,
  onCreated,
}) {
  const isEdit = Boolean(category?._id);
  const [form, setForm] = useState(INITIAL_FORM);
  const [subName, setSubName] = useState('');
  const [subDesc, setSubDesc] = useState('');
  const [subMetaTitle, setSubMetaTitle] = useState('');
  const [subMetaDesc, setSubMetaDesc] = useState('');
  const [subIsActive, setSubIsActive] = useState(true);
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (category) {
      setForm({
        name: category.name || '',
        description: category.description || '',
        showInNavbar: Boolean(category.showInNavbar),
        navbarOrder: category.navbarOrder ?? '',
        subCategories: Array.isArray(category.subCategories)
          ? category.subCategories.map((s) => ({
              ...(s._id ? { _id: s._id } : {}),
              name: s.name || '',
              description: s.description || '',
              ...(s.seoMeta ? { seoMeta: s.seoMeta } : {}),
              ...(s.isActive !== undefined ? { isActive: s.isActive } : {}),
            }))
          : [],
        seoMeta: {
          metaTitle: category.seoMeta?.metaTitle || '',
          metaDescription: category.seoMeta?.metaDescription || '',
        },
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setSubName('');
    setSubDesc('');
    setSubMetaTitle('');
    setSubMetaDesc('');
    setSubIsActive(true);
    setFormErrors({});
    setSubmitError('');
  }, [isOpen, category]);

  if (!isOpen) return null;

  const handleAddSubcategory = () => {
    const trimmed = subName.trim();
    if (!trimmed) return;
    setForm((prev) => ({
      ...prev,
      subCategories: [
        ...prev.subCategories,
        {
          name: trimmed,
          description: subDesc.trim(),
          seoMeta: {
            metaTitle: subMetaTitle.trim(),
            metaDescription: subMetaDesc.trim(),
          },
          isActive: subIsActive,
        },
      ],
    }));
    setSubName('');
    setSubDesc('');
    setSubMetaTitle('');
    setSubMetaDesc('');
    setSubIsActive(true);
    setFormErrors((prev) => ({ ...prev, subCategories: undefined }));
  };

  const handleRemoveSubcategory = (index) => {
    setForm((prev) => ({
      ...prev,
      subCategories: prev.subCategories.filter((_, idx) => idx !== index),
    }));
  };

  const handleClose = () => {
    setForm(INITIAL_FORM);
    setSubName('');
    setSubDesc('');
    setSubMetaTitle('');
    setSubMetaDesc('');
    setSubIsActive(true);
    setFormErrors({});
    setSubmitError('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const pendingSub = subName.trim()
      ? [
          {
            name: subName.trim(),
            description: subDesc.trim(),
            seoMeta: {
              metaTitle: subMetaTitle.trim(),
              metaDescription: subMetaDesc.trim(),
            },
            isActive: subIsActive,
          },
        ]
      : [];

    const payload = {
      name: form.name,
      description: form.description,
      subCategories: [...form.subCategories, ...pendingSub],
      showInNavbar: form.showInNavbar,
      navbarOrder:
        form.showInNavbar && form.navbarOrder !== ''
          ? Number(form.navbarOrder)
          : null,
      seoMeta: {
        metaTitle: form.seoMeta.metaTitle,
        metaDescription: form.seoMeta.metaDescription,
      },
    };

    const validation = isEdit
      ? validateUpdateCategory(payload)
      : validateCreateCategory(payload);
    if (!validation.success) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    setSubmitting(true);
    try {
      if (isEdit) {
        await updateCategory(category._id, validation.data);
        toast.success('Category updated successfully');
      } else {
        await createCategory(validation.data);
        toast.success('Category created successfully');
      }
      setForm(INITIAL_FORM);
      setSubName('');
      setSubDesc('');
      onCreated?.();
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save category';
      setSubmitError(msg);
      toast.error(msg);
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
      aria-labelledby="create-category-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
          <div>
            <h3
              id="create-category-title"
              className="text-[length:var(--text-card)] font-bold text-navy"
            >
              {isEdit ? 'Update Category' : 'Create Category'}
            </h3>
            <p className="text-[length:var(--text-small)] text-muted">
              Add a new category with subcategories and SEO metadata
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-background hover:text-navy"
            aria-label="Close modal"
          >
            <FaTimes className="h-4 w-4" />
          </button>
        </div>

        {submitError && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-[length:var(--text-small)] text-red-600">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="modal-cat-name"
              className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Category Name <span className="text-primary">*</span>
            </label>
            <input
              id="modal-cat-name"
              type="text"
              value={form.name}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, name: e.target.value }));
                setFormErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g. Development"
              className={inputClass}
            />
            {formErrors.name && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                {formErrors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="modal-cat-desc"
              className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Description
            </label>
            <input
              id="modal-cat-desc"
              type="text"
              value={form.description}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, description: e.target.value }));
                setFormErrors((prev) => ({ ...prev, description: undefined }));
              }}
              placeholder="Short category description"
              className={inputClass}
            />
            {formErrors.description && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                {formErrors.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 pt-2">
              <input
                id="modal-cat-navbar"
                type="checkbox"
                checked={form.showInNavbar}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, showInNavbar: e.target.checked }));
                  setFormErrors((prev) => ({ ...prev, showInNavbar: undefined }));
                }}
                className="h-4 w-4 rounded border-border accent-primary"
              />
              <label
                htmlFor="modal-cat-navbar"
                className="text-[length:var(--text-small)] font-medium text-navy"
              >
                Show in Navbar
              </label>
            </div>

            <div>
              <label
                htmlFor="modal-cat-order"
                className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy"
              >
                Navbar Order (1–7)
              </label>
              <input
                id="modal-cat-order"
                type="number"
                min={1}
                max={7}
                disabled={!form.showInNavbar}
                value={form.navbarOrder}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, navbarOrder: e.target.value }));
                  setFormErrors((prev) => ({ ...prev, navbarOrder: undefined }));
                }}
                placeholder="1"
                className={`${inputClass} disabled:bg-background disabled:text-muted`}
              />
            </div>
          </div>

          {formErrors.navbarOrder && (
            <p className="text-[length:var(--text-small)] text-red-600">
              {formErrors.navbarOrder}
            </p>
          )}

          <div className="space-y-3 rounded-xl border border-border bg-background p-4">
            <p className="text-[length:var(--text-small)] font-semibold text-navy">
              Category SEO Meta 
            </p>
            <div>
              <input
                type="text"
                maxLength={70}
                value={form.seoMeta.metaTitle}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    seoMeta: { ...prev.seoMeta, metaTitle: e.target.value },
                  }));
                  setFormErrors((prev) => ({ ...prev, 'seoMeta.metaTitle': undefined }));
                }}
                placeholder="Category Meta Title (max 70 chars)"
                className={inputClass}
              />
              <p className="mt-1 text-right text-xs text-muted">
                {form.seoMeta.metaTitle.length} / 60
              </p>
              {formErrors['seoMeta.metaTitle'] && (
                <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                  {formErrors['seoMeta.metaTitle']}
                </p>
              )}
            </div>
            <div>
              <textarea
                rows={2}
                maxLength={160}
                value={form.seoMeta.metaDescription}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    seoMeta: { ...prev.seoMeta, metaDescription: e.target.value },
                  }));
                  setFormErrors((prev) => ({
                    ...prev,
                    'seoMeta.metaDescription': undefined,
                  }));
                }}
                placeholder="Category Meta Description (max 160 chars)"
                className={inputClass}
              />
              <p className="mt-1 text-right text-xs text-muted">
                {form.seoMeta.metaDescription.length} / 160
              </p>
              {formErrors['seoMeta.metaDescription'] && (
                <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                  {formErrors['seoMeta.metaDescription']}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-border bg-background p-4">
            <label className="block text-[length:var(--text-small)] font-semibold text-navy">
              Subcategories (Optional)
            </label>
            <div className="space-y-2">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="Subcategory name"
                  className={inputClass}
                />
                <input
                  type="text"
                  value={subDesc}
                  onChange={(e) => setSubDesc(e.target.value)}
                  placeholder="Description (optional)"
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  maxLength={70}
                  value={subMetaTitle}
                  onChange={(e) => setSubMetaTitle(e.target.value)}
                  placeholder="Subcategory Meta Title (max 70)"
                  className={inputClass}
                />
                <p className="mt-1 text-right text-xs text-muted">
                  {subMetaTitle.length} / 60
                </p>
                <input
                  type="text"
                  maxLength={160}
                  value={subMetaDesc}
                  onChange={(e) => setSubMetaDesc(e.target.value)}
                  placeholder="Subcategory Meta Description (max 160)"
                  className={inputClass}
                />
                <p className="mt-1 text-right text-xs text-muted">
                  {subMetaDesc.length} / 160
                </p>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-navy">
                  <input
                    type="checkbox"
                    checked={subIsActive}
                    onChange={(e) => setSubIsActive(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                  />
                  Subcategory Active
                </label>
                <Button
                  type="button"
                  variant="outline-primary"
                  onClick={handleAddSubcategory}
                  className="shrink-0 bg-white"
                >
                  <FaPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add</span>
                </Button>
              </div>
            </div>
            {formErrors.subCategories && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                {formErrors.subCategories}
              </p>
            )}
            {form.subCategories.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {form.subCategories.map((sub, idx) => (
                  <span
                    key={`${sub.name}-${idx}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-[length:var(--text-small)] text-navy"
                  >
                    <span>{sub.name}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSubcategory(idx)}
                      className="text-muted hover:text-red-600"
                      aria-label={`Remove ${sub.name}`}
                    >
                      <FaTrash className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
            <Button type="button" variant="outline-primary" onClick={handleClose}>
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
                    ? 'Update Category'
                    : 'Create Category'}
              </span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
