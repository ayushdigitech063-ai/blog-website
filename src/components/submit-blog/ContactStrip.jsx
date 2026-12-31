import { FaArrowRight, FaPaperPlane } from 'react-icons/fa';
import { submitBlogData } from '../../data/submitBlog';
import Button from '../ui/Button';

export default function ContactStrip() {
  const { growCard } = submitBlogData;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-primary/20 bg-primary/5 p-4 text-center shadow-sm sm:p-6">
      <FaPaperPlane
        className="pointer-events-none absolute right-4 top-4 h-6 w-6 text-primary/15 sm:h-7 sm:w-7"
        aria-hidden="true"
      />
      <h2 className="text-[length:var(--text-card)] font-bold text-navy">
        {growCard.title}
      </h2>
      <p className="mt-2 text-[length:var(--text-small)] text-muted">
        {growCard.description}
      </p>
      <div className="mt-5">
        <Button
          href="#guest-name"
          variant="outline-primary"
          className="w-full justify-center rounded-full bg-white sm:w-auto"
        >
          <span>{growCard.ctaLabel}</span>
          <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
