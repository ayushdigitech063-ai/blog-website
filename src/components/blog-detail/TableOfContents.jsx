import { FaListUl } from 'react-icons/fa';

export default function TableOfContents({ headings = [] }) {
  if (!headings.length) return null;

  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
      <h2 className="mb-4 flex items-center gap-2 text-[length:var(--text-card)] font-bold text-navy">
        <FaListUl className="h-4 w-4 text-primary" aria-hidden="true" />
        <span>In This Article</span>
      </h2>
      <nav className="flex flex-col gap-2.5" aria-label="Table of contents">
        {headings.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`text-[length:var(--text-small)] transition-colors hover:text-primary ${
              item.level === 'h3' ? 'pl-4 text-muted' : 'font-medium text-navy'
            }`}
          >
            {item.text}
          </a>
        ))}
      </nav>
    </div>
  );
}
