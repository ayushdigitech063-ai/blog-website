import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaCheckCircle, FaCloudUploadAlt, FaPenNib } from 'react-icons/fa';
import HeroBanner from '../components/home/HeroBanner';
import Container from '../components/ui/Container';
import { submitAuthorEnquiry } from '../services/authorEnquiryService';
import { authorEnquirySchema } from '../validations/authorEnquirySchema';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  userType: 'individual',
  bio: '',
  avatar: null,
  avatarUrl: '',
  socialLinks: {
    linkedin: '',
    twitter: '',
    facebook: '',
    youtube: '',
    instagram: '',
    website: '',
  },
  freelancerProfiles: {
    upwork: '',
    fiverr: '',
    freelancer: '',
  },
  companyDetails: {
    companyName: '',
    websiteUrl: '',
    position: '',
  },
};

export default function BecomeAnAuthor({ showHero = true }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleNested = (group, field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      [group]: { ...prev[group], [field]: value },
    }));
    setErrors((prev) => ({
      ...prev,
      [group]: '',
      [`${group}.${field}`]: '',
    }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0] || null;
    setForm((prev) => ({ ...prev, avatar: file }));
    setErrors((prev) => ({ ...prev, avatar: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsed = authorEnquirySchema.safeParse(form);

    if (!parsed.success) {
      const nextErrors = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path.join('.');
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      });
      setErrors(nextErrors);
      toast.error('Please fix the highlighted form errors');
      return;
    }

    try {
      setSubmitting(true);
      const fd = new FormData();
      fd.append('name', parsed.data.name);
      fd.append('email', parsed.data.email);
      fd.append('phone', parsed.data.phone);
      fd.append('userType', parsed.data.userType);
      fd.append('bio', parsed.data.bio || '');
      if (parsed.data.avatarUrl) {
        fd.append('avatarUrl', parsed.data.avatarUrl);
      }
      if (form.avatar instanceof File) {
        fd.append('avatar', form.avatar);
      }
      fd.append('socialLinks', JSON.stringify(parsed.data.socialLinks));
      fd.append('freelancerProfiles', JSON.stringify(parsed.data.freelancerProfiles));
      fd.append('companyDetails', JSON.stringify(parsed.data.companyDetails));

      await submitAuthorEnquiry(fd);
      toast.success('Author application submitted successfully!');
      setSubmitted(true);
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-background">
      {showHero && <HeroBanner />}
      <div className={showHero ? 'py-14' : 'py-2'}>
      <Container>
        <div className={showHero ? 'mx-auto max-w-3xl' : 'w-full'}>
          {showHero && (
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-light-blue px-4 py-1.5 text-xs font-semibold text-primary">
                <FaPenNib className="text-[11px]" />
                Join Our Editorial Team
              </span>
              <h1 className="mt-4 text-3xl font-bold text-dark-navy sm:text-4xl">
                Become an Author
              </h1>
              <p className="mt-2 text-sm text-text-secondary sm:text-base">
                Apply for an author account to publish and manage your articles on
                BlogSphere.
              </p>
            </div>
          )}

          {submitted ? (
            <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
              <FaCheckCircle className="mx-auto text-4xl text-emerald-600" />
              <h2 className="mt-4 text-xl font-bold text-dark-navy">
                Application Received!
              </h2>
              <p className="mt-2 text-sm text-text-secondary">
                Thank you for applying. Our admin team will review your profile
                and get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 cursor-pointer rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary/90"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-dark-navy">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={handleField('name')}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-dark-navy">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={handleField('email')}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-dark-navy">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={handleField('phone')}
                    placeholder="+91 9876543210"
                    className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-dark-navy">
                    Author Type *
                  </label>
                  <select
                    value={form.userType}
                    onChange={handleField('userType')}
                    className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
                  >
                    <option value="individual">Individual</option>
                    <option value="freelancer">Freelancer</option>
                    <option value="company">Company</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-dark-navy">
                  Short Bio
                </label>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={form.bio}
                  onChange={handleField('bio')}
                  placeholder="Tell us about your writing experience and topics..."
                  className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
                />
                {errors.bio && (
                  <p className="mt-1 text-xs text-red-600">{errors.bio}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-dark-navy">
                    Upload Avatar (JPG, PNG, WEBP, max 2MB)
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-border bg-background px-3.5 py-2.5 text-xs text-text-secondary hover:border-primary">
                    <FaCloudUploadAlt className="text-base text-primary" />
                    <span className="truncate">
                      {form.avatar ? form.avatar.name : 'Choose avatar image...'}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                  </label>
                  {errors.avatar && (
                    <p className="mt-1 text-xs text-red-600">{errors.avatar}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-dark-navy">
                    Or Avatar URL
                  </label>
                  <input
                    type="url"
                    value={form.avatarUrl}
                    onChange={handleField('avatarUrl')}
                    placeholder="https://example.com/avatar.jpg"
                    className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm text-dark-navy focus:border-primary focus:outline-none"
                  />
                  {errors.avatarUrl && (
                    <p className="mt-1 text-xs text-red-600">{errors.avatarUrl}</p>
                  )}
                </div>
              </div>

              <div>
                <h3 className="mb-1 text-sm font-bold text-dark-navy">
                  Social Links * (Provide at least 2)
                </h3>
                {errors.socialLinks && (
                  <p className="mb-2 text-xs text-red-600">{errors.socialLinks}</p>
                )}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {Object.keys(form.socialLinks).map((key) => (
                    <div key={key}>
                      <input
                        type="url"
                        value={form.socialLinks[key]}
                        onChange={handleNested('socialLinks', key)}
                        placeholder={`${key.charAt(0).toUpperCase() + key.slice(1)} URL`}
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

              {form.userType === 'freelancer' && (
                <div className="rounded-xl border border-border bg-light-blue/30 p-4">
                  <h3 className="mb-1 text-sm font-bold text-dark-navy">
                    Freelancer Profiles * (At least 1 required)
                  </h3>
                  {errors.freelancerProfiles && (
                    <p className="mb-2 text-xs text-red-600">
                      {errors.freelancerProfiles}
                    </p>
                  )}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {['upwork', 'fiverr', 'freelancer'].map((key) => (
                      <div key={key}>
                        <input
                          type="url"
                          value={form.freelancerProfiles[key]}
                          onChange={handleNested('freelancerProfiles', key)}
                          placeholder={`${key.charAt(0).toUpperCase() + key.slice(1)} URL`}
                          className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                        />
                        {errors[`freelancerProfiles.${key}`] && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors[`freelancerProfiles.${key}`]}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {form.userType === 'company' && (
                <div className="rounded-xl border border-border bg-light-blue/30 p-4">
                  <h3 className="mb-3 text-sm font-bold text-dark-navy">
                    Company Details *
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <input
                        type="text"
                        value={form.companyDetails.companyName}
                        onChange={handleNested('companyDetails', 'companyName')}
                        placeholder="Company Name *"
                        className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                      />
                      {errors['companyDetails.companyName'] && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors['companyDetails.companyName']}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        type="url"
                        value={form.companyDetails.websiteUrl}
                        onChange={handleNested('companyDetails', 'websiteUrl')}
                        placeholder="Company Website URL *"
                        className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                      />
                      {errors['companyDetails.websiteUrl'] && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors['companyDetails.websiteUrl']}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        type="text"
                        value={form.companyDetails.position}
                        onChange={handleNested('companyDetails', 'position')}
                        placeholder="Your Position *"
                        className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                      />
                      {errors['companyDetails.position'] && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors['companyDetails.position']}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full cursor-pointer rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:opacity-60"
              >
                {submitting ? 'Submitting...' : 'Submit Author Application'}
              </button>
            </form>
          )}
        </div>
      </Container>
      </div>
    </div>
  );
}
