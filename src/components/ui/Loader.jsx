export default function Loader({ size = 'md', fullScreen = false, text = '' }) {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-7 w-7 border-3',
    lg: 'h-10 w-10 border-4',
  };

  const spinner = (
    <span
      className={`inline-block animate-spin rounded-full border-primary/25 border-t-primary ${sizes[size] || sizes.md}`}
      role="status"
      aria-label="Loading"
    />
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-white/80 backdrop-blur-xs">
        {spinner}
        {text && (
          <p className="text-[length:var(--text-small)] font-medium text-navy">
            {text}
          </p>
        )}
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-2">
      {spinner}
      {text && (
        <span className="text-[length:var(--text-small)] font-medium text-muted">
          {text}
        </span>
      )}
    </span>
  );
}
