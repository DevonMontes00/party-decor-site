import type { Metadata } from 'next';
import { Playfair_Display, Lato } from 'next/font/google';
import '@/styles/globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

// =============================================================
// next/font loads fonts at build time and self-hosts them.
// This eliminates the layout shift you get with Google Fonts
// <link> tags, and it's faster because there's no external request.
//
// The `variable` option creates a CSS custom property (e.g., --font-display)
// which we reference in tailwind.config.js. This two-step wiring
// is how Tailwind and next/font talk to each other.
// =============================================================

const displayFont = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap', // show fallback font immediately, swap when loaded
});

const bodyFont = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-body',
  display: 'swap',
});

// Metadata for SEO — critical for a local business.
// Next.js uses this to generate <title>, <meta> tags, and Open Graph tags.
export const metadata: Metadata = {
  title: {
    default: "Your Mom's Business Name | Custom Event Decor",  // TODO: replace
    template: "%s | Your Mom's Business Name",
  },
  description:
    'Custom balloon decor, themed backdrops, and full event styling for birthdays, baby showers, quinceañeras, and more in San Antonio, TX.',
  keywords: [
    'event decor',
    'balloon garland',
    'custom backdrop',
    'party decorations',
    'San Antonio event decor', // adjust to her actual city
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    // url: 'https://yourdomain.com',   // TODO: add when you have a domain
    // images: [{ url: '/og-image.jpg' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
