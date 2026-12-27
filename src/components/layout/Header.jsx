'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import MarketTicker from './MarketTicker';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/courses', label: 'Courses' },
  { href: '/forex', label: 'Forex' },
  { href: '/crypto', label: 'Crypto' },
  { href: '/market-insights', label: 'Market Insights' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-dark-navy/90 backdrop-blur-md border-b border-dark-outline-variant/60">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg py-gutter-sm sm:py-gutter-md">
          <Link
            href="/"
            className="flex items-center gap-gutter-sm min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded"
          >
            <Image
              src="/images/logo/edufinix-logo-transparent.png"
              alt="EduFinix Academy — Learn | Trade | Grow"
              width={216}
              height={100}
              priority
              className="h-10 sm:h-12 w-auto max-w-full object-contain object-center hover:drop-shadow-[0_0_10px_rgba(38,155,208,0.45)] transition-[filter] duration-200"
            />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-gutter-lg">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-label-lg text-dark-on-surface-variant hover:text-cyan transition-colors duration-state-change"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <Link
              href="/#admissions"
              className="hidden sm:inline-flex items-center justify-center px-gutter-md py-2 rounded bg-cyan text-dark-on-primary font-body text-label-lg hover:bg-teal transition-colors duration-state-change"
            >
              Enroll Now
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center p-2 rounded border border-dark-outline-variant text-white hover:border-cyan hover:text-cyan transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="xl:hidden pb-gutter-md pt-gutter-sm border-t border-dark-outline-variant/60 flex flex-col gap-gutter-sm"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-body text-body-md text-dark-on-surface-variant hover:text-cyan py-1.5"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#admissions"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-cyan text-dark-on-primary font-body text-label-lg"
            >
              Enroll Now
            </Link>
          </nav>
        )}
      </div>

      <MarketTicker />
    </header>
  );
}
