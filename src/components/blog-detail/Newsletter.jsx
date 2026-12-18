import { useState } from 'react';
import toast from 'react-hot-toast';
import Button from '../ui/Button';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success('Subscribed! Look out for our next weekly digest.');
    setEmail('');
  };

  return (
    <div className="rounded-xl border border-border bg-light-blue p-6">
      <h3 className="text-[length:var(--text-card)] font-bold text-navy">
        Get Weekly Updates
      </h3>
      <p className="mt-1.5 text-[length:var(--text-small)] text-navy/80">
        Join readers receiving curated guides and industry insights every week.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2.5">
        <label htmlFor="detail-sidebar-email" className="sr-only">
          Email address
        </label>
        <input
          id="detail-sidebar-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
        />
        <Button type="submit" variant="primary" className="w-full rounded-lg py-2.5">
          Subscribe Free
        </Button>
      </form>
    </div>
  );
}
