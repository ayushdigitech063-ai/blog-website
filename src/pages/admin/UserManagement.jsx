import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaEdit, FaEye, FaPlus, FaSearch, FaTrash, FaTrashAlt } from 'react-icons/fa';
import UserDetailsModal from '../../components/admin/UserDetailsModal';
import UserFormModal from '../../components/admin/UserFormModal';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import {
  hardDeleteUser,
  listUsers,
  softDeleteUser,
  toggleUserStatus,
} from '../../services/userService';

export default function UserManagement({ isSuperAdmin = false }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [togglingId, setTogglingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editUserId, setEditUserId] = useState(null);
  const [viewUserId, setViewUserId] = useState(null);

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await listUsers({
        includeDeleted: 'true',
        ...(roleFilter ? { role: roleFilter } : {}),
        ...(search.trim() ? { search: search.trim() } : {}),
      });
      const list = Array.isArray(data) ? data : data.users || data.items || [];
      setUsers(list.filter((u) => u.isActive !== false));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load users';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [roleFilter, search]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleToggleStatus = async (user) => {
    try {
      setTogglingId(user._id);
      await toggleUserStatus(user._id, !user.isActive);
      toast.success(
        `User ${!user.isActive ? 'activated' : 'deactivated'} successfully`
      );
      await loadUsers();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update status');
    } finally {
      setTogglingId(null);
    }
  };

  const handleSoftDelete = async (user) => {
    try {
      setDeletingId(user._id);
      await softDeleteUser(user._id);
      toast.success('User soft deleted successfully');
      await loadUsers();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to soft delete user');
    } finally {
      setDeletingId(null);
    }
  };

  const handleHardDelete = async (user) => {
    try {
      setDeletingId(user._id);
      await hardDeleteUser(user._id);
      toast.success('User permanently deleted');
      await loadUsers();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to permanently delete user');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[length:var(--text-section)] font-bold text-navy">
              User Management
            </h2>
            <p className="mt-1 text-[length:var(--text-small)] text-muted">
              Manage Admins, SEO Managers, and Authors
            </p>
          </div>

          <Button
            type="button"
            variant="primary"
            onClick={() => {
              setEditUserId(null);
              setFormOpen(true);
            }}
            className="rounded-full"
          >
            <FaPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Create User</span>
          </Button>
        </div>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <FaSearch
              className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full rounded-lg border border-border bg-background py-2 pl-10 pr-4 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-lg border border-border bg-background px-3.5 py-2 text-[length:var(--text-small)] text-navy focus:border-primary focus:bg-white focus:outline-none"
          >
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="seo_manager">SEO Manager</option>
            {/* <option value="author">Author</option> */}
          </select>
        </div>

        {loading && (
          <div className="flex justify-center py-8">
            <Loader text="Loading users..." />
          </div>
        )}

        {!loading && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[length:var(--text-small)] text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && users.length === 0 && (
          <p className="py-8 text-center text-[length:var(--text-small)] text-muted">
            No users found.
          </p>
        )}

        {!loading && !error && users.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[length:var(--text-small)]">
              <thead>
                <tr className="border-b border-border bg-background text-navy">
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Email</th>
                  <th className="px-4 py-3 font-semibold">Phone</th>
                  <th className="px-4 py-3 font-semibold">Role</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className={`hover:bg-background/60 ${
                      user.isDeleted ? 'opacity-50 blur-[1px]' : ''
                    }`}
                  >
                    <td className="px-4 py-3 font-semibold text-navy">{user.name}</td>
                    <td className="px-4 py-3 text-muted">{user.email}</td>
                    <td className="px-4 py-3 text-muted">{user.phone || '—'}</td>
                    <td className="px-4 py-3">
                      <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 font-medium capitalize text-primary">
                        {user.role?.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={togglingId === user._id}
                        onClick={() => handleToggleStatus(user)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-0.5 font-medium transition-colors disabled:opacity-60 ${
                          user.isActive
                            ? 'bg-primary/10 text-primary hover:bg-primary/20'
                            : 'bg-red-50 text-red-600 hover:bg-red-100'
                        }`}
                      >
                        {togglingId === user._id ? (
                          <Loader size="sm" />
                        ) : (
                          <span>{user.isActive ? 'Active' : 'Inactive'}</span>
                        )}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setViewUserId(user._id)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-navy transition-colors hover:border-primary hover:text-primary"
                          aria-label={`View ${user.name}`}
                        >
                          <FaEye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditUserId(user._id);
                            setFormOpen(true);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-navy transition-colors hover:border-primary hover:text-primary"
                          aria-label={`Edit ${user.name}`}
                        >
                          <FaEdit className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === user._id}
                          onClick={() => handleSoftDelete(user)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-navy transition-colors hover:border-red-300 hover:text-red-600 disabled:opacity-60"
                          aria-label={`Soft delete ${user.name}`}
                        >
                          {deletingId === user._id ? (
                            <Loader size="sm" />
                          ) : (
                            <FaTrashAlt className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>Soft Delete</span>
                        </button>
                        {isSuperAdmin && (
                          <button
                            type="button"
                            disabled={deletingId === user._id}
                            onClick={() => handleHardDelete(user)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-red-600 transition-colors hover:bg-red-100 disabled:opacity-60"
                            aria-label={`Permanent delete ${user.name}`}
                          >
                            {deletingId === user._id ? (
                              <Loader size="sm" />
                            ) : (
                              <FaTrash className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>Permanent Delete</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <UserFormModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        userId={editUserId}
        onSaved={loadUsers}
      />

      <UserDetailsModal
        isOpen={Boolean(viewUserId)}
        onClose={() => setViewUserId(null)}
        userId={viewUserId}
      />
    </>
  );
}
