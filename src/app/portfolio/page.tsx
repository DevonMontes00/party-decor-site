import { PORTFOLIO_ITEMS, EVENT_CATEGORIES } from '@/lib/data';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';
import { CategoryFilter } from '@/components/portfolio/CategoryFilter';

export const metadata = {
  title: 'Portfolio',
  description: 'Browse our custom event decor setups — balloon garlands, themed backdrops, and more.',
};

// =============================================================
// Portfolio Page
//
// Notice the URL for this page is /portfolio — that's because
// this file lives at app/portfolio/page.tsx. The App Router uses
// the folder name as the route segment. No manual route config needed.
// =============================================================

export default function PortfolioPage() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-display font-bold text-center mb-4">
          Our Work
        </h1>
        <p className="text-gray-500 text-center mb-10 max-w-lg mx-auto">
          Every celebration tells a story. Browse our setups by event type.
        </p>

        {/* CategoryFilter is a client component (needs onClick).
            PortfolioGrid can stay server-side until you add filtering. */}
        <CategoryFilter categories={EVENT_CATEGORIES} />

        <PortfolioGrid items={PORTFOLIO_ITEMS} />
      </div>
    </section>
  );
}
