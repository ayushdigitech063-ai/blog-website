import { useState } from 'react';
import {
  FaBookOpen,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaSearch,
  FaShieldAlt,
  FaUserShield,
} from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import { loginAdminService } from '../../services/superAdminAuthService';

const ROLES = [
  {
    id: 'super_admin',
    label: 'Supper Admin',
    icon: FaShieldAlt,
    loginPath: '/supper-admin/login',
    redirect: '/supper-admin/dashboard',
  },
  {
    id: 'admin',
    label: 'Admin',
    icon: FaUserShield,
    loginPath: '/admin/login',
    redirect: '/admin/dashboard',
  },
  {
    id: 'seo_manager',
    label: 'Editor (SEO)',
    icon: FaSearch,
    loginPath: '/seo-manager/login',
    redirect: '/seo-manager/dashboard',
  },
];

export default function RoleLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialRole =
    ROLES.find((r) => r.loginPath === location.pathname)?.id || 'super_admin';
  const [role, setRole] = useState(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const activeRole = ROLES.find((r) => r.id === role) || ROLES[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await loginAdminService({ email, password, role });
      toast.success(`Logged in as ${activeRole.label}`);
      navigate(activeRole.redirect, { replace: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <Link
            to="/"
            className="mx-auto mb-4 inline-flex items-center justify-center"
          >
            <img src="/logo.png" alt="Blogs" className="h-28 w-56 object-contain contrast-110 brightness-105" />
          </Link>
          <h1 className="text-[length:var(--text-section)] font-bold text-navy">
            Team Sign In
          </h1>
          <p className="mt-1 text-[length:var(--text-small)] text-muted">
            Select your role to access the management portal
          </p>
        </div>

        <div className="mb-6 grid grid-cols-3 gap-2">
          {ROLES.map((item) => {
            const Icon = item.icon;
            const selected = role === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setRole(item.id);
                  setError('');
                  navigate(item.loginPath, { replace: true });
                }}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-center text-[length:var(--text-small)] font-medium transition-colors ${
                  selected
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-background text-navy hover:border-primary/40'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="leading-tight">{item.label}</span>
              </button>
            );
          })}
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-[length:var(--text-small)] text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="role-email"
              className="mb-1.5 block text-[length:var(--text-small)] font-medium text-navy"
            >
              Email Address
            </label>
            <div className="relative">
              <FaEnvelope
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="role-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@blogsphere.com"
                className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="role-password"
              className="mb-1.5 block text-[length:var(--text-small)] font-medium text-navy"
            >
              Password
            </label>
            <div className="relative">
              <FaLock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="role-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-10 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-navy"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <FaEyeSlash className="h-4 w-4" />
                ) : (
                  <FaEye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            variant="primary"
            className="w-full rounded-full py-2.5 disabled:opacity-60"
          >
            {loading ? <Loader size="sm" /> : null}
            <span>{loading ? 'Signing In...' : `Sign In as ${activeRole.label}`}</span>
          </Button>
        </form>

        <div className="mt-6 border-t border-border pt-4 text-center">
          <Link
            to="/"
            className="text-[length:var(--text-small)] font-medium text-muted hover:text-primary"
          >
            ← Back to Website
          </Link>
        </div>
      </div>
    </div>
  );
}
