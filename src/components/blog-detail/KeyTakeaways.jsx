import { FaLightbulb } from 'react-icons/fa';

export default function KeyTakeaways({ summary }) {
  if (!summary) return null;

  return (
    <div className="flex items-start gap-4 rounded-xl border border-border bg-light-blue p-5">
      <FaLightbulb className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
      <div>
        <h2 className="text-[length:var(--text-card)] font-bold text-navy">
          Key Takeaway
        </h2>
        <p className="mt-1 text-[length:var(--text-small)] text-navy/85">
          {summary}
        </p>
      </div>
    </div>
  );
}
