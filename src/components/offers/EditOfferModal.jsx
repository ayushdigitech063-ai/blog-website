import { useState } from 'react';
import { FaPlus, FaTimes, FaTrash } from 'react-icons/fa';
import { updatePackageSchema } from '../../validations/packageSchema';

export default function EditOfferModal({ offer, onClose, onSave }) {
  const isSubscriptionDefault =
    offer.planType === 'subscription' || offer.billingType === 'monthly-yearly';

  const [form, setForm] = useState({
    name: offer.name || '',
    slug: offer.slug || '',
    description: offer.description || '',
    planType: offer.planType || (isSubscriptionDefault ? 'subscription' : 'one_time'),
    price: String(
      isSubscriptionDefault
        ? (offer.monthlyPrice ?? offer.price ?? 0)
        : (offer.price ?? 0)
    ),
    yearlyPrice:
      offer.yearlyPrice !== undefined && offer.yearlyPrice !== null
        ? String(offer.yearlyPrice)
        : '',
    billingCycle:
      offer.billingCycle || (isSubscriptionDefault ? 'monthly' : 'one_time'),
    postLimit: String(offer.postLimit ?? 1),
    badgeText: offer.badgeText || '',
    isPopular: Boolean(offer.isPopular ?? offer.popular),
    displayOrder: String(offer.displayOrder ?? 0),
    isActive: offer.isActive !== false && offer.active !== false,
  });
  const [features, setFeatures] = useState(offer.features || []);
  const [newFeature, setNewFeature] = useState('');
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    const value =
      e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleAddFeature = () => {
    const trimmed = newFeature.trim();
    if (!trimmed) return;
    setFeatures((prev) => [...prev, trimmed]);
    setNewFeature('');
  };

  const handleRemoveFeature = (index) => {
    setFeatures((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedFeatures = features.map((f) => f.trim()).filter(Boolean);
    const parsed = updatePackageSchema.safeParse({
      ...form,
      features: cleanedFeatures,
    });

    if (!parsed.success) {
      const nextErrors = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0];
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      });
      setErrors(nextErrors);
      return;
    }

    onSave({
      ...offer,
      ...parsed.data,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-bold text-dark-navy">Edit Offer</h2>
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-dark-navy">
                Package Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={handleChange('name')}
                placeholder="e.g. Single Guest Post"
                className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600">{errors.name}</p>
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
                placeholder="e.g. single-guest-post"
                className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Description *
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={handleChange('description')}
              placeholder="Describe what this package includes..."
              className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-600">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-dark-navy">
                Plan Type *
              </label>
              <select
                value={form.planType}
                onChange={handleChange('planType')}
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              >
                <option value="one_time">One Time</option>
                <option value="subscription">Subscription</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-dark-navy">
                Billing Cycle
              </label>
              <select
                value={form.billingCycle}
                onChange={handleChange('billingCycle')}
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              >
                <option value="one_time">One Time</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-dark-navy">
                Post Limit *
              </label>
              <input
                type="number"
                min="1"
                value={form.postLimit}
                onChange={handleChange('postLimit')}
                className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              {errors.postLimit && (
                <p className="mt-1 text-xs text-red-600">{errors.postLimit}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-dark-navy">
                Price (₹) *
              </label>
              <input
                type="number"
                min="0"
                value={form.price}
                onChange={handleChange('price')}
                placeholder="250"
                className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              {errors.price && (
                <p className="mt-1 text-xs text-red-600">{errors.price}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-dark-navy">
                Yearly Price (₹, Optional)
              </label>
              <input
                type="number"
                min="0"
                value={form.yearlyPrice}
                onChange={handleChange('yearlyPrice')}
                placeholder="5000"
                className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              {errors.yearlyPrice && (
                <p className="mt-1 text-xs text-red-600">{errors.yearlyPrice}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-dark-navy">
                Display Order
              </label>
              <input
                type="number"
                value={form.displayOrder}
                onChange={handleChange('displayOrder')}
                className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Badge Text (Optional, max 40 chars)
            </label>
            <input
              type="text"
              maxLength={40}
              value={form.badgeText}
              onChange={handleChange('badgeText')}
              placeholder="e.g. Popular"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
            {errors.badgeText && (
              <p className="mt-1 text-xs text-red-600">{errors.badgeText}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-dark-navy">
              Features
            </label>
            {features.length > 0 && (
              <div className="mb-2 space-y-2">
                {features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-1.5 text-sm"
                  >
                    <span>{feat}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveFeature(idx)}
                      className="cursor-pointer text-red-600 hover:text-red-700"
                      aria-label="Remove feature"
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Add feature..."
                value={newFeature}
                onChange={(e) => setNewFeature(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddFeature();
                  }
                }}
                className="flex-1 rounded-lg border border-border px-3 py-1.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-light-blue px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white"
              >
                <FaPlus className="text-[10px]" />
                Add
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-dark-navy">
              <input
                type="checkbox"
                checked={form.isPopular}
                onChange={handleChange('isPopular')}
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
              />
              Popular Package
            </label>

            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-dark-navy">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={handleChange('isActive')}
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
              />
              Active
            </label>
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
              className="cursor-pointer rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary/90"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
