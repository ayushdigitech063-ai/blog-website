import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaTimes, FaUserCircle } from 'react-icons/fa';
import { getUserById } from '../../services/userService';
import Button from '../ui/Button';
import Loader from '../ui/Loader';

export default function UserDetailsModal({ isOpen, onClose, userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen || !userId) return;

    let active = true;
    async function load() {
      try {
        setLoading(true);
        const data = await getUserById(userId);
        if (active) setUser(data);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to load user details');
        onClose();
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [isOpen, userId, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-details-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
          <h3
            id="user-details-title"
            className="text-[length:var(--text-card)] font-bold text-navy"
          >
            User Details
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-background hover:text-navy"
            aria-label="Close modal"
          >
            <FaTimes className="h-4 w-4" />
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <Loader text="Loading user details..." />
          </div>
        ) : user ? (
          <div className="space-y-4 text-[length:var(--text-small)]">
            <div className="flex items-center gap-4">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-14 w-14 rounded-full border border-border object-cover"
                />
              ) : (
                <FaUserCircle className="h-14 w-14 text-primary" aria-hidden="true" />
              )}
              <div>
                <p className="text-[length:var(--text-card)] font-bold text-navy">
                  {user.name}
                </p>
                <p className="text-muted">{user.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-background p-4">
              <div>
                <span className="text-muted">Role:</span>{' '}
                <span className="font-semibold capitalize text-navy">
                  {user.role?.replace('_', ' ')}
                </span>
              </div>
              <div>
                <span className="text-muted">Status:</span>{' '}
                <span className="font-semibold text-primary">
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div>
                <span className="text-muted">Phone:</span>{' '}
                <span className="font-medium text-navy">{user.phone || '—'}</span>
              </div>
              <div>
                <span className="text-muted">Joined:</span>{' '}
                <span className="font-medium text-navy">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
                </span>
              </div>
            </div>

            {user.bio && (
              <div>
                <p className="mb-1 font-semibold text-navy">Bio</p>
                <p className="text-muted">{user.bio}</p>
              </div>
            )}

            <div className="flex justify-end border-t border-border pt-4">
              <Button type="button" variant="outline-primary" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
