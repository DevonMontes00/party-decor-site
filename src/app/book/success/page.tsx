import Link from 'next/link';

// =============================================================
// /book/success — Post-payment landing page
//
// Stripe redirects here after a successful checkout. The session_id
// is in the URL query params. In a production app, you'd verify
// the session server-side to confirm payment before showing
// this page (prevents someone from just navigating here manually).
//
// For Phase 1, a simple thank-you is fine. You can add verification
// when you wire up the database.
// =============================================================

export const metadata = {
  title: 'Booking Confirmed',
};

export default function BookingSuccessPage() {
  return (
    <section className="py-24 px-6 text-center">
      <div className="max-w-md mx-auto">
        <div className="text-6xl mb-6">🎈</div>
        <h1 className="text-3xl font-display font-bold mb-4">
          You&apos;re All Set!
        </h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Your deposit has been received and your date is secured.
          We&apos;ll be in touch within 24 hours to start planning
          the details of your event.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-brand-500 text-white rounded-lg font-medium hover:bg-brand-600 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
