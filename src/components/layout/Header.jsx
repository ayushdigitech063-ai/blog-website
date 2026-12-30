import { useState } from 'react';
import {
  FaBars,
  FaBookOpen,
  FaPaperPlane,
  FaPhoneAlt,
  FaTimes,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { siteData } from '../../data/site';
import Button from '../ui/Button';
import Container from '../ui/Container';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { navigation } = siteData;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[length:var(--text-section)] font-bold tracking-tight text-navy"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
            <FaBookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            Blogs
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navigation.links.map((link) => {
            const isOffers = link.to === '/offers';
            return (
              <Link
                key={link.label}
                to={link.to}
                className={`text-[length:var(--text-small)] transition-all hover:text-primary ${
                  isOffers
                    ? 'inline-flex items-center gap-1.5 rounded-full bg-light-blue px-3 py-1 font-bold text-primary ring-1 ring-primary/25 hover:bg-primary/10'
                    : 'font-semibold text-navy'
                }`}
              >
                {isOffers && (
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            to={navigation.bookCall.to}
            variant="outline-primary"
            className="rounded-full border-navy/25 text-navy hover:border-primary hover:bg-primary/5"
          >
            <FaPhoneAlt className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{navigation.bookCall.label}</span>
          </Button>
          <Button to={navigation.cta.to} variant="primary" className="rounded-full">
            <FaPaperPlane className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{navigation.cta.label}</span>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-border p-2.5 text-navy lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
        </button>
      </Container>

      {mobileOpen && (
        <div className="border-t border-border bg-white lg:hidden">
          <Container className="space-y-3 py-4">
            {navigation.links.map((link) => {
              const isOffers = link.to === '/offers';
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2 text-[length:var(--text-body)] hover:text-primary ${
                    isOffers
                      ? 'inline-flex w-fit items-center gap-2 rounded-full bg-light-blue px-3.5 py-1.5 font-bold text-primary ring-1 ring-primary/25'
                      : 'block font-medium text-navy'
                  }`}
                >
                  {isOffers && (
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                    </span>
                  )}
                  {link.label}
                </Link>
              );
            })}

            <div className="flex flex-col gap-2.5 pt-2">
              <Button
                to={navigation.bookCall.to}
                variant="outline-primary"
                className="w-full rounded-full"
                onClick={() => setMobileOpen(false)}
              >
                <FaPhoneAlt className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{navigation.bookCall.label}</span>
              </Button>
              <Button
                to={navigation.cta.to}
                variant="primary"
                className="w-full rounded-full"
                onClick={() => setMobileOpen(false)}
              >
                <FaPaperPlane className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{navigation.cta.label}</span>
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
