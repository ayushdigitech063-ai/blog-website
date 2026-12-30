import { useState } from 'react';
import { FaCheck, FaFileAlt, FaLayerGroup, FaUserCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ICONS = {
  file: FaFileAlt,
  layers: FaLayerGroup,
  user: FaUserCircle,
};

export default function OfferCard({ offer }) {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const Icon = ICONS[offer.icon] || FaFileAlt;

  const isSubscription =
    offer.planType === 'subscription' || offer.billingType === 'monthly-yearly';
  const hasYearlyOption =
    offer.yearlyPrice !== null &&
    offer.yearlyPrice !== undefined &&
    Number(offer.yearlyPrice) > 0;
  const showToggle = isSubscription || hasYearlyOption;

  const displayPrice = showToggle
    ? billingCycle === 'monthly'
      ? (offer.monthlyPrice ?? offer.price ?? 0)
      : (offer.yearlyPrice ?? offer.price ?? 0)
    : (offer.price ?? 0);

  const billingLabel = showToggle
    ? billingCycle === 'monthly'
      ? '/month'
      : '/year'
    : offer.billingCycle === 'monthly'
    ? '/month'
    : offer.billingCycle === 'yearly'
    ? '/year'
    : 'One-time';

  const isPopular = Boolean(offer.isPopular ?? offer.popular);
  const badge = offer.badgeText || (isPopular ? 'Popular' : '');
  const featuresList =
    Array.isArray(offer.features) && offer.features.length > 0
      ? offer.features
      : offer.postLimit
      ? [`${offer.postLimit} Blog ${offer.postLimit > 1 ? 'Submissions' : 'Submission'}`]
      : [];

  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
        isPopular
          ? 'border-2 border-primary ring-4 ring-primary/10'
          : 'border border-border'
      }`}
    >
      {badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white shadow-sm">
          {badge}
        </span>
      )}

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-blue text-primary">
        <Icon className="text-xl" />
      </div>

      <h3 className="mt-5 text-xl font-bold text-dark-navy">{offer.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        {offer.description}
      </p>

      {showToggle && (
        <div className="mt-5 inline-flex w-fit rounded-lg border border-border bg-background p-1">
          <button
            type="button"
            onClick={() => setBillingCycle('monthly')}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              billingCycle === 'monthly'
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-dark-navy'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle('yearly')}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              billingCycle === 'yearly'
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-dark-navy'
            }`}
          >
            Yearly
          </button>
        </div>
      )}

      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="text-3xl font-bold text-dark-navy">
          ₹{Number(displayPrice || 0).toLocaleString('en-IN')}
        </span>
        <span className="text-sm font-medium text-text-secondary">
          {billingLabel}
        </span>
      </div>

      <hr className="my-5 border-border" />

      <ul className="mb-6 flex-1 space-y-3">
        {featuresList.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-sm text-text-primary">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-light-blue text-primary">
              <FaCheck className="text-[10px]" />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to={offer.buttonTo || (isSubscription ? '/author/login' : '/submit-blog')}
        className="mt-auto inline-flex w-full items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
      >
        {offer.buttonText || 'Book a Call'}
      </Link>
    </div>
  );
}
