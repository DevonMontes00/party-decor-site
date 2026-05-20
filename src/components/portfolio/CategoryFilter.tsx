'use client';

import { useState } from 'react';
import type { EventCategory } from '@/types';

// =============================================================
// CategoryFilter — Client Component
//
// This is a good example of the "client island" pattern. The
// page itself (portfolio/page.tsx) is a server component, but
// this small interactive filter is a client component. Only the
// filter ships JavaScript to the browser. This is the App Router's
// approach to progressive enhancement.
//
// TODO: When you're ready, lift the selected category into URL
// search params (using useSearchParams) so filtered views are
// shareable via URL and the back button works naturally.
// =============================================================

interface CategoryFilterProps {
  categories: { value: EventCategory; label: string }[];
}

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const [selected, setSelected] = useState<EventCategory | 'all'>('all');

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      <button
        onClick={() => setSelected('all')}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          selected === 'all'
            ? 'bg-brand-500 text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.value}
          onClick={() => setSelected(cat.value)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selected === cat.value
              ? 'bg-brand-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
