import { FaArrowRight } from 'react-icons/fa';
import bannerImg from '../../assets/banner.jpeg';
import { homeData } from '../../data/home';
import Button from '../ui/Button';
import Container from '../ui/Container';

export default function AboutDomain() {
  const { aboutDomain } = homeData;

  return (
    <section id="about" className="bg-white py-14">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-border bg-background p-6 md:p-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
              <img
                src={bannerImg}
                alt="Curated editorial publications and digital reading workspace"
                className="h-72 w-full object-cover md:h-96"
              />
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-6">
            <span className="rounded-full bg-light-blue px-3.5 py-1 text-[length:var(--text-small)] font-semibold uppercase tracking-wider text-primary">
              {aboutDomain.eyebrow}
            </span>

            <h2 className="text-[length:var(--text-page-mobile)] font-bold leading-tight text-navy md:text-[length:var(--text-page)]">
              {aboutDomain.heading}
            </h2>

            <p className="max-w-prose text-[length:var(--text-body)] text-muted">
              {aboutDomain.description}
            </p>

            <div className="w-full pt-2 sm:w-auto">
              <Button href="#category-blogs" variant="primary" className="w-full justify-center rounded-lg px-6 py-3 sm:w-auto">
                <span>{aboutDomain.ctaLabel}</span>
                <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
