import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaTimes } from 'react-icons/fa';
import { createSubCategory, updateSubCategory } from '../../services/subCategoryService';
import {
  validateCreateSubCategory,
  validateUpdateSubCategory,
} from '../../validations/subCategorySchema';

export default function SubCategoryModal({
  isOpen,
  onClose,
  subCategory = null,
  categories = [],
  onSaved,
}) {
  const isEdit = Boolean(subCategory?._id);
  const [category, setCategory] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (subCategory) {
      setCategory(subCategory.category?._id || subCategory.category || '');
      setName(subCategory.name || '');
      setDescription(subCategory.description || '');
      setMetaTitle(subCategory.seoMeta?.metaTitle || '');
      setMetaDescription(subCategory.seoMeta?.metaDescription || '');
      setIsActive(subCategory.isActive !== false);
    } else {
      setCategory(categories[0]?._id || '');
      setName('');
      setDescription('');
      setMetaTitle('');
      setMetaDescription('');
      setIsActive(true);
    }
    setErrors({});
  }, [isOpen, subCategory, categories]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      category,
      name,
      description,
      seoMeta: { metaTitle, metaDescription },
      isActive,
    };

    const validation = isEdit
      ? validateUpdateSubCategory(payload)
      : validateCreateSubCategory(payload);

    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }

    try {
      setSubmitting(true);
      if (isEdit) {
        await updateSubCategory(subCategory._id, validation.data);
        toast.success('Subcategory updated successfully');
      } else {
        await createSubCategory(validation.data);
        toast.success('Subcategory created successfully');
      }
      onSaved?.();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save subcategory');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-bold text-dark-navy">
            {isEdit ? 'Edit Subcategory' : 'Create Subcategory'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1.5 text-text-secondary hover:bg-background"
          >
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Parent Category *
            </label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setErrors((prev) => ({ ...prev, category: '' }));
              }}
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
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
              Subcategory Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: '' }));
              }}
              placeholder="Enter subcategory name"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Description
            </label>
            <textarea
              rows={2}
              maxLength={300}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description (optional)"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-background p-4">
            <p className="text-xs font-semibold text-dark-navy">SEO Meta (Optional)</p>
            <div>
              <input
                type="text"
                maxLength={70}
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Meta Title (max 70 chars)"
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              <p className="mt-1 text-right text-xs text-muted">
                {metaTitle.length} / 60
              </p>
            </div>
            <div>
              <textarea
                rows={2}
                maxLength={160}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Meta Description (max 160 chars)"
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              <p className="mt-1 text-right text-xs text-muted">
                {metaDescription.length} / 160
              </p>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-dark-navy">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
            />
            Active
          </label>

          <div className="flex justify-end gap-3 border-t border-border pt-4">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm font-semibold text-text-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="cursor-pointer rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {submitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Subcategory'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
