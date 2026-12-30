import { FaCheckCircle, FaEdit, FaSearch, FaUserShield } from 'react-icons/fa';
import Container from '../ui/Container';

const BENEFITS = [
  {
    icon: FaEdit,
    title: 'Easy Blog Submission',
    description:
      'Submit your blog content through a simple and user-friendly form.',
  },
  {
    icon: FaSearch,
    title: 'SEO-Friendly Publishing',
    description:
      'Optimize your blog content using built-in SEO tools.',
  },
  {
    icon: FaUserShield,
    title: 'Dedicated Author Dashboard',
    description:
      'Manage your blogs and track submission status from your dashboard.',
  },
  {
    icon: FaCheckCircle,
    title: 'Admin-Reviewed Content',
    description:
      'Maintain content quality through a structured review process.',
  },
];

export default function OfferBenefits() {
  return (
    <section className="bg-light-blue/50 py-16">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-dark-navy sm:text-3xl">
            Why Choose Our Blog Platform?
          </h2>
          <p className="mt-3 text-sm text-text-secondary sm:text-base">
            Everything you need to publish and manage your blog content in one
            place.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-white p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-light-blue text-primary">
                  <Icon className="text-lg" />
                </div>
                <h3 className="mt-4 text-base font-bold text-dark-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
