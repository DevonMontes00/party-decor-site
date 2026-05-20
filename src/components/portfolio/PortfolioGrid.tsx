import type { PortfolioItem } from '@/types';

// =============================================================
// PortfolioGrid — Server Component
//
// Renders a responsive grid of portfolio items. Once you integrate
// a CMS and Cloudinary, you'll swap the placeholder divs for
// Next.js <Image> components, which give you:
// - Automatic lazy loading (images load as they scroll into view)
// - srcset generation (browser picks the right size)
// - Blur-up placeholders (smooth loading experience)
// =============================================================

interface PortfolioGridProps {
  items: PortfolioItem[];
}

export function PortfolioGrid({ items }: PortfolioGridProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p>No events to show yet. Check back soon!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {items.map((item) => (
        <article
          key={item.id}
          className="group cursor-pointer"
        >
          {/* Image container with hover effect */}
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-neutral-cream mb-3">
            {/* TODO: Replace with <Image> component */}
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
              {item.featuredImage.alt}
            </div>

            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end p-4">
              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium text-sm">
                View details →
              </span>
            </div>
          </div>

          <h3 className="font-display font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
            {item.title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {item.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-2">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 bg-brand-50 text-brand-600 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
