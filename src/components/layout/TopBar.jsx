import { useEffect, useState } from 'react';
import {
  FaEnvelope,
  FaFacebookF,
  FaGlobe,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaYoutube,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { getPublicSiteInfo } from '../../services/siteInfoService';
import Container from '../ui/Container';

const SOCIAL_ITEMS = [
  { key: 'linkedin', label: 'LinkedIn', Icon: FaLinkedinIn },
  { key: 'twitter', label: 'X (Twitter)', Icon: FaXTwitter },
  { key: 'facebook', label: 'Facebook', Icon: FaFacebookF },
  { key: 'instagram', label: 'Instagram', Icon: FaInstagram },
  { key: 'youtube', label: 'YouTube', Icon: FaYoutube },
  { key: 'website', label: 'Website', Icon: FaGlobe },
];

export default function TopBar() {
  const [siteInfo, setSiteInfo] = useState(null);

  useEffect(() => {
    let active = true;
    getPublicSiteInfo()
      .then((info) => {
        if (active) setSiteInfo(info);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const phone = siteInfo?.phoneNumbers?.[0] || '';
  const email = siteInfo?.email || '';
  const socialLinks = siteInfo?.socialLinks || {};
  const activeSocials = SOCIAL_ITEMS.filter((item) => socialLinks[item.key]);

  return (
    <div className="bg-navy text-white">
      <Container className="flex min-h-[36px] items-center justify-between gap-2 py-1 text-xs sm:min-h-[40px] sm:py-1.5 sm:text-[length:var(--text-small)]">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          {phone && (
            <a
              href={`tel:${phone.replace(/[^+\d]/g, '')}`}
              className="inline-flex truncate items-center gap-1.5 text-white/90 transition-colors hover:text-primary-light"
            >
              <FaPhoneAlt className="h-3 w-3 shrink-0 text-white/80" aria-hidden="true" />
              <span className="truncate">
                {phone}
                <span className="hidden sm:inline"> - Sales &amp; Marketing Team</span>
              </span>
            </a>
          )}
          {phone && email && (
            <span className="hidden h-4 w-px bg-white/25 md:inline-block" aria-hidden="true" />
          )}
          {email && (
            <a
              href={`mailto:${email}`}
              className="hidden items-center gap-2 text-white/90 transition-colors hover:text-primary-light md:inline-flex"
            >
              <FaEnvelope className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
              <span>{email}</span>
            </a>
          )}
        </div>

        <div className="hidden shrink-0 items-center gap-3 md:flex" aria-label="Social links">
          {activeSocials.map(({ key, label, Icon }) => (
            <a
              key={key}
              href={socialLinks[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-7 w-7 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </Container>
    </div>
  );
}
