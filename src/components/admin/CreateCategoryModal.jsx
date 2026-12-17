import { useState } from 'react';
import { FaPlus, FaTimes, FaTrash } from 'react-icons/fa';
import { createCategory } from '../../services/categoryService';
import { validateCreateCategory } from '../../validations/categorySchema';
import Button from '../ui/Button';

const INITIAL_FORM = {
  name: '',
  description: '',
  parentCategory: '',
  showInNavbar: false,
  navbarOrder: '',
  subcategories: [],
};

export default function CreateCategoryModal({ isOpen, onClose, parentOptions, onCreated }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [subName, setSubName] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleAddSubcategory = () => {
    const trimmed = subName.trim();
    if (!trimmed) return;
    setForm((prev) => ({
      ...prev,
      subcategories: [...prev.subcategories, { name: trimmed, description: '' }],
    }));
    setSubName('');
    setFormErrors((prev) => ({ ...prev, subcategories: undefined }));
  };

  const handleRemoveSubcategory = (index) => {
    setForm((prev) => ({
      ...prev,
      subcategories: prev.subcategories.filter((_, idx) => idx !== index),
    }));
  };

  const handleClose = () => {
    setForm(INITIAL_FORM);
    setSubName('');
    setFormErrors({});
    setSubmitError('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const payload = {
      name: form.name,
      description: form.description,
      parentCategory: form.parentCategory || null,
      showInNavbar: form.showInNavbar,
      navbarOrder:
        form.showInNavbar && form.navbarOrder !== ''
          ? Number(form.navbarOrder)
          : null,
      subcategories: form.subcategories,
    };

    const validation = validateCreateCategory(payload);
    if (!validation.success) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    setSubmitting(true);
    try {
      await createCategory(validation.data);
      setForm(INITIAL_FORM);
      setSubName('');
      onCreated?.();
      onClose();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to create category');
    } finally {
      setSubmitting(false);
    }
  };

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
              Create Category
            </h3>
            <p className="text-[length:var(--text-small)] text-muted">
              Add a new category or subcategory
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
              placeholder="e.g. SEO"
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
            />
            {formErrors.name && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                {formErrors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="modal-cat-parent"
              className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Parent Category (Optional)
            </label>
            <select
              id="modal-cat-parent"
              value={form.parentCategory}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, parentCategory: e.target.value }));
                setFormErrors((prev) => ({
                  ...prev,
                  parentCategory: undefined,
                  showInNavbar: undefined,
                  subcategories: undefined,
                }));
              }}
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy focus:border-primary focus:outline-none"
            >
              <option value="">None (Main Category)</option>
              {parentOptions.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {formErrors.parentCategory && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                {formErrors.parentCategory}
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
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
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
                className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none disabled:bg-background disabled:text-muted"
              />
            </div>
          </div>

          {formErrors.showInNavbar && (
            <p className="text-[length:var(--text-small)] text-red-600">
              {formErrors.showInNavbar}
            </p>
          )}
          {formErrors.navbarOrder && (
            <p className="text-[length:var(--text-small)] text-red-600">
              {formErrors.navbarOrder}
            </p>
          )}

          <div>
            <label
              htmlFor="modal-cat-sub"
              className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy"
            >
              Subcategories (Optional)
            </label>
            <div className="flex gap-2">
              <input
                id="modal-cat-sub"
                type="text"
                value={subName}
                onChange={(e) => setSubName(e.target.value)}
                placeholder="Add subcategory name"
                className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
              />
              <Button
                type="button"
                variant="outline-primary"
                onClick={handleAddSubcategory}
                className="shrink-0"
              >
                <FaPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add</span>
              </Button>
            </div>
            {formErrors.subcategories && (
              <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                {formErrors.subcategories}
              </p>
            )}
            {form.subcategories.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {form.subcategories.map((sub, idx) => (
                  <span
                    key={`${sub.name}-${idx}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-[length:var(--text-small)] text-navy"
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
              {submitting ? 'Creating...' : 'Create Category'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
