import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaCog, FaPlus, FaTrash } from 'react-icons/fa';
import Loader from '../../components/ui/Loader';
import { getAdminSiteInfo, updateSiteInfo } from '../../services/siteInfoService';
import { updateSiteInfoSchema } from '../../validations/siteInfoSchema';

const SOCIAL_FIELDS = [
  { key: 'facebook', label: 'Facebook URL' },
  { key: 'instagram', label: 'Instagram URL' },
  { key: 'linkedin', label: 'LinkedIn URL' },
  { key: 'twitter', label: 'Twitter / X URL' },
  { key: 'youtube', label: 'YouTube URL' },
  { key: 'website', label: 'Website URL' },
];

export default function AdminSettings() {
  const [email, setEmail] = useState('');
  const [phoneNumbers, setPhoneNumbers] = useState(['']);
  const [socialLinks, setSocialLinks] = useState({
    facebook: '',
    instagram: '',
    linkedin: '',
    twitter: '',
    youtube: '',
    website: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  const loadSiteInfo = useCallback(async () => {
    try {
      setLoading(true);
      const info = await getAdminSiteInfo();
      setEmail(info?.email || '');
      setPhoneNumbers(
        Array.isArray(info?.phoneNumbers) && info.phoneNumbers.length > 0
          ? info.phoneNumbers.slice(0, 2)
          : ['']
      );
      setSocialLinks({
        facebook: info?.socialLinks?.facebook || '',
        instagram: info?.socialLinks?.instagram || '',
        linkedin: info?.socialLinks?.linkedin || '',
        twitter: info?.socialLinks?.twitter || '',
        youtube: info?.socialLinks?.youtube || '',
        website: info?.socialLinks?.website || '',
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to load settings');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSiteInfo();
  }, [loadSiteInfo]);

  const handlePhoneChange = (index, value) => {
    setPhoneNumbers((prev) => prev.map((p, i) => (i === index ? value : p)));
    setErrors((prev) => ({ ...prev, [`phoneNumbers.${index}`]: '', phoneNumbers: '' }));
  };

  const handleAddPhone = () => {
    if (phoneNumbers.length >= 2) return;
    setPhoneNumbers((prev) => [...prev, '']);
  };

  const handleRemovePhone = (index) => {
    setPhoneNumbers((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSocialChange = (key, value) => {
    setSocialLinks((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [`socialLinks.${key}`]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanedPhones = phoneNumbers.map((p) => p.trim()).filter(Boolean);

    const parsed = updateSiteInfoSchema.safeParse({
      ...(email.trim() ? { email: email.trim() } : {}),
      phoneNumbers: cleanedPhones,
      socialLinks,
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
      toast.error('Please fix the highlighted errors');
      return;
    }

    try {
      setSaving(true);
      await updateSiteInfo(parsed.data);
      toast.success('Site settings updated successfully');
      await loadSiteInfo();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader text="Loading settings..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2.5 text-2xl font-bold text-dark-navy">
          <FaCog className="text-primary" />
          Settings
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Manage website contact email, phone numbers, and social links.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl space-y-6 rounded-2xl border border-border bg-white p-6 shadow-sm"
      >
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-dark-navy">
            Contact Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: '' }));
            }}
            placeholder="info@example.com"
            className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-semibold text-dark-navy">
              Phone Numbers (Max 2)
            </label>
            {phoneNumbers.length < 2 && (
              <button
                type="button"
                onClick={handleAddPhone}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-light-blue px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary hover:text-white"
              >
                <FaPlus className="text-[10px]" />
                Add Phone
              </button>
            )}
          </div>
          <div className="space-y-2">
            {phoneNumbers.map((phone, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => handlePhoneChange(idx, e.target.value)}
                  placeholder="+91 9876543210"
                  className="flex-1 rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                />
                {phoneNumbers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemovePhone(idx)}
                    className="cursor-pointer rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                    aria-label="Remove phone"
                  >
                    <FaTrash className="text-xs" />
                  </button>
                )}
              </div>
            ))}
          </div>
          {(errors.phoneNumbers || errors['phoneNumbers.0'] || errors['phoneNumbers.1']) && (
            <p className="mt-1 text-xs text-red-600">
              {errors.phoneNumbers || errors['phoneNumbers.0'] || errors['phoneNumbers.1']}
            </p>
          )}
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold text-dark-navy">Social Links</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SOCIAL_FIELDS.map(({ key, label }) => (
              <div key={key}>
                <label className="mb-1 block text-xs font-semibold text-dark-navy">
                  {label}
                </label>
                <input
                  type="url"
                  value={socialLinks[key]}
                  onChange={(e) => handleSocialChange(key, e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                />
                {errors[`socialLinks.${key}`] && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors[`socialLinks.${key}`]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end border-t border-border pt-4">
          <button
            type="submit"
            disabled={saving}
            className="cursor-pointer rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
