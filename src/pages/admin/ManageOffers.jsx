import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaEdit, FaPlus, FaTag, FaTrash } from 'react-icons/fa';
import CreateOfferModal from '../../components/offers/CreateOfferModal';
import EditOfferModal from '../../components/offers/EditOfferModal';
import Loader from '../../components/ui/Loader';
import {
  createPackage,
  deletePackage,
  listAdminPackages,
  togglePackageStatus,
  updatePackage,
} from '../../services/packageService';
import { togglePackageStatusSchema } from '../../validations/packageSchema';
import { updateOfferById } from '../../utils/offerStorage';

export default function ManageOffers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingOffer, setEditingOffer] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);

  const loadPackages = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await listAdminPackages();
      const list = Array.isArray(data) ? data : data.packages || data.items || [];
      setOffers(list);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load packages';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPackages();
  }, [loadPackages]);

  const handleSave = async (updatedOffer) => {
    try {
      const id = updatedOffer._id || updatedOffer.id;
      await updatePackage(id, {
        name: updatedOffer.name,
        slug: updatedOffer.slug,
        description: updatedOffer.description,
        planType: updatedOffer.planType,
        billingCycle: updatedOffer.billingCycle,
        postLimit: updatedOffer.postLimit,
        price: updatedOffer.price,
        yearlyPrice: updatedOffer.yearlyPrice,
        badgeText: updatedOffer.badgeText,
        features: updatedOffer.features || [],
        isPopular: updatedOffer.isPopular,
        isActive: updatedOffer.isActive,
        displayOrder: updatedOffer.displayOrder,
      });
      setEditingOffer(null);
      toast.success(`${updatedOffer.name} updated successfully`);
      await loadPackages();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update offer');
    }
  };

  const handleCreate = async (newOffer) => {
    try {
      await createPackage(newOffer);
      setCreateOpen(false);
      toast.success(`${newOffer.name} created successfully`);
      await loadPackages();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create offer');
    }
  };

  const handleDelete = async (offer) => {
    if (!window.confirm(`Delete "${offer.name}"?`)) return;
    try {
      const id = offer._id || offer.id;
      await deletePackage(id);
      toast.success(`${offer.name} deleted successfully`);
      await loadPackages();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete offer');
    }
  };

  const handleToggleStatus = async (offer) => {
    const currentActive = offer.isActive ?? offer.active !== false;
    const parsed = togglePackageStatusSchema.safeParse({
      isActive: !currentActive,
    });
    if (!parsed.success) {
      toast.error('Invalid status value');
      return;
    }

    try {
      const id = offer._id || offer.id;
      await togglePackageStatus(id, parsed.data.isActive);
      toast.success(
        `${offer.name} ${parsed.data.isActive ? 'activated' : 'deactivated'}`
      );
      await loadPackages();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-dark-navy">
            <FaTag className="text-primary" />
            Manage Offers
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage package prices, descriptions, and offer visibility on the
            website.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary/90"
        >
          <FaPlus className="text-xs" />
          Create Offer
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader text="Loading packages..." />
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      ) : (
      <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-background text-xs font-semibold uppercase tracking-wider text-text-secondary">
              <tr>
                <th className="px-6 py-3.5">Package Name</th>
                <th className="px-6 py-3.5">Price</th>
                <th className="px-6 py-3.5">Billing Type</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {offers.map((offer) => {
                const isSubscription =
                  offer.planType === 'subscription' ||
                  offer.billingType === 'monthly-yearly';
                const priceDisplay = isSubscription
                  ? `₹${Number(offer.monthlyPrice ?? offer.price ?? 0).toLocaleString('en-IN')} / ₹${Number(
                      offer.yearlyPrice ?? offer.price ?? 0
                    ).toLocaleString('en-IN')}`
                  : `₹${Number(offer.price || 0).toLocaleString('en-IN')}`;
                const isPopular = offer.isPopular ?? offer.popular;
                const isActive = offer.isActive ?? offer.active !== false;

                return (
                  <tr key={offer._id || offer.id} className="hover:bg-background/60">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-dark-navy">
                          {offer.name}
                        </span>
                        {isPopular && (
                          <span className="rounded-full bg-light-blue px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 line-clamp-1 max-w-md text-xs text-text-secondary">
                        {offer.description}
                      </p>
                    </td>
                    <td className="px-6 py-4 font-semibold text-dark-navy">
                      {priceDisplay}
                    </td>
                    <td className="px-6 py-4 text-text-secondary">
                      {isSubscription ? 'Monthly / Yearly' : 'One-time'}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(offer)}
                        className={`inline-flex cursor-pointer rounded-full px-2.5 py-0.5 text-xs font-semibold transition-opacity hover:opacity-80 ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                        title="Click to toggle status"
                      >
                        {isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingOffer(offer)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-semibold text-dark-navy transition-colors hover:border-primary hover:text-primary"
                        >
                          <FaEdit />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(offer)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
                        >
                          <FaTrash />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {editingOffer && (
        <EditOfferModal
          offer={editingOffer}
          onClose={() => setEditingOffer(null)}
          onSave={handleSave}
        />
      )}

      {createOpen && (
        <CreateOfferModal
          onClose={() => setCreateOpen(false)}
          onCreate={handleCreate}
        />
      )}
    </div>
  );
}
