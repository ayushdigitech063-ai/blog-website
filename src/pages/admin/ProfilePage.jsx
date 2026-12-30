import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  FaCalendarAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaUserCircle,
  FaUserShield,
} from 'react-icons/fa';
import Loader from '../../components/ui/Loader';
import { getAuthorProfile } from '../../services/authorAuthService';
import { getCurrentAdminProfile } from '../../services/superAdminAuthService';

export default function ProfilePage({ role = 'super_admin' }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadProfile() {
      try {
        setLoading(true);
        setError('');
        const data =
          role === 'author'
            ? await getAuthorProfile()
            : await getCurrentAdminProfile();
        if (active) {
          setUser(data);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to load profile';
        if (active) setError(msg);
        toast.error(msg);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();
    return () => {
      active = false;
    };
  }, [role]);

  if (loading) {
    return (
      <div className="flex justify-center rounded-xl border border-border bg-white p-12 shadow-sm">
        <Loader text="Loading profile..." />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-[length:var(--text-small)] text-red-600">
        {error || 'Profile not available.'}
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-start gap-5 border-b border-border pb-6 sm:flex-row sm:items-center">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="h-20 w-20 rounded-full border border-border object-cover"
            />
          ) : (
            <FaUserCircle className="h-20 w-20 text-primary" aria-hidden="true" />
          )}

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-[length:var(--text-section)] font-bold text-navy">
                {user.name}
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-light-blue px-3 py-1 text-[length:var(--text-small)] font-semibold capitalize text-primary">
                <FaUserShield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{user.role?.replace('_', ' ') || role.replace('_', ' ')}</span>
              </span>
            </div>
            <p className="mt-1 text-[length:var(--text-small)] text-muted">
              {user.email}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
            <FaEnvelope className="h-4 w-4 text-primary" aria-hidden="true" />
            <div>
              <p className="text-[12px] font-medium text-muted">Email</p>
              <p className="text-[length:var(--text-small)] font-semibold text-navy">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
            <FaPhoneAlt className="h-4 w-4 text-primary" aria-hidden="true" />
            <div>
              <p className="text-[12px] font-medium text-muted">Phone</p>
              <p className="text-[length:var(--text-small)] font-semibold text-navy">
                {user.phone || '—'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
            <FaCalendarAlt className="h-4 w-4 text-primary" aria-hidden="true" />
            <div>
              <p className="text-[12px] font-medium text-muted">Joined</p>
              <p className="text-[length:var(--text-small)] font-semibold text-navy">
                {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
            <FaUserShield className="h-4 w-4 text-primary" aria-hidden="true" />
            <div>
              <p className="text-[12px] font-medium text-muted">Account Status</p>
              <p className="text-[length:var(--text-small)] font-semibold text-primary">
                {user.isActive === false ? 'Inactive' : 'Active'}
              </p>
            </div>
          </div>
        </div>

        {user.bio && (
          <div className="mt-6 border-t border-border pt-5">
            <h3 className="text-[length:var(--text-small)] font-bold uppercase tracking-wider text-navy">
              Bio
            </h3>
            <p className="mt-1.5 text-[length:var(--text-small)] text-muted">
              {user.bio}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
