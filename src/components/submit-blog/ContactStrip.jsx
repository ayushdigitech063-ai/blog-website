import { FaArrowRight, FaPaperPlane } from 'react-icons/fa';
import { submitBlogData } from '../../data/submitBlog';
import Button from '../ui/Button';

export default function ContactStrip() {
  const { growCard } = submitBlogData;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center shadow-sm">
      <FaPaperPlane
        className="pointer-events-none absolute right-4 top-4 h-7 w-7 text-primary/20"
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
          className="rounded-full bg-white"
        >
          <span>{growCard.ctaLabel}</span>
          <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
