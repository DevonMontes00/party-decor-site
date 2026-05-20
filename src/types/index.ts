// =============================================================
// Types — the "contract" for your data.
//
// Defining these first is a habit worth building. When you know
// the shape of your data before writing components, you catch
// mismatches at compile time instead of runtime. TypeScript's
// whole value proposition is making bugs impossible rather than
// making bugs findable.
// =============================================================

/** A single portfolio item (one event your mom decorated) */
export interface PortfolioItem {
  id: string;
  title: string;
  slug: string;                    // URL-friendly version of title
  description: string;
  category: EventCategory;
  images: GalleryImage[];
  featuredImage: GalleryImage;
  tags: string[];                  // e.g. ["balloon arch", "custom backdrop", "character standee"]
  eventDate?: string;              // ISO date string
  createdAt: string;
}

export type EventCategory =
  | 'birthday'
  | 'baby-shower'
  | 'quinceañera'
  | 'wedding'
  | 'graduation'
  | 'corporate'
  | 'other';

export interface GalleryImage {
  url: string;
  alt: string;
  width: number;
  height: number;
  blurDataUrl?: string;            // for Next.js placeholder blur
}

/** A pricing tier / package */
export interface Package {
  id: string;
  name: string;                    // e.g. "Essential", "Signature", "Grand"
  slug: string;
  tier: 1 | 2 | 3;
  shortDescription: string;
  features: string[];              // what's included
  startingPrice: number;           // in cents (Stripe convention — avoids floating point issues)
  exampleImages: GalleryImage[];
  popular?: boolean;               // highlight as "most popular"
}

/** A booking / quote request from a customer */
export interface BookingRequest {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  eventDate: string;
  eventType: EventCategory;
  packageId: string;
  venueAddress?: string;
  details: string;                 // free-text description of what they want
  status: BookingStatus;
  depositPaid: boolean;
  stripePaymentIntentId?: string;  // links to Stripe for payment tracking
  createdAt: string;
  updatedAt: string;
}

export type BookingStatus =
  | 'pending'       // submitted, awaiting review
  | 'quoted'        // your mom sent a price
  | 'deposit-paid'  // customer paid the deposit
  | 'confirmed'     // event is on the calendar
  | 'completed'
  | 'cancelled';

/** Shape of the Stripe checkout session request your frontend sends */
export interface CheckoutRequest {
  packageId: string;
  customerEmail: string;
  amount: number;                  // in cents
  isDeposit: boolean;
}
