import { PACKAGES } from '@/lib/data';
import { PackageCard } from '@/components/booking/PackageCard';

export const metadata = {
  title: 'Packages & Pricing',
  description: 'View our event decor packages — from intimate setups to full venue styling.',
};

export default function PackagesPage() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-display font-bold text-center mb-4">
          Packages & Pricing
        </h1>
        <p className="text-gray-500 text-center mb-4 max-w-lg mx-auto">
          Every package is a starting point — we customize everything to your theme,
          colors, and venue.
        </p>
        <p className="text-sm text-gray-400 text-center mb-12">
          Prices shown are starting estimates. Final pricing depends on event details.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} showDetails />
          ))}
        </div>

        <div className="mt-16 p-8 bg-neutral-cream rounded-2xl text-center">
          <h3 className="text-xl font-display font-bold mb-2">
            Not sure which package fits?
          </h3>
          <p className="text-gray-600 mb-4">
            Tell us about your event and we&apos;ll recommend the right option.
          </p>
          <a
            href="/book"
            className="inline-block px-8 py-3 bg-brand-500 text-white rounded-lg font-medium hover:bg-brand-600 transition-colors"
          >
            Get a Custom Quote
          </a>
        </div>
      </div>
    </section>
  );
}
