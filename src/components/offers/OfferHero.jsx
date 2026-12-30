import { FaArrowRight, FaPenNib } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import bannerImg from '../../assets/banner.jpeg';
import Container from '../ui/Container';

export default function OfferHero({ onExploreClick }) {
  return (
    <section className="relative overflow-hidden bg-light-blue py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-primary shadow-sm">
              <FaPenNib className="text-[11px]" />
              Explore Our Offers
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-dark-navy sm:text-4xl lg:text-5xl">
              Blog Packages Designed for{' '}
              <span className="text-primary">Your Growth</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
              Choose the right package to publish guest posts, build your author
              presence, and grow with our blogging community.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary/90"
              >
                Explore Packages
                <FaArrowRight className="text-xs" />
              </button>

              <Link
                to="/submit-blog"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-dark-navy shadow-sm transition-colors hover:border-primary hover:text-primary"
              >
                Submit Your Blog
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-lg">
              <img
                src={bannerImg}
                alt="Blog publishing packages"
                className="h-64 w-full rounded-xl object-cover sm:h-80"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
