import { useEffect, useState } from 'react';
import {
  FaArrowRight,
  FaCheckCircle,
  FaFileAlt,
  FaGlobe,
  FaHeadset,
  FaPlayCircle,
  FaUsers,
} from 'react-icons/fa';
import { useLocation } from 'react-router-dom';
import bannerImg from '../../assets/banner.jpeg';
import { homeData } from '../../data/home';
import { getPublicBannerByPage } from '../../services/bannerService';
import Button from '../ui/Button';
import Container from '../ui/Container';

const ROUTE_TO_BANNER_PAGE = {
  '/': 'landing',
  '/about-us': 'about_us',
  '/become-an-author': 'become_author',
  '/offers': 'offers',
  '/write-for-us': 'write_for_us',
};

const ORBIT_ICONS = {
  article: FaGlobe,
  headset: FaHeadset,
  users: FaUsers,
  bolt: FaCheckCircle,
};

function OrbitCard({ card, className = '' }) {
  const Icon = ORBIT_ICONS[card.icon] || FaGlobe;
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 shadow-md ${className}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light-blue text-primary">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <div className="text-[length:var(--text-card)] font-bold leading-tight text-navy">
          {card.value}
        </div>
        <div className="text-[length:var(--text-small)] leading-tight text-muted">
          {card.label}
        </div>
      </div>
    </div>
  );
}

export default function HeroBanner({ page }) {
  const { pathname } = useLocation();
  const pageKey = page || ROUTE_TO_BANNER_PAGE[pathname] || 'landing';
  const [banner, setBanner] = useState(null);

  useEffect(() => {
    let active = true;
    getPublicBannerByPage(pageKey)
      .then((data) => {
        if (active && data) setBanner(data);
      })
      .catch(() => {
        if (active) setBanner(null);
      });
    return () => {
      active = false;
    };
  }, [pageKey]);

  const { hero: fallbackHero, stats } = homeData;
  const hero = {
    pill: banner?.badgeText || fallbackHero.pill,
    headingLine1: banner?.title || fallbackHero.headingLine1,
    headingLine2: banner?.highlightText || fallbackHero.headingLine2,
    description: banner?.subtitle || fallbackHero.description,
    primaryCta: banner?.primaryCta?.label
      ? { label: banner.primaryCta.label, to: banner.primaryCta.link || fallbackHero.primaryCta.to }
      : fallbackHero.primaryCta,
    secondaryCta: banner?.secondaryCta?.label
      ? { label: banner.secondaryCta.label, to: banner.secondaryCta.link || fallbackHero.secondaryCta.to }
      : fallbackHero.secondaryCta,
  };
  const bgUrl = banner?.backgroundImage?.url || bannerImg;
  const apiStats = Array.isArray(banner?.stats) && banner.stats.length > 0 ? banner.stats : null;
  const topCard = apiStats?.[0] ? { ...stats.orbitCards[0], ...apiStats[0] } : stats.orbitCards[0];
  const leftCard = apiStats?.[1] ? { ...stats.orbitCards[3], ...apiStats[1] } : stats.orbitCards[3];
  const rightCard = apiStats?.[2] ? { ...stats.orbitCards[1], ...apiStats[2] } : stats.orbitCards[1];
  const bottomCard = apiStats?.[3] ? { ...stats.orbitCards[2], ...apiStats[3] } : stats.orbitCards[2];

  return (
    <section className="relative overflow-hidden pb-10 pt-6 sm:pb-12 sm:pt-8 lg:min-h-[540px] lg:pb-20 lg:pt-12">
      <div
        className="pointer-events-none absolute inset-0 origin-top-left scale-[1.06] bg-cover bg-left-top"
        style={{ backgroundImage: `url(${bgUrl})` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/85 via-white/50 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 sm:space-y-5 lg:col-span-6 lg:space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-[length:var(--text-small)] font-semibold text-primary shadow-xs">
              <FaFileAlt className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{hero.pill}</span>
            </span>

            <h1 className="text-[length:var(--text-hero-mobile)] font-bold leading-tight tracking-tight text-navy md:text-[length:var(--text-hero)]">
              <span className="block">{hero.headingLine1}</span>
              <span className="relative inline-block text-primary">
                {hero.headingLine2}
                <svg
                  className="mt-1 block h-3 w-full text-primary"
                  viewBox="0 0 280 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C75 3.5 195 2.5 277 9.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="max-w-xl text-[length:var(--text-body)] text-muted">
              {hero.description}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button
                href="#category-blogs"
                variant="primary"
                className="w-full justify-center rounded-full px-6 py-3 sm:w-auto"
              >
                <span>{hero.primaryCta.label}</span>
                <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
              <Button
                to={hero.secondaryCta.to}
                variant="outline-primary"
                className="w-full justify-center rounded-full border-navy/25 bg-white px-6 py-3 text-navy hover:border-primary hover:bg-light-blue sm:w-auto"
              >
                <FaPlayCircle className="h-4 w-4 text-navy" aria-hidden="true" />
                <span>{hero.secondaryCta.label}</span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
              {[topCard, leftCard, rightCard, bottomCard]
                .filter(Boolean)
                .map((card, idx) => (
                  <OrbitCard key={idx} card={card} />
                ))}
            </div>

            <div className="relative mx-auto hidden h-[460px] w-full max-w-[580px] items-center justify-center rounded-3xl md:flex lg:ml-auto lg:mr-0">
              <div className="absolute h-[380px] w-[380px] rounded-full border border-dashed border-white/55" />
              <div className="absolute h-[260px] w-[260px] rounded-full border border-white/35" />

              <div className="relative z-10 flex h-40 w-40 flex-col items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-light text-center text-white shadow-xl ring-4 ring-white/50">
                <span className="text-[length:var(--text-page)] font-bold leading-none">
                  100%
                </span>
                <span className="mt-1 text-[length:var(--text-card)] font-medium text-white/90">
                  Indexing
                </span>
              </div>

              {topCard && (
                <OrbitCard
                  card={topCard}
                  className="absolute top-0 left-1/2 z-20 -translate-x-1/2"
                />
              )}
              {leftCard && (
                <OrbitCard
                  card={leftCard}
                  className="absolute left-0 top-1/2 z-20 -translate-y-1/2"
                />
              )}
              {rightCard && (
                <OrbitCard
                  card={rightCard}
                  className="absolute right-0 top-1/2 z-20 -translate-y-1/2"
                />
              )}
              {bottomCard && (
                <OrbitCard
                  card={bottomCard}
                  className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2"
                />
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 md:hidden">
              {stats.orbitCards.map((card) => (
                <OrbitCard key={card.label} card={card} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
