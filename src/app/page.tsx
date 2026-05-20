import Link from 'next/link';
import { PACKAGES, PORTFOLIO_ITEMS, formatPrice } from '@/lib/data';
import { PackageCard } from '@/components/booking/PackageCard';
// import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';

// =============================================================
// Home Page
//
// In the App Router, page.tsx at the root of /app is your index route.
// This is a Server Component by default — it runs on the server and
// ships zero JavaScript to the browser unless you add 'use client'.
// That's great for SEO and initial load performance.
// =============================================================

export default function HomePage() {
  const featuredWork = PORTFOLIO_ITEMS.slice(0, 6);

  return (
    <>
      {/* ── Hero Section ── */}
      <section className="relative py-24 px-6 text-center">
        {/* TODO: Add a hero image/video background of your mom's best setup */}
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight text-gray-900 mb-6">
            Making Every Celebration{' '}
            <span className="text-brand-500">Unforgettable</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 font-light leading-relaxed">
            Custom balloon decor, themed backdrops, and full event styling
            for your most special moments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/portfolio"
              className="inline-block px-8 py-3 bg-brand-500 text-white rounded-lg font-medium hover:bg-brand-600 transition-colors"
            >
              View Our Work
            </Link>
            <Link
              href="/book"
              className="inline-block px-8 py-3 border-2 border-brand-500 text-brand-500 rounded-lg font-medium hover:bg-brand-50 transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured Portfolio ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-center mb-4">
            Recent Celebrations
          </h2>
          <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">
            Every event is unique. Here are a few of our favorite setups.
          </p>
          {/* TODO: Replace with <PortfolioGrid items={featuredWork} /> */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredWork.map((item) => (
              <div
                key={item.id}
                className="aspect-[4/3] bg-neutral-cream rounded-xl flex items-center justify-center text-gray-400"
              >
                {/* Placeholder — replace with Next.js Image component */}
                {item.title}
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/portfolio"
              className="text-brand-600 font-medium hover:text-brand-700 underline underline-offset-4"
            >
              View full portfolio →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Packages Preview ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-center mb-4">
            Our Packages
          </h2>
          <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">
            Choose a starting point — every package is customizable to your vision.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 bg-brand-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold mb-4">
            Ready to Start Planning?
          </h2>
          <p className="text-gray-600 mb-8">
            Tell us about your event and we&apos;ll put together a custom quote.
          </p>
          <Link
            href="/book"
            className="inline-block px-10 py-4 bg-brand-500 text-white rounded-lg font-medium text-lg hover:bg-brand-600 transition-colors"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
