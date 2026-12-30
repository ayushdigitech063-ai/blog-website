import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaTimes, FaTrash } from 'react-icons/fa';
import { upsertBanner } from '../../services/bannerService';
import { BANNER_PAGES, validateUpsertBanner } from '../../validations/bannerSchema';

const PAGE_LABELS = {
  landing: 'Landing (Home)',
  about_us: 'About Us',
  become_author: 'Become an Author',
  offers: 'Offers',
  write_for_us: 'Write for Us',
};

export default function BannerModal({ isOpen, onClose, banner = null, onSaved }) {
  const isEdit = Boolean(banner?._id || banner?.page);
  const [page, setPage] = useState(BANNER_PAGES[0]);
  const [badgeText, setBadgeText] = useState('');
  const [title, setTitle] = useState('');
  const [highlightText, setHighlightText] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [primaryCta, setPrimaryCta] = useState({ label: '', link: '' });
  const [secondaryCta, setSecondaryCta] = useState({ label: '', link: '' });
  const [stats, setStats] = useState([]);
  const [statValue, setStatValue] = useState('');
  const [statLabel, setStatLabel] = useState('');
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [removeBackgroundImage, setRemoveBackgroundImage] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (banner) {
      setPage(banner.page || BANNER_PAGES[0]);
      setBadgeText(banner.badgeText || '');
      setTitle(banner.title || '');
      setHighlightText(banner.highlightText || '');
      setSubtitle(banner.subtitle || '');
      setPrimaryCta({
        label: banner.primaryCta?.label || '',
        link: banner.primaryCta?.link || '',
      });
      setSecondaryCta({
        label: banner.secondaryCta?.label || '',
        link: banner.secondaryCta?.link || '',
      });
      setStats(Array.isArray(banner.stats) ? banner.stats : []);
      setIsActive(banner.isActive !== false);
    } else {
      setPage(BANNER_PAGES[0]);
      setBadgeText('');
      setTitle('');
      setHighlightText('');
      setSubtitle('');
      setPrimaryCta({ label: '', link: '' });
      setSecondaryCta({ label: '', link: '' });
      setStats([]);
      setIsActive(true);
    }
    setStatValue('');
    setStatLabel('');
    setBackgroundImage(null);
    setRemoveBackgroundImage(false);
    setErrors({});
  }, [isOpen, banner]);

  if (!isOpen) return null;

  const handleAddStat = () => {
    if (!statValue.trim() || !statLabel.trim() || stats.length >= 5) return;
    setStats((prev) => [
      ...prev,
      { value: statValue.trim(), label: statLabel.trim() },
    ]);
    setStatValue('');
    setStatLabel('');
  };

  const handleRemoveStat = (idx) => {
    setStats((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateUpsertBanner({
      page,
      badgeText,
      title,
      highlightText,
      subtitle,
      primaryCta,
      secondaryCta,
      stats,
      removeBackgroundImage,
      isActive,
    });

    if (!validation.success) {
      setErrors(validation.errors);
      toast.error('Please fix the highlighted fields');
      return;
    }

    try {
      setSubmitting(true);
      const fd = new FormData();
      fd.append('badgeText', badgeText.trim());
      fd.append('title', title.trim());
      fd.append('highlightText', highlightText.trim());
      fd.append('subtitle', subtitle.trim());
      fd.append('primaryCta', JSON.stringify(primaryCta));
      fd.append('secondaryCta', JSON.stringify(secondaryCta));
      fd.append('stats', JSON.stringify(stats));
      fd.append('removeBackgroundImage', String(removeBackgroundImage));
      fd.append('isActive', String(isActive));
      if (backgroundImage instanceof File) {
        fd.append('backgroundImage', backgroundImage);
      }

      await upsertBanner(page, fd);
      toast.success('Banner saved successfully');
      onSaved?.();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save banner');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-bold text-dark-navy">
            {isEdit ? 'Edit Banner' : 'Add / Update Banner'}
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-dark-navy">
                Page *
              </label>
              <select
                value={page}
                disabled={isEdit}
                onChange={(e) => setPage(e.target.value)}
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none disabled:bg-background"
              >
                {BANNER_PAGES.map((p) => (
                  <option key={p} value={p}>
                    {PAGE_LABELS[p] || p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-dark-navy">
                Badge Text (max 60)
              </label>
              <input
                type="text"
                maxLength={60}
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
                placeholder="e.g. Explore • Read • Grow"
                className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-dark-navy">
                Title * (2–120 chars)
              </label>
              <input
                type="text"
                maxLength={120}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setErrors((prev) => ({ ...prev, title: '' }));
                }}
                placeholder="Banner heading"
                className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              {errors.title && (
                <p className="mt-1 text-xs text-red-600">{errors.title}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-dark-navy">
                Highlight Text (max 80)
              </label>
              <input
                type="text"
                maxLength={80}
                value={highlightText}
                onChange={(e) => setHighlightText(e.target.value)}
                placeholder="Highlighted phrase"
                className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Subtitle (max 300)
            </label>
            <textarea
              rows={2}
              maxLength={300}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Short banner description"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2 rounded-xl border border-border bg-background p-3">
              <p className="text-xs font-semibold text-dark-navy">Primary CTA</p>
              <input
                type="text"
                maxLength={40}
                value={primaryCta.label}
                onChange={(e) =>
                  setPrimaryCta((prev) => ({ ...prev, label: e.target.value }))
                }
                placeholder="Label (e.g. Explore Blogs)"
                className="w-full rounded-lg border border-border bg-white px-3 py-1.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              <input
                type="text"
                maxLength={300}
                value={primaryCta.link}
                onChange={(e) =>
                  setPrimaryCta((prev) => ({ ...prev, link: e.target.value }))
                }
                placeholder="Link (/blogs or https://...)"
                className="w-full rounded-lg border border-border bg-white px-3 py-1.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              {errors['primaryCta.link'] && (
                <p className="text-xs text-red-600">{errors['primaryCta.link']}</p>
              )}
            </div>

            <div className="space-y-2 rounded-xl border border-border bg-background p-3">
              <p className="text-xs font-semibold text-dark-navy">Secondary CTA</p>
              <input
                type="text"
                maxLength={40}
                value={secondaryCta.label}
                onChange={(e) =>
                  setSecondaryCta((prev) => ({ ...prev, label: e.target.value }))
                }
                placeholder="Label (e.g. Submit Blog)"
                className="w-full rounded-lg border border-border bg-white px-3 py-1.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              <input
                type="text"
                maxLength={300}
                value={secondaryCta.link}
                onChange={(e) =>
                  setSecondaryCta((prev) => ({ ...prev, link: e.target.value }))
                }
                placeholder="Link (/submit-blog or https://...)"
                className="w-full rounded-lg border border-border bg-white px-3 py-1.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
              />
              {errors['secondaryCta.link'] && (
                <p className="text-xs text-red-600">{errors['secondaryCta.link']}</p>
              )}
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-border bg-background p-3">
            <p className="text-xs font-semibold text-dark-navy">
              Stats (Max 5 items)
            </p>
            {stats.map((st, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-lg border border-border bg-white px-3 py-1.5 text-xs"
              >
                <span>
                  <strong>{st.value}</strong> — {st.label}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveStat(idx)}
                  className="cursor-pointer text-red-600"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
            {stats.length < 5 && (
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  maxLength={30}
                  value={statValue}
                  onChange={(e) => setStatValue(e.target.value)}
                  placeholder="Value (e.g. 10K+)"
                  className="flex-1 rounded-lg border border-border bg-white px-3 py-1.5 text-xs text-dark-navy focus:border-primary focus:outline-none"
                />
                <input
                  type="text"
                  maxLength={50}
                  value={statLabel}
                  onChange={(e) => setStatLabel(e.target.value)}
                  placeholder="Label (e.g. Readers)"
                  className="flex-1 rounded-lg border border-border bg-white px-3 py-1.5 text-xs text-dark-navy focus:border-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddStat}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-light-blue px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white"
                >
                  <FaPlus className="text-[10px]" />
                  Add
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-dark-navy">
              Background Image
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setBackgroundImage(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-border px-3 py-1.5 text-sm text-dark-navy"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-dark-navy">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
              />
              Active
            </label>

            {banner?.backgroundImage?.url && (
              <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-red-600">
                <input
                  type="checkbox"
                  checked={removeBackgroundImage}
                  onChange={(e) => setRemoveBackgroundImage(e.target.checked)}
                  className="h-4 w-4 rounded border-border text-red-600"
                />
                Remove Existing Background Image
              </label>
            )}
          </div>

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
              {submitting ? 'Saving...' : 'Save Banner'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
