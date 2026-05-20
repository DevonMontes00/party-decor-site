'use client';

import { useState } from 'react';
import Link from 'next/link';

// =============================================================
// Header — Client Component
//
// This is 'use client' because of the mobile menu toggle state.
// A common pattern is to keep the layout wrapper as a server
// component and only make the interactive parts client components.
// Here the whole header needs the toggle, so it's simpler as one
// client component.
// =============================================================

const NAV_LINKS = [
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/packages',  label: 'Packages' },
  { href: '/book',      label: 'Book Now' },
  { href: '/about',     label: 'About' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo / Brand */}
        <Link href="/" className="font-display text-xl font-bold text-gray-900">
          {/* TODO: Replace with your mom's business name or logo */}
          YourBrand
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={
                  link.label === 'Book Now'
                    ? 'px-5 py-2 bg-brand-500 text-white rounded-lg text-sm font-medium hover:bg-brand-600 transition-colors'
                    : 'text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors'
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-gray-600"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <ul className="px-6 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-gray-700 font-medium py-2"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
