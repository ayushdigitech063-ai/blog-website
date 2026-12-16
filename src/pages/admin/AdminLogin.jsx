import { useState } from 'react';
import { FaBookOpen, FaEnvelope, FaLock } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/admin/categories');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
            <FaBookOpen className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-[length:var(--text-section)] font-bold text-navy">
            Admin Login
          </h1>
          <p className="mt-1 text-[length:var(--text-small)] text-muted">
            Sign in to manage BlogSphere categories and enquiries
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="admin-email"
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
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@blogsphere.com"
                className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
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
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" className="w-full rounded-full py-3">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
}
