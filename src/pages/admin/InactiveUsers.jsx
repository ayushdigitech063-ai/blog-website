import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaEye, FaSearch, FaTrash, FaTrashAlt, FaUserSlash } from 'react-icons/fa';
import UserDetailsModal from '../../components/admin/UserDetailsModal';
import Loader from '../../components/ui/Loader';
import {
  hardDeleteUser,
  listUsers,
  softDeleteUser,
  toggleUserStatus,
} from '../../services/userService';

export default function InactiveUsers({ isSuperAdmin = false }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [togglingId, setTogglingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [viewUserId, setViewUserId] = useState(null);

  const loadInactiveUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await listUsers({
        includeDeleted: 'true',
        ...(roleFilter ? { role: roleFilter } : {}),
        ...(search.trim() ? { search: search.trim() } : {}),
      });
      const list = Array.isArray(data) ? data : data.users || data.items || [];
      setUsers(list.filter((u) => u.isActive === false));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load inactive users';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [roleFilter, search]);

  useEffect(() => {
    loadInactiveUsers();
  }, [loadInactiveUsers]);

  const handleActivate = async (user) => {
    try {
      setTogglingId(user._id);
      await toggleUserStatus(user._id, true);
      toast.success('User activated successfully');
      await loadInactiveUsers();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to activate user');
    } finally {
      setTogglingId(null);
    }
  };

  const handleSoftDelete = async (user) => {
    if (!window.confirm(`Soft delete ${user.name}?`)) return;
    try {
      setDeletingId(user._id);
      await softDeleteUser(user._id);
      toast.success('User soft deleted');
      await loadInactiveUsers();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to soft delete user');
    } finally {
      setDeletingId(null);
    }
  };

  const handleHardDelete = async (user) => {
    if (!window.confirm(`Permanently delete ${user.name}? This cannot be undone.`)) return;
    try {
      setDeletingId(user._id);
      await hardDeleteUser(user._id);
      toast.success('User permanently deleted');
      await loadInactiveUsers();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete user');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-dark-navy">
            <FaUserSlash className="text-primary" />
            Inactive Users
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            View and reactivate deactivated users across the platform.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-text-secondary" />
          <input
            type="text"
            placeholder="Search inactive users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-white py-2 pl-9 pr-3 text-sm text-dark-navy focus:border-primary focus:outline-none"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="seo_manager">SEO Manager</option>
          <option value="author">Author</option>
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader text="Loading inactive users..." />
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-xl border border-border bg-white p-10 text-center text-sm text-text-secondary">
          No inactive users found.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-background text-xs font-semibold uppercase tracking-wider text-text-secondary">
                <tr>
                  <th className="px-6 py-3.5">Name</th>
                  <th className="px-6 py-3.5">Email</th>
                  <th className="px-6 py-3.5">Role</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="hover:bg-background/60"
                  >
                    <td className="px-6 py-4 font-semibold text-dark-navy">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 text-text-secondary">{user.email}</td>
                    <td className="px-6 py-4 capitalize text-text-secondary">
                      {String(user.role || '').replace('_', ' ')}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                        Inactive
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleActivate(user)}
                          disabled={togglingId === user._id || user.isDeleted}
                          className="cursor-pointer rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
                        >
                          {togglingId === user._id ? 'Activating...' : 'Activate'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewUserId(user._id)}
                          className="cursor-pointer rounded-lg border border-border p-2 text-text-secondary hover:border-primary hover:text-primary"
                          title="View Details"
                        >
                          <FaEye className="text-xs" />
                        </button>
                        {!user.isDeleted && (
                          <button
                            type="button"
                            onClick={() => handleSoftDelete(user)}
                            disabled={deletingId === user._id}
                            className="cursor-pointer rounded-lg border border-border p-2 text-amber-600 hover:bg-amber-50 disabled:opacity-50"
                            title="Soft Delete"
                          >
                            <FaTrash className="text-xs" />
                          </button>
                        )}
                        {isSuperAdmin && (
                          <button
                            type="button"
                            onClick={() => handleHardDelete(user)}
                            disabled={deletingId === user._id}
                            className="cursor-pointer rounded-lg border border-border p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
                            title="Permanent Delete"
                          >
                            <FaTrashAlt className="text-xs" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {viewUserId && (
        <UserDetailsModal
          userId={viewUserId}
          onClose={() => setViewUserId(null)}
        />
      )}
    </div>
  );
}
