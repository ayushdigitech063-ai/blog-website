import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaTimes } from 'react-icons/fa';
import { createUser, getUserById, updateUser } from '../../services/userService';
import { validateUserForm } from '../../validations/userSchema';
import Button from '../ui/Button';
import Loader from '../ui/Loader';

const INITIAL_SOCIAL = {
  linkedin: '',
  twitter: '',
  facebook: '',
  youtube: '',
  instagram: '',
  website: '',
};

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  password: '',
  role: 'admin',
  avatar: '',
  bio: '',
  socialLinks: INITIAL_SOCIAL,
};

export default function UserFormModal({ isOpen, onClose, userId = null, onSaved }) {
  const isEdit = Boolean(userId);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    if (!userId) {
      setForm(INITIAL_FORM);
      setErrors({});
      return;
    }

    let active = true;
    async function loadUser() {
      try {
        setLoadingDetails(true);
        const user = await getUserById(userId);
        if (active && user) {
          setForm({
            name: user.name || '',
            email: user.email || '',
            phone: user.phone || '',
            password: '',
            role: user.role || 'admin',
            avatar: user.avatar || '',
            bio: user.bio || '',
            socialLinks: {
              ...INITIAL_SOCIAL,
              ...(user.socialLinks || {}),
            },
          });
          setErrors({});
        }
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to load user details');
        onClose();
      } finally {
        if (active) setLoadingDetails(false);
      }
    }

    loadUser();
    return () => {
      active = false;
    };
  }, [isOpen, userId, onClose]);

  if (!isOpen) return null;

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSocialChange = (platform) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [platform]: value },
    }));
    setErrors((prev) => ({ ...prev, [`socialLinks.${platform}`]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateUserForm(form, isEdit);
    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      if (isEdit) {
        const payload = { ...validation.data };
        delete payload.email;
        if (!payload.password) delete payload.password;
        await updateUser(userId, payload);
        toast.success('User updated successfully');
      } else {
        await createUser(validation.data);
        toast.success('User created successfully');
      }
      onSaved?.();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save user');
    } finally {
      setSubmitting(false);
    }
  };

  const requiresPhone = !isEdit && (form.role === 'admin' || form.role === 'seo_manager');
  const inputClass =
    'w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-form-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
          <div>
            <h3
              id="user-form-title"
              className="text-[length:var(--text-card)] font-bold text-navy"
            >
              {isEdit ? 'Update User' : 'Create User'}
            </h3>
            <p className="text-[length:var(--text-small)] text-muted">
              {isEdit
                ? 'Update user details and role'
                : 'Add a new Admin, SEO Manager, or Author'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-background hover:text-navy"
            aria-label="Close modal"
          >
            <FaTimes className="h-4 w-4" />
          </button>
        </div>

        {loadingDetails ? (
          <div className="flex justify-center py-12">
            <Loader text="Loading user details..." />
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                  Name <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Full name"
                  className={inputClass}
                />
                {errors.name && (
                  <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                  Email <span className="text-primary">*</span>
                </label>
                <input
                  type="email"
                  disabled={isEdit}
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="user@blogsphere.com"
                  className={`${inputClass} disabled:bg-background disabled:text-muted`}
                />
                {errors.email && (
                  <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                  Phone Number {requiresPhone && <span className="text-primary">*</span>}
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  placeholder="9876543210"
                  className={inputClass}
                />
                {errors.phone && (
                  <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                  Role <span className="text-primary">*</span>
                </label>
                <select
                  value={form.role}
                  onChange={handleChange('role')}
                  className={inputClass}
                >
                  <option value="admin">Admin</option>
                  <option value="seo_manager">SEO Manager (Editor)</option>
                  {/* <option value="author">Author</option> */}
                </select>
                {errors.role && (
                  <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                    {errors.role}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                  Password {!isEdit && <span className="text-primary">*</span>}
                </label>
                <input
                  type="password"
                  value={form.password}
                  onChange={handleChange('password')}
                  placeholder={isEdit ? 'Leave blank to keep' : 'Min 6 characters'}
                  className={inputClass}
                />
                {errors.password && (
                  <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                    {errors.password}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                Avatar URL (Optional)
              </label>
              <input
                type="url"
                value={form.avatar}
                onChange={handleChange('avatar')}
                placeholder="https://example.com/avatar.jpg"
                className={inputClass}
              />
              {errors.avatar && (
                <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                  {errors.avatar}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
                Bio (Optional)
              </label>
              <textarea
                rows={2}
                maxLength={300}
                value={form.bio}
                onChange={handleChange('bio')}
                placeholder="Short bio (max 300 characters)"
                className={inputClass}
              />
              {errors.bio && (
                <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                  {errors.bio}
                </p>
              )}
            </div>

            <div className="space-y-3 rounded-xl border border-border bg-background p-4">
              <p className="text-[length:var(--text-small)] font-semibold text-navy">
                Social Links (Optional)
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {Object.keys(INITIAL_SOCIAL).map((platform) => (
                  <div key={platform}>
                    <input
                      type="url"
                      value={form.socialLinks[platform]}
                      onChange={handleSocialChange(platform)}
                      placeholder={`${platform.charAt(0).toUpperCase() + platform.slice(1)} URL`}
                      className={inputClass}
                    />
                    {errors[`socialLinks.${platform}`] && (
                      <p className="mt-1 text-[length:var(--text-small)] text-red-600">
                        {errors[`socialLinks.${platform}`]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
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
                      ? 'Update User'
                      : 'Create User'}
                </span>
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
