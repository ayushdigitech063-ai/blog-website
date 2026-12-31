import { useEffect, useState } from 'react';
import { FaBars, FaUserCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { ROLE_CONFIG } from '../../data/roles';
import { getAuthorProfile } from '../../services/authorAuthService';
import { getCurrentAdminProfile } from '../../services/superAdminAuthService';

export default function RoleTopBar({ role, onMenuClick }) {
  const config = ROLE_CONFIG[role] || ROLE_CONFIG.author;
  const [profileName, setProfileName] = useState(config.title);

  useEffect(() => {
    let active = true;
    const fetchProfile =
      role === 'author' ? getAuthorProfile : getCurrentAdminProfile;

    fetchProfile()
      .then((user) => {
        if (active && user?.name) {
          setProfileName(user.name);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [role]);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-border bg-white px-4 sm:h-20 sm:px-6 lg:px-8">
      <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border p-2 text-navy lg:hidden"
          aria-label="Open sidebar"
        >
          <FaBars className="h-5 w-5" />
        </button>
        <h1 className="truncate text-[15px] font-bold text-navy sm:text-[length:var(--text-section)]">
          {config.title} Dashboard
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
        <Link
          to="/"
          className="whitespace-nowrap text-xs font-medium text-primary transition-colors hover:text-primary-light sm:text-[length:var(--text-small)]"
        >
          View Site
        </Link>
        <Link
          to={`${config.basePath}/profile`}
          className="flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1.5 transition-colors hover:border-primary sm:gap-2 sm:px-3"
          title="View Profile"
        >
          <FaUserCircle className="h-4 w-4 shrink-0 text-primary sm:h-5 sm:w-5" aria-hidden="true" />
          <span className="max-w-[90px] truncate text-xs font-medium text-navy sm:max-w-none sm:text-[length:var(--text-small)]">
            {profileName}
          </span>
        </Link>
      </div>
    </header>
  );
}
