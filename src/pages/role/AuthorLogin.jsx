import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  FaBookOpen,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaPenNib,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import { loginAuthor } from '../../services/authorAuthService';

export default function AuthorLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await loginAuthor({ email, password });
      toast.success('Logged in as Author');
      navigate('/author/dashboard', { replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Login failed');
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
            className="mx-auto mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white"
          >
            <FaBookOpen className="h-5 w-5" aria-hidden="true" />
          </Link>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[length:var(--text-small)] font-medium text-primary">
            <FaPenNib className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Author Portal</span>
          </div>
          <h1 className="text-[length:var(--text-section)] font-bold text-navy">
            Author Sign In
          </h1>
          <p className="mt-1 text-[length:var(--text-small)] text-muted">
            Sign in to submit and manage your blog posts
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="author-email"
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
                id="author-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="author@blogsphere.com"
                className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="author-password"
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
                id="author-password"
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
            <span>{loading ? 'Signing In...' : 'Sign In as Author'}</span>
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
