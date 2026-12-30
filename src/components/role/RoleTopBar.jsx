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
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex items-center justify-center rounded-lg border border-border p-2 text-navy lg:hidden"
          aria-label="Open sidebar"
        >
          <FaBars className="h-5 w-5" />
        </button>
        <h1 className="text-[length:var(--text-card)] font-bold text-navy sm:text-[length:var(--text-section)]">
          {config.title} Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="text-[length:var(--text-small)] font-medium text-primary transition-colors hover:text-primary-light"
        >
          View Site
        </Link>
        <Link
          to={`${config.basePath}/profile`}
          className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 transition-colors hover:border-primary"
          title="View Profile"
        >
          <FaUserCircle className="h-5 w-5 text-primary" aria-hidden="true" />
          <span className="text-[length:var(--text-small)] font-medium text-navy">
            {profileName}
          </span>
        </Link>
      </div>
    </header>
  );
}
