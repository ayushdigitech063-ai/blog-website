import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaCheck, FaTimes } from 'react-icons/fa';
import {
  approveGuestBlogEnquiry,
  getGuestBlogEnquiryById,
  rejectGuestBlogEnquiry,
} from '../../services/guestBlogService';
import Button from '../ui/Button';
import Loader from '../ui/Loader';

export default function BlogEnquiryModal({ isOpen, onClose, enquiryId, onUpdated }) {
  const [enquiry, setEnquiry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [featuredImage, setFeaturedImage] = useState(null);

  useEffect(() => {
    if (!isOpen || !enquiryId) return;

    let active = true;
    async function loadDetails() {
      try {
        setLoading(true);
        const data = await getGuestBlogEnquiryById(enquiryId);
        if (active) {
          setEnquiry(data);
          setRejectionReason('');
          setFeaturedImage(null);
        }
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to load enquiry');
        onClose();
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDetails();
    return () => {
      active = false;
    };
  }, [isOpen, enquiryId, onClose]);

  if (!isOpen) return null;

  const handleApprove = async () => {
    setActionLoading(true);
    try {
      const formData = new FormData();
      if (featuredImage) {
        formData.append('featuredImage', featuredImage);
      }
      await approveGuestBlogEnquiry(enquiryId, formData);
      toast.success('Blog enquiry approved and published');
      onUpdated?.();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to approve enquiry');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    setActionLoading(true);
    try {
      await rejectGuestBlogEnquiry(enquiryId, {
        ...(rejectionReason.trim() ? { rejectionReason: rejectionReason.trim() } : {}),
      });
      toast.success('Blog enquiry rejected');
      onUpdated?.();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to reject enquiry');
    } finally {
      setActionLoading(false);
    }
  };

  const imageUrl =
    enquiry?.featuredImage?.url || enquiry?.featuredImageUrl || '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-enquiry-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
          <h3
            id="blog-enquiry-title"
            className="text-[length:var(--text-card)] font-bold text-navy"
          >
            Blog Enquiry Details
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
          <div className="flex justify-center py-12">
            <Loader text="Loading enquiry details..." />
          </div>
        ) : enquiry ? (
          <div className="space-y-4 text-[length:var(--text-small)]">
            <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-background p-4 sm:grid-cols-2">
              <div>
                <span className="text-muted">Author:</span>{' '}
                <span className="font-semibold text-navy">{enquiry.name}</span>
              </div>
              <div>
                <span className="text-muted">Email:</span>{' '}
                <span className="font-medium text-navy">{enquiry.email}</span>
              </div>
              <div>
                <span className="text-muted">Phone:</span>{' '}
                <span className="font-medium text-navy">{enquiry.phone || '—'}</span>
              </div>
              <div>
                <span className="text-muted">Status:</span>{' '}
                <span className="font-semibold capitalize text-primary">
                  {enquiry.status || 'pending'}
                </span>
              </div>
            </div>

            {imageUrl && (
              <img
                src={imageUrl}
                alt={enquiry.title || enquiry.seoTitle || 'Featured'}
                className="h-52 w-full rounded-xl border border-border object-cover"
              />
            )}

            <div>
              <p className="font-semibold text-navy">Title / SEO Title</p>
              <p className="mt-0.5 text-navy">
                {enquiry.title || enquiry.seoTitle || '—'}
              </p>
            </div>

            <div>
              <p className="font-semibold text-navy">Short Description</p>
              <p className="mt-0.5 text-muted">{enquiry.shortDescription || '—'}</p>
            </div>

            <div>
              <p className="mb-1 font-semibold text-navy">Blog Content</p>
              <div
                className="max-h-48 overflow-y-auto rounded-xl border border-border bg-background p-4 text-navy"
                dangerouslySetInnerHTML={{ __html: enquiry.content || '' }}
              />
            </div>

            {enquiry.status === 'pending' && (
              <div className="space-y-3 border-t border-border pt-4">
                <div>
                  <label className="mb-1 block font-semibold text-navy">
                    Replace Featured Image (Optional on Approve)
                  </label>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => setFeaturedImage(e.target.files?.[0] || null)}
                    className="w-full rounded-lg border border-border bg-white px-3 py-1.5 text-[length:var(--text-small)] text-navy"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-navy">
                    Rejection Reason (Optional)
                  </label>
                  <input
                    type="text"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Reason if rejecting..."
                    className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <Button
                    type="button"
                    disabled={actionLoading}
                    onClick={handleReject}
                    variant="outline-primary"
                    className="border-red-300 text-red-600 hover:bg-red-50 disabled:opacity-60"
                  >
                    {actionLoading ? <Loader size="sm" /> : <FaTimes className="h-3.5 w-3.5" />}
                    <span>Reject</span>
                  </Button>
                  <Button
                    type="button"
                    disabled={actionLoading}
                    onClick={handleApprove}
                    variant="primary"
                    className="rounded-full px-6 disabled:opacity-60"
                  >
                    {actionLoading ? <Loader size="sm" /> : <FaCheck className="h-3.5 w-3.5" />}
                    <span>Approve</span>
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
