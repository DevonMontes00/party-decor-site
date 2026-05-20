import { Package, PortfolioItem, EventCategory } from '@/types';

// =============================================================
// Phase 1: Hardcoded data.
//
// This is intentionally a temporary approach. In Phase 2, you'll
// replace these with calls to your CMS (Sanity). By keeping data
// access in one file, swapping the source later is a single change
// rather than hunting through every component. This is the
// "single source of truth" principle in action.
// =============================================================

export const EVENT_CATEGORIES: { value: EventCategory; label: string }[] = [
  { value: 'birthday',      label: 'Birthdays' },
  { value: 'baby-shower',   label: 'Baby Showers' },
  { value: 'quinceañera',   label: 'Quinceañeras' },
  { value: 'wedding',       label: 'Weddings' },
  { value: 'graduation',    label: 'Graduations' },
  { value: 'corporate',     label: 'Corporate Events' },
  { value: 'other',         label: 'Other' },
];

export const PACKAGES: Package[] = [
  {
    id: 'pkg-essential',
    name: 'Essential',
    slug: 'essential',
    tier: 1,
    shortDescription: 'Perfect for intimate gatherings. A curated setup to add that special touch.',
    features: [
      'Balloon garland (up to 8 ft)',
      'Simple backdrop with custom lettering',
      'Setup and teardown included',
    ],
    startingPrice: 25000, // $250.00 — remember, cents!
    exampleImages: [],
    popular: false,
  },
  {
    id: 'pkg-signature',
    name: 'Signature',
    slug: 'signature',
    tier: 2,
    shortDescription: 'Our most popular package. A full themed setup that makes the event unforgettable.',
    features: [
      'Everything in Essential',
      'Balloon columns / pillars (2)',
      'Custom backdrop with full design',
      'Character standee (1)',
      'Table centerpieces',
    ],
    startingPrice: 50000, // $500.00
    exampleImages: [],
    popular: true,
  },
  {
    id: 'pkg-grand',
    name: 'Grand',
    slug: 'grand',
    tier: 3,
    shortDescription: 'The full experience. We handle every detail so you can enjoy the celebration.',
    features: [
      'Everything in Signature',
      'Extended balloon garland (up to 16 ft)',
      'Multiple character standees',
      'Welcome sign & table skirting',
      'Full venue styling consultation',
    ],
    startingPrice: 90000, // $900.00
    exampleImages: [],
    popular: false,
  },
];

/** Deposit percentage — easy to change in one place */
export const DEPOSIT_PERCENTAGE = 0.5; // 50%

// Placeholder portfolio items — replace with your mom's actual work
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: '1',
    title: 'Enchanted Garden Birthday',
    slug: 'enchanted-garden-birthday',
    description: 'A whimsical garden-themed birthday party with butterfly balloon garlands and floral backdrop.',
    category: 'birthday',
    images: [],
    featuredImage: {
      url: '/images/placeholder.jpg',
      alt: 'Enchanted garden birthday setup',
      width: 1200,
      height: 800,
    },
    tags: ['balloon garland', 'floral backdrop', 'butterfly theme'],
    createdAt: '2024-01-15',
  },
  // Add more items here from your mom's portfolio...
];

/**
 * Helper to format cents to a display price.
 * Centralizing this avoids the classic bug where one place does
 * `price / 100` and another does `price * 0.01` and they disagree
 * on rounding.
 */
export function formatPrice(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100);
}
