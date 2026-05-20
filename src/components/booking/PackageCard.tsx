import Link from 'next/link';
import { formatPrice } from '@/lib/data';
import type { Package } from '@/types';

// =============================================================
// PackageCard — Server Component
//
// No 'use client' needed here because it's purely presentational.
// It receives data via props and renders static markup. This is
// the ideal component type for performance — zero JS shipped
// to the browser.
//
// The `showDetails` prop lets us reuse this component in two
// contexts: a compact preview on the homepage and a detailed
// version on the packages page. One component, two modes.
// =============================================================

interface PackageCardProps {
  pkg: Package;
  showDetails?: boolean;
}

export function PackageCard({ pkg, showDetails = false }: PackageCardProps) {
  return (
    <div
      className={`
        relative rounded-2xl p-8 flex flex-col
        ${pkg.popular
          ? 'bg-brand-500 text-white ring-2 ring-brand-500 ring-offset-2'
          : 'bg-white border border-gray-200'
        }
      `}
    >
      {/* "Most Popular" badge */}
      {pkg.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-700 text-white text-xs font-bold rounded-full uppercase tracking-wider">
          Most Popular
        </span>
      )}

      <h3 className="text-2xl font-display font-bold mb-2">{pkg.name}</h3>
      <p className={`text-sm mb-4 ${pkg.popular ? 'text-brand-100' : 'text-gray-500'}`}>
        {pkg.shortDescription}
      </p>

      <div className="mb-6">
        <span className="text-3xl font-bold">{formatPrice(pkg.startingPrice)}</span>
        <span className={`text-sm ml-1 ${pkg.popular ? 'text-brand-200' : 'text-gray-400'}`}>
          starting
        </span>
      </div>

      {/* Feature list */}
      {showDetails && (
        <ul className="space-y-3 mb-8 flex-1">
          {pkg.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <span className={`mt-0.5 ${pkg.popular ? 'text-brand-200' : 'text-brand-500'}`}>
                ✓
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}

      <Link
        href={`/book?package=${pkg.id}`}
        className={`
          block text-center py-3 rounded-lg font-medium transition-colors mt-auto
          ${pkg.popular
            ? 'bg-white text-brand-600 hover:bg-brand-50'
            : 'bg-brand-500 text-white hover:bg-brand-600'
          }
        `}
      >
        Choose {pkg.name}
      </Link>
    </div>
  );
}
