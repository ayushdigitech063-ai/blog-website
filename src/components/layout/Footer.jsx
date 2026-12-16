import { useState } from 'react';
import {
  FaBookOpen,
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaPhoneAlt,
  FaYoutube,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { siteData } from '../../data/site';
import { useCategories } from '../../hooks/useCategories';
import Button from '../ui/Button';
import Container from '../ui/Container';

const SOCIAL_ICONS = {
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  facebook: FaFacebookF,
  youtube: FaYoutube,
};

export default function Footer() {
  const { contact, socials, footer } = siteData;
  const { categories, loading, error } = useCategories();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="bg-navy text-white">
      <div className="bg-primary">
        <Container className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[length:var(--text-section)] font-bold text-white">
              {footer.ctaStrip.title}
            </h2>
            <p className="mt-1 text-[length:var(--text-small)] text-white/85">
              {footer.ctaStrip.description}
            </p>
          </div>
          <Button
            to={footer.ctaStrip.buttonTo}
            variant="outline"
            className="shrink-0 rounded-full border-white text-white hover:bg-white hover:text-primary"
          >
            {footer.ctaStrip.buttonLabel}
          </Button>
        </Container>
      </div>

      <Container className="py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-[length:var(--text-section)] font-bold text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                <FaBookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>Blogs</span>
            </Link>
            <p className="text-[length:var(--text-small)] text-white/75">
              {footer.description}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary-light"
                  >
                    {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-[length:var(--text-card)] font-semibold text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[length:var(--text-small)] text-white/75">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="transition-colors hover:text-primary-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[length:var(--text-card)] font-semibold text-white">
              Categories
            </h3>
            {loading && (
              <p className="text-[length:var(--text-small)] text-white/60">
                Loading categories...
              </p>
            )}
            {!loading && error && (
              <p className="text-[length:var(--text-small)] text-white/60">
                Categories unavailable.
              </p>
            )}
            {!loading && !error && categories.length === 0 && (
              <p className="text-[length:var(--text-small)] text-white/60">
                No categories found.
              </p>
            )}
            {!loading && !error && categories.length > 0 && (
              <ul className="space-y-2.5 text-[length:var(--text-small)] text-white/75">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      to={`/?category=${category.slug}`}
                      className="transition-colors hover:text-primary-light"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-[length:var(--text-card)] font-semibold text-white">
              Contact
            </h3>
            <ul className="space-y-2.5 text-[length:var(--text-small)] text-white/75">
              <li className="flex items-start gap-2.5">
                <FaPhoneAlt className="mt-1 h-3.5 w-3.5 shrink-0 text-primary-light" aria-hidden="true" />
                <span>{contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FaEnvelope className="mt-1 h-3.5 w-3.5 shrink-0 text-primary-light" aria-hidden="true" />
                <span>{contact.email}</span>
              </li>
            </ul>

            <form onSubmit={handleSubscribe} className="space-y-2 pt-2">
              <label
                htmlFor="footer-newsletter"
                className="block text-[length:var(--text-small)] font-medium text-white"
              >
                {footer.newsletter.title}
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={footer.newsletter.placeholder}
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-[length:var(--text-small)] text-white placeholder:text-white/50 focus:border-primary-light focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-primary px-4 py-2 text-[length:var(--text-small)] font-semibold text-white transition-colors hover:bg-primary-light"
                >
                  {footer.newsletter.buttonLabel}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[length:var(--text-small)] text-white/60 sm:flex-row">
          <p>{footer.copyright}</p>
          <div className="flex items-center gap-6">
            {footer.legalLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
