import { FaChartLine, FaSearch, FaStar, FaTrophy, FaUsers } from 'react-icons/fa';
import { submitBlogData } from '../../data/submitBlog';

const BENEFIT_ICONS = {
  trophy: FaTrophy,
  chart: FaChartLine,
  seo: FaSearch,
  users: FaUsers,
};

export default function WhyWrite() {
  return (
    <section className="h-full rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-2.5">
        <FaStar className="h-5 w-5 text-primary" aria-hidden="true" />
        <h2 className="text-[length:var(--text-card)] font-bold text-navy">
          Why Write for Us?
        </h2>
      </div>

      <div className="grid auto-rows-fr grid-cols-2 gap-3">
        {submitBlogData.whyWrite.map((benefit) => {
          const Icon = BENEFIT_ICONS[benefit.icon] || FaTrophy;
          return (
            <div
              key={benefit.title}
              className="flex h-full flex-col items-center rounded-xl border border-border bg-background p-3 text-center sm:p-4"
            >
              <span className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[length:var(--text-small)] font-semibold leading-snug text-navy">
                {benefit.title}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
