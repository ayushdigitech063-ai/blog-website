export default function RoleDashboard({ roleTitle, description }) {
  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
      <h2 className="text-[length:var(--text-section)] font-bold text-navy">
        {roleTitle} Overview
      </h2>
      <p className="mt-1 text-[length:var(--text-small)] text-muted">
        {description}
      </p>
    </div>
  );
}
