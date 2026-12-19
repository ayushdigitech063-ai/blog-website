import { FaAward, FaBookOpen, FaBullseye, FaChartLine, FaUsers } from 'react-icons/fa';
import HeroBanner from '../components/home/HeroBanner';
import HeroStats from '../components/home/HeroStats';
import NewsletterSection from '../components/home/NewsletterSection';
import Button from '../components/ui/Button';
import Container from '../components/ui/Container';

const VALUES = [
  {
    title: 'Editorial Excellence',
    description:
      'Every article goes through a structured review to ensure accuracy, clarity, and practical value for readers.',
    icon: FaBookOpen,
  },
  {
    title: 'SEO & Organic Growth',
    description:
      'We empower writers and brands with data-backed SEO workflows, clean metadata, and high-authority reach.',
    icon: FaChartLine,
  },
  {
    title: 'Verified Author Community',
    description:
      'Connect with 10,000+ industry practitioners, marketers, and engineers sharing real-world experience.',
    icon: FaUsers,
  },
];

export default function AboutUs() {
  return (
    <>
      <HeroBanner />
      <HeroStats />

      <section className="bg-white py-14">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-light-blue px-4 py-1 text-[length:var(--text-small)] font-semibold text-primary">
              About BlogSphere
            </span>
            <h2 className="mt-3 text-[length:var(--text-page-mobile)] font-bold text-navy md:text-[length:var(--text-page)]">
              Built for Writers, Marketers &amp; Curious Readers
            </h2>
            <p className="mt-3 text-[length:var(--text-body)] text-muted">
              BlogSphere is a modern publishing platform where industry experts publish research-backed guides, grow their organic authority, and reach global audiences.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-light-blue text-primary">
                <FaBullseye className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[length:var(--text-section)] font-bold text-navy">
                Our Mission
              </h3>
              <p className="mt-2 text-[length:var(--text-body)] text-muted">
                To make high-quality, actionable knowledge accessible while giving contributors a transparent platform to build lasting SEO authority.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-light-blue text-primary">
                <FaAward className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[length:var(--text-section)] font-bold text-navy">
                Our Vision
              </h3>
              <p className="mt-2 text-[length:var(--text-body)] text-muted">
                To become the most trusted editorial network connecting vetted practitioners with readers across technology, marketing, business, and lifestyle.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-background py-14">
        <Container>
          <div className="mb-10 text-center">
            <h2 className="text-[length:var(--text-page-mobile)] font-bold text-navy md:text-[length:var(--text-page)]">
              Why Choose BlogSphere
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-[length:var(--text-body)] text-muted">
              Everything you need to publish, optimize, and scale your content presence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-white p-6 shadow-sm"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-light-blue text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[length:var(--text-card)] font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[length:var(--text-small)] text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Button to="/submit-blog" variant="primary" className="rounded-full px-7 py-3">
              Submit Blogs as a Guest
            </Button>
          </div>
        </Container>
      </section>

      <NewsletterSection />
    </>
  );
}
