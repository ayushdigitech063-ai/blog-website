import { useEffect, useRef, useState } from 'react';
import HeroBanner from '../components/home/HeroBanner';
import OfferBenefits from '../components/offers/OfferBenefits';
import OfferCard from '../components/offers/OfferCard';
import OfferCTA from '../components/offers/OfferCTA';
import Container from '../components/ui/Container';
import Loader from '../components/ui/Loader';
import { getPublicPackages } from '../services/packageService';
import { applyPageSeoMeta } from '../utils/seoMeta';

export default function OffersPage() {
  const pricingRef = useRef(null);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadOffers() {
      try {
        setLoading(true);
        setError('');
        const data = await getPublicPackages();
        if (!active) return;

        if (data?.seoMeta) {
          applyPageSeoMeta({ seoMeta: data.seoMeta }, 'offers');
        }

        const list = Array.isArray(data)
          ? data
          : data?.packages || data?.items || [];
        const activeSorted = list
          .filter((pkg) => pkg.isActive !== false)
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
        setOffers(activeSorted);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load offers');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadOffers();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bg-background">
      <HeroBanner />

      <section ref={pricingRef} className="py-16">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-dark-navy sm:text-3xl">
              Choose Your Blog Package
            </h2>
            <p className="mt-3 text-sm text-text-secondary sm:text-base">
              Explore our flexible guest posting and author membership plans.
            </p>
          </div>

          {loading ? (
            <div className="mt-12 flex justify-center py-8">
              <Loader text="Loading packages..." />
            </div>
          ) : error ? (
            <div className="mt-12 rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-600">
              {error}
            </div>
          ) : offers.length === 0 ? (
            <div className="mt-12 rounded-xl border border-border bg-white p-10 text-center text-sm text-text-secondary">
              No packages available right now.
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {offers.map((offer) => (
                <OfferCard key={offer._id || offer.id} offer={offer} />
              ))}
            </div>
          )}
        </Container>
      </section>

      <OfferBenefits />
      <OfferCTA />
    </div>
  );
}
