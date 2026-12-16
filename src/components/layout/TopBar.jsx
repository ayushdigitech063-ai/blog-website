import {
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaPhoneAlt,
  FaYoutube,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { siteData } from '../../data/site';
import Container from '../ui/Container';

const SOCIAL_ICONS = {
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  facebook: FaFacebookF,
  youtube: FaYoutube,
};

export default function TopBar() {
  const { contact, socials } = siteData;

  return (
    <div className="bg-navy text-white">
      <Container className="flex min-h-[40px] flex-wrap items-center justify-between gap-2 py-1.5 text-[length:var(--text-small)]">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
            className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-primary-light"
          >
            <FaPhoneAlt className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
            <span>{contact.phone}</span>
          </a>
          <span className="hidden h-4 w-px bg-white/25 sm:inline-block" aria-hidden="true" />
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-primary-light"
          >
            <FaEnvelope className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
            <span>{contact.email}</span>
          </a>
        </div>

        <div className="flex items-center gap-3" aria-label="Social links">
          {socials.map((social) => {
            const Icon = SOCIAL_ICONS[social.icon];
            return (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="flex h-7 w-7 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-white"
              >
                {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
              </a>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
