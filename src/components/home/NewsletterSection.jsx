import { useState } from 'react';
import toast from 'react-hot-toast';
import { homeData } from '../../data/home';
import Button from '../ui/Button';
import Container from '../ui/Container';

export default function NewsletterSection() {
  const { newsletter } = homeData;
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success('Subscribed! Look out for our next weekly digest.');
    setEmail('');
  };

  return (
    <section id="newsletter" className="border-t border-border bg-background py-16">
      <Container>
        <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-light-blue p-8 text-center md:p-12">
          <h2 className="text-[length:var(--text-page-mobile)] font-bold text-navy md:text-[length:var(--text-page)]">
            {newsletter.heading}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[length:var(--text-body)] text-muted">
            {newsletter.description}
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-lg flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <label htmlFor="home-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="home-newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={newsletter.placeholder}
              className="flex-1 rounded-lg border border-border bg-white px-4 py-3 text-[length:var(--text-small)] text-navy placeholder:text-muted focus:border-primary focus:outline-none"
            />
            <Button type="submit" variant="primary" className="rounded-lg px-7 py-3">
              {newsletter.buttonLabel}
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}
