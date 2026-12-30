import { useState } from 'react';
import {
  FaBookOpen,
  FaEdit,
  FaEnvelopeOpenText,
  FaFolderOpen,
  FaSearch,
  FaSignOutAlt,
  FaTachometerAlt,
  FaTimes,
  FaUsers,
} from 'react-icons/fa';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ROLE_CONFIG } from '../../data/roles';
import { logoutAuthor } from '../../services/authorAuthService';
import { logoutSuperAdmin } from '../../services/superAdminAuthService';
import Loader from '../ui/Loader';

const NAV_ICONS = {
  dashboard: FaTachometerAlt,
  users: FaUsers,
  category: FaFolderOpen,
  blog: FaEnvelopeOpenText,
  enquiry: FaEnvelopeOpenText,
  edit: FaEdit,
  meta: FaSearch,
};

const BACKEND_ROLE_MAP = {
  admin: 'admin',
  SEO_MANAGER: 'seo_manager',
  author: 'author',
};

export default function RoleSidebar({ role, isOpen, onClose }) {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const config = ROLE_CONFIG[role] || ROLE_CONFIG.author;

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      if (role === 'author') {
        await logoutAuthor();
      } else {
        await logoutSuperAdmin(BACKEND_ROLE_MAP[role] || role);
      }
      toast.success('Logged out successfully');
    } catch {
      toast.error('Session expired');
    } finally {
      setLoggingOut(false);
    }
    onClose?.();
    navigate(config.loginPath || '/login', { replace: true });
  };

  return (
    <>
      {loggingOut && <Loader fullScreen text="Logging out..." />}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-navy text-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <Link
            to={`${config.basePath}/dashboard`}
            className="flex items-center gap-2.5 text-[length:var(--text-card)] font-bold text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
              <FaBookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              Blog<span className="text-primary-light">Sphere</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/75 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <FaTimes className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 px-4 py-6" aria-label={`${config.title} navigation`}>
          {config.navItems.map((item) => {
            const Icon = NAV_ICONS[item.icon] || FaFolderOpen;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-2.5 text-[length:var(--text-small)] font-medium transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-2.5 text-[length:var(--text-small)] font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <FaSignOutAlt className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
