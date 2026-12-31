import { useEffect, useState } from 'react';
import {
  FaBars,
  FaBookOpen,
  FaPaperPlane,
  FaPhoneAlt,
  FaTimes,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { siteData } from '../../data/site';
import { refreshAuthorSession } from '../../services/authorAuthService';
import { getPublicSiteInfo } from '../../services/siteInfoService';
import Button from '../ui/Button';
import Container from '../ui/Container';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [phone, setPhone] = useState('+91-8769668455');
  const [isAuthorLoggedIn, setIsAuthorLoggedIn] = useState(false);
  const { navigation } = siteData;

  useEffect(() => {
    let active = true;
    getPublicSiteInfo()
      .then((info) => {
        if (active && info?.phoneNumbers?.[0]) {
          setPhone(info.phoneNumbers[0]);
        }
      })
      .catch(() => {});

    if (localStorage.getItem('authorAccessToken')) {
      refreshAuthorSession()
        .then(() => {
          if (active) setIsAuthorLoggedIn(true);
        })
        .catch(() => {
          if (active) setIsAuthorLoggedIn(false);
        });
    }

    return () => {
      active = false;
    };
  }, []);

  const callHref = `tel:${phone.replace(/[^\d+]/g, '') || '+918769668455'}`;

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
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
                className={`text-[length:var(--text-small)] transition-all duration-300 ${
                  isOffers
                    ? 'group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-primary via-blue-600 to-indigo-600 px-3.5 py-1.5 font-bold text-white shadow-md shadow-primary/30 ring-1 ring-primary/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/40'
                    : 'font-semibold text-navy hover:text-primary'
                }`}
              >
                {isOffers && (
                  <>
                    <span
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                      aria-hidden="true"
                    />
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-80" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                    </span>
                  </>
                )}
                <span className="relative">{link.label}</span>
                {isOffers && (
                  <span className="relative rounded-full bg-white px-1.5 py-0.5 text-[9px] font-extrabold uppercase leading-none tracking-wider text-primary animate-pulse">
                    Hot
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            href={callHref}
            variant="outline-primary"
            className="rounded-full border-navy/25 text-navy hover:border-primary hover:bg-primary/5"
          >
            <FaPhoneAlt className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{navigation.bookCall.label}</span>
          </Button>
          <Button
            to={isAuthorLoggedIn ? '/author/dashboard' : navigation.cta.to}
            variant="primary"
            className="rounded-full"
          >
            <FaPaperPlane className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isAuthorLoggedIn ? 'Dashboard' : navigation.cta.label}</span>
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
    </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-navy/50"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 right-0 z-50 flex w-64 max-w-[80vw] flex-col bg-white shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-border px-5">
              <span className="text-base font-bold text-navy">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-border p-2 text-navy"
                aria-label="Close menu"
              >
                <FaTimes className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto p-5">
              {navigation.links.map((link) => {
                const isOffers = link.to === '/offers';
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2.5 text-[length:var(--text-body)] transition-all duration-300 ${
                      isOffers
                        ? 'group relative inline-flex w-fit items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-primary via-blue-600 to-indigo-600 px-4 py-1.5 font-bold text-white shadow-md shadow-primary/30 ring-1 ring-primary/40'
                        : 'block font-medium text-navy hover:text-primary'
                    }`}
                  >
                    {isOffers && (
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-80" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                      </span>
                    )}
                    <span className="relative">{link.label}</span>
                    {isOffers && (
                      <span className="relative rounded-full bg-white px-1.5 py-0.5 text-[9px] font-extrabold uppercase leading-none tracking-wider text-primary animate-pulse">
                        Hot
                      </span>
                    )}
                  </Link>
                );
              })}

              <div className="flex flex-col gap-2.5 pt-4">
                <Button
                  href={callHref}
                  variant="outline-primary"
                  className="w-full rounded-full"
                  onClick={() => setMobileOpen(false)}
                >
                  <FaPhoneAlt className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{navigation.bookCall.label}</span>
                </Button>
                <Button
                  to={isAuthorLoggedIn ? '/author/dashboard' : navigation.cta.to}
                  variant="primary"
                  className="w-full rounded-full"
                  onClick={() => setMobileOpen(false)}
                >
                  <FaPaperPlane className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAuthorLoggedIn ? 'Dashboard' : navigation.cta.label}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
