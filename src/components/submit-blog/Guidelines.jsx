import { FaCheckCircle, FaInfoCircle } from 'react-icons/fa';
import { submitBlogData } from '../../data/submitBlog';

export default function Guidelines() {
  return (
    <section
      id="guidelines"
      className="h-full rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
          <FaInfoCircle className="h-4 w-4" aria-hidden="true" />
        </span>
        <h2 className="text-[length:var(--text-card)] font-bold text-navy">
          Submission Guidelines
        </h2>
      </div>

      <ul className="space-y-3">
        {submitBlogData.guidelines.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-[length:var(--text-small)] text-navy"
          >
            <FaCheckCircle
              className="mt-1 h-4 w-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
