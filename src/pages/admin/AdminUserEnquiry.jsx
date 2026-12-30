import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaCheck, FaEye, FaPlus, FaTimes, FaUserClock } from 'react-icons/fa';
import Loader from '../../components/ui/Loader';
import BecomeAnAuthor from '../BecomeAnAuthor';
import {
  approveAuthorEnquiry,
  getAuthorEnquiryDetails,
  listAuthorEnquiries,
  rejectAuthorEnquiry,
} from '../../services/authorEnquiryService';
import {
  assignPackageToAuthor,
  listAdminPackages,
} from '../../services/packageService';
import {
  approveAuthorEnquirySchema,
  rejectAuthorEnquirySchema,
} from '../../validations/authorEnquirySchema';
import { assignPackageSchema } from '../../validations/packageSchema';

export default function AdminUserEnquiry() {
  const [enquiries, setEnquiries] = useState([]);
  const [packages, setPackages] = useState([]);
  const [assigningId, setAssigningId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [approveTarget, setApproveTarget] = useState(null);
  const [password, setPassword] = useState('');
  const [approveError, setApproveError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const [rejectTarget, setRejectTarget] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [rejectError, setRejectError] = useState('');
  const [addAuthorOpen, setAddAuthorOpen] = useState(false);

  const loadEnquiries = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await listAuthorEnquiries(
        statusFilter ? { status: statusFilter } : {}
      );
      const list = Array.isArray(data)
        ? data
        : data.enquiries || data.items || [];
      setEnquiries(list);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load enquiries';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  useEffect(() => {
    listAdminPackages()
      .then((data) => {
        const list = Array.isArray(data) ? data : data.packages || data.items || [];
        setPackages(list);
      })
      .catch(() => {});
  }, []);

  const handleAssignPackage = async (item, packageId) => {
    if (!packageId) return;
    if (item.status !== 'approved') {
      toast.error('Please approve the author enquiry before assigning a package');
      return;
    }
    const authorId =
      item.approvedUserId?._id ||
      item.approvedUserId ||
      item.createdUserId?._id ||
      item.createdUserId ||
      item.authorId?._id ||
      item.authorId ||
      item.userId?._id ||
      item.userId ||
      item.user?._id ||
      item.user ||
      item.author?._id ||
      item.author ||
      item._id;
    const selectedPkg = packages.find((p) => (p._id || p.id) === packageId);
    const parsed = assignPackageSchema.safeParse({
      authorId,
      packageId,
      billingCycle: selectedPkg?.billingCycle || 'one_time',
      pricePaid: selectedPkg?.price ?? 0,
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || 'Invalid assignment data');
      return;
    }

    try {
      setAssigningId(item._id);
      await assignPackageToAuthor(parsed.data);
      toast.success(`Assigned "${selectedPkg?.name || 'Package'}" to ${item.name}`);
      await loadEnquiries();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to assign package');
    } finally {
      setAssigningId(null);
    }
  };

  const handleViewDetails = async (id) => {
    try {
      setDetailsLoading(true);
      const detail = await getAuthorEnquiryDetails(id);
      setSelectedEnquiry(detail);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to load details');
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleApproveSubmit = async (e) => {
    e.preventDefault();
    const parsed = approveAuthorEnquirySchema.safeParse({ password });
    if (!parsed.success) {
      setApproveError(parsed.error.issues[0]?.message || 'Invalid password');
      return;
    }

    try {
      setActionLoading(true);
      await approveAuthorEnquiry(approveTarget._id, parsed.data.password);
      toast.success('Author enquiry approved successfully');
      setApproveTarget(null);
      setPassword('');
      setApproveError('');
      await loadEnquiries();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to approve');
    } finally {
      setActionLoading(false);
    }
  };

  const handleRejectSubmit = async (e) => {
    e.preventDefault();
    const parsed = rejectAuthorEnquirySchema.safeParse({ rejectionReason });
    if (!parsed.success) {
      setRejectError(parsed.error.issues[0]?.message || 'Invalid reason');
      return;
    }

    try {
      setActionLoading(true);
      await rejectAuthorEnquiry(rejectTarget._id, parsed.data.rejectionReason);
      toast.success('Author enquiry rejected');
      setRejectTarget(null);
      setRejectionReason('');
      setRejectError('');
      await loadEnquiries();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to reject');
    } finally {
      setActionLoading(false);
    }
  };

  if (addAuthorOpen) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-dark-navy">Add Author</h1>
          <button
            type="button"
            onClick={() => {
              setAddAuthorOpen(false);
              loadEnquiries();
            }}
            className="cursor-pointer rounded-lg border border-border bg-white px-4 py-2 text-sm font-semibold text-dark-navy hover:bg-background"
          >
            Back to Author Management
          </button>
        </div>
        <BecomeAnAuthor showHero={false} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-dark-navy">
            <FaUserClock className="text-primary" />
            Author Management
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Review, approve, or reject author account applications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>

          <button
            type="button"
            onClick={() => setAddAuthorOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary/90"
          >
            <FaPlus className="text-xs" />
            Add Author
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader text="Loading author enquiries..." />
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      ) : enquiries.length === 0 ? (
        <div className="rounded-xl border border-border bg-white p-10 text-center text-sm text-text-secondary">
          No author enquiries found.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-background text-xs font-semibold uppercase tracking-wider text-text-secondary">
                <tr>
                  <th className="px-6 py-3.5">Applicant</th>
                  <th className="px-6 py-3.5">Email</th>
                  <th className="px-6 py-3.5">Type</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5">Assigned Package</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {enquiries.map((item) => (
                  <tr key={item._id} className="hover:bg-background/60">
                    <td className="px-6 py-4 font-semibold text-dark-navy">
                      {item.name}
                    </td>
                    <td className="px-6 py-4 text-text-secondary">{item.email}</td>
                    <td className="px-6 py-4 capitalize text-text-secondary">
                      {item.userType}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          item.status === 'approved'
                            ? 'bg-emerald-50 text-emerald-700'
                            : item.status === 'rejected'
                            ? 'bg-red-50 text-red-600'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {item.status || 'pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={item.assignedPackage?._id || item.assignedPackage || ''}
                        disabled={assigningId == item._id}
                        onChange={(e) => handleAssignPackage(item, e.target.value)}
                        className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-dark-navy focus:border-primary focus:outline-none disabled:opacity-50"
                      >
                        <option value="">Select package</option>
                        {packages.map((pkg) => (
                          <option key={pkg._id || pkg.id} value={pkg._id || pkg.id}>
                            {pkg.name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleViewDetails(item._id)}
                          className="cursor-pointer rounded-lg border border-border p-2 text-text-secondary hover:border-primary hover:text-primary"
                          title="View Details"
                        >
                          <FaEye className="text-xs" />
                        </button>
                        {item.status === 'pending' && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setApproveTarget(item);
                                setPassword('');
                                setApproveError('');
                              }}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                            >
                              <FaCheck className="text-[10px]" />
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRejectTarget(item);
                                setRejectionReason('');
                                setRejectError('');
                              }}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
                            >
                              <FaTimes className="text-[10px]" />
                              Reject
                            </button>
                          </>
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

      {detailsLoading && <Loader fullScreen text="Loading enquiry details..." />}

      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-lg font-bold text-dark-navy">
                Enquiry Details
              </h3>
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="cursor-pointer rounded-lg p-1.5 text-text-secondary hover:bg-background"
              >
                <FaTimes />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <p>
                <span className="font-semibold text-dark-navy">Name:</span>{' '}
                {selectedEnquiry.name}
              </p>
              <p>
                <span className="font-semibold text-dark-navy">Email:</span>{' '}
                {selectedEnquiry.email}
              </p>
              <p>
                <span className="font-semibold text-dark-navy">Phone:</span>{' '}
                {selectedEnquiry.phone}
              </p>
              <p className="capitalize">
                <span className="font-semibold text-dark-navy">Type:</span>{' '}
                {selectedEnquiry.userType}
              </p>
              {selectedEnquiry.bio && (
                <p>
                  <span className="font-semibold text-dark-navy">Bio:</span>{' '}
                  {selectedEnquiry.bio}
                </p>
              )}
              {selectedEnquiry.rejectionReason && (
                <p className="text-red-600">
                  <span className="font-semibold">Rejection Reason:</span>{' '}
                  {selectedEnquiry.rejectionReason}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {approveTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold text-dark-navy">
              Approve Author: {approveTarget.name}
            </h3>
            <p className="mt-1 text-xs text-text-secondary">
              Set an initial password (min 8 characters) for this author account.
            </p>
            <form onSubmit={handleApproveSubmit} className="mt-4 space-y-4">
              <div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setApproveError('');
                  }}
                  placeholder="Enter password (8-64 chars)"
                  className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                />
                {approveError && (
                  <p className="mt-1 text-xs text-red-600">{approveError}</p>
                )}
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setApproveTarget(null)}
                  className="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm font-semibold text-text-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="cursor-pointer rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {actionLoading ? 'Approving...' : 'Approve'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {rejectTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold text-dark-navy">
              Reject Author: {rejectTarget.name}
            </h3>
            <form onSubmit={handleRejectSubmit} className="mt-4 space-y-4">
              <div>
                <textarea
                  rows={3}
                  value={rejectionReason}
                  onChange={(e) => {
                    setRejectionReason(e.target.value);
                    setRejectError('');
                  }}
                  placeholder="Enter rejection reason (min 5 characters)"
                  className="w-full rounded-lg border border-border px-3.5 py-2 text-sm text-dark-navy focus:border-primary focus:outline-none"
                />
                {rejectError && (
                  <p className="mt-1 text-xs text-red-600">{rejectError}</p>
                )}
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setRejectTarget(null)}
                  className="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm font-semibold text-text-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {actionLoading ? 'Rejecting...' : 'Reject'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
