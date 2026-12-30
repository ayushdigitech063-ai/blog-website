import { initialOffers } from '../data/offersData';

const STORAGE_KEY = 'blog_website_offers';

export function getOffers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...initialOffers].sort((a, b) => a.displayOrder - b.displayOrder);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [...initialOffers].sort((a, b) => a.displayOrder - b.displayOrder);
    }
    return [...parsed].sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  } catch {
    return [...initialOffers].sort((a, b) => a.displayOrder - b.displayOrder);
  }
}

export function getActiveOffers() {
  return getOffers().filter((offer) => offer.active !== false);
}

export function saveOffers(offers) {
  const sorted = [...offers].sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sorted));
  return sorted;
}

export function updateOfferById(updatedOffer) {
  const current = getOffers();
  const next = current.map((item) => (item.id === updatedOffer.id ? updatedOffer : item));
  return saveOffers(next);
}

export function createOffer(newOffer) {
  const current = getOffers();
  const slug =
    newOffer.slug ||
    newOffer.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

  const isSubscription = newOffer.planType === 'subscription';
  const entry = {
    id: `${slug}-${Date.now()}`,
    name: newOffer.name,
    slug,
    description: newOffer.description,
    planType: newOffer.planType,
    billingType: isSubscription ? 'monthly-yearly' : 'one-time',
    billingCycle: newOffer.billingCycle || (isSubscription ? 'monthly' : 'one_time'),
    price: newOffer.price,
    monthlyPrice: isSubscription ? newOffer.price : undefined,
    yearlyPrice: isSubscription ? (newOffer.yearlyPrice ?? newOffer.price) : undefined,
    postLimit: newOffer.postLimit,
    features: newOffer.features || [],
    badgeText: newOffer.badgeText || '',
    buttonText: 'Book a Call',
    buttonTo: isSubscription ? '/author/login' : '/submit-blog',
    icon: isSubscription ? 'user' : 'file',
    popular: Boolean(newOffer.isPopular),
    active: newOffer.isActive !== false,
    displayOrder: newOffer.displayOrder ?? current.length + 1,
  };

  return saveOffers([...current, entry]);
}
