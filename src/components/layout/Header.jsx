import { useState } from 'react';
import {
  FaBars,
  FaBookOpen,
  FaChevronDown,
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
  const [openDropdown, setOpenDropdown] = useState(null);
  const { brand, navigation } = siteData;

  const allDropdowns = [...navigation.dropdowns, navigation.offersDropdown];

  const toggleDropdown = (label) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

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
          {navigation.dropdowns.map((dropdown) => (
            <div key={dropdown.label} className="group relative">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 py-2 text-[length:var(--text-small)] font-semibold text-navy transition-colors hover:text-primary"
              >
                <span>{dropdown.label}</span>
                <FaChevronDown className="h-3 w-3 text-muted" aria-hidden="true" />
              </button>
              <div className="invisible absolute left-0 top-full w-48 rounded-lg border border-border bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                {dropdown.items.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="block px-4 py-2 text-[length:var(--text-small)] text-navy transition-colors hover:bg-background hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <Link
            to={navigation.middleLink.to}
            className="text-[length:var(--text-small)] font-semibold text-navy transition-colors hover:text-primary"
          >
            {navigation.middleLink.label}
          </Link>

          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 py-2 text-[length:var(--text-small)] font-semibold text-navy transition-colors hover:text-primary"
            >
              <span>{navigation.offersDropdown.label}</span>
              <FaChevronDown className="h-3 w-3 text-muted" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-full w-48 rounded-lg border border-border bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
              {navigation.offersDropdown.items.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="block px-4 py-2 text-[length:var(--text-small)] text-navy transition-colors hover:bg-background hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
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
            {allDropdowns.map((dropdown) => {
              const isOpen = openDropdown === dropdown.label;
              return (
                <div key={dropdown.label} className="border-b border-border pb-2">
                  <button
                    type="button"
                    onClick={() => toggleDropdown(dropdown.label)}
                    className="flex w-full items-center justify-between py-2 text-[length:var(--text-body)] font-medium text-navy"
                  >
                    <span>{dropdown.label}</span>
                    <FaChevronDown
                      className={`h-3.5 w-3.5 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="space-y-1 pl-4 pb-2">
                      {dropdown.items.map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 text-[length:var(--text-small)] text-muted hover:text-primary"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              to={navigation.middleLink.to}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-[length:var(--text-body)] font-medium text-navy hover:text-primary"
            >
              {navigation.middleLink.label}
            </Link>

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
